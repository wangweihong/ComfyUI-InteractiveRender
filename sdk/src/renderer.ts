import { BUILD_ID } from "./build-id";
import type {
  AssetResolver,
  SceneManifest,
  RendererOptions,
  Renderer,
  RenderInput,
} from "./types";
import { validateScene, assetPaths, materialPaths } from "./scene";
import { evaluateLayer } from "./behavior";
import { perspective, planeUV } from "./projection";
import { vertex, layerFragment, outputFragment, blurFragment } from "./shaders";
type Texture = { texture: WebGLTexture; width: number; height: number };
type Target = Texture & {
  framebuffer: WebGLFramebuffer;
  emission?: WebGLTexture;
};
export function createRenderer({
  canvas,
  pixelRatio = 1,
  maxTextureBytes = 256 * 1024 * 1024,
}: RendererOptions): Renderer {
  canvas.dataset.irBuild = BUILD_ID;
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    preserveDrawingBuffer: true,
  });
  if (!gl) throw Error("WebGL2 unavailable");
  if (!Number.isFinite(pixelRatio) || pixelRatio <= 0)
    throw Error("Invalid pixelRatio");
  let dead = false,
    generation = 0,
    manifest: SceneManifest | undefined,
    textures = new Map<string, Texture>(),
    targets: Target[] = [],
    bloomTargets: Target[] = [];
  let hdr = false;
  let sourceBytes = 0;
  let renderWidth = canvas.width,
    renderHeight = canvas.height;
  let input: RenderInput = { yaw: 0, pitch: 0, time: 0 };
  const shaders: WebGLShader[] = [],
    programs: WebGLProgram[] = [];
  function alive() {
    if (dead) throw Error("Renderer disposed");
    if (gl!.isContextLost())
      throw Error("WebGL context lost: recreate renderer");
  }
  function compile(type: number, source: string) {
    const s = gl!.createShader(type)!;
    shaders.push(s);
    gl!.shaderSource(s, source);
    gl!.compileShader(s);
    if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS))
      throw Error(gl!.getShaderInfoLog(s) || "Shader error");
    return s;
  }
  function program(source: string) {
    const p = gl!.createProgram()!;
    programs.push(p);
    gl!.attachShader(p, compile(gl!.VERTEX_SHADER, vertex));
    gl!.attachShader(p, compile(gl!.FRAGMENT_SHADER, source));
    gl!.linkProgram(p);
    if (!gl!.getProgramParameter(p, gl!.LINK_STATUS))
      throw Error(gl!.getProgramInfoLog(p) || "Link error");
    return p;
  }
  let layer: WebGLProgram, output: WebGLProgram, blur: WebGLProgram;
  try {
    layer = program(layerFragment);
    output = program(outputFragment);
    blur = program(blurFragment);
  } catch (e) {
    shaders.forEach((s) => gl.deleteShader(s));
    programs.forEach((p) => gl.deleteProgram(p));
    throw e;
  }
  const vao = gl.createVertexArray()!;
  gl.bindVertexArray(vao);
  function newTexture() {
    const t = gl!.createTexture();
    if (!t) throw Error("Texture allocation failed");
    gl!.bindTexture(gl!.TEXTURE_2D, t);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
    return t;
  }
  function dropTargets(ts: Target[]) {
    ts.forEach((t) => {
      gl!.deleteFramebuffer(t.framebuffer);
      gl!.deleteTexture(t.texture);
      if (t.emission) gl!.deleteTexture(t.emission);
    });
  }
  function targetBytes(w: number, h: number, floating: boolean) {
    if (!floating) return w * h * 8;
    return (
      w * h * 32 +
      16 *
        (Math.max(1, Math.round(w / 2)) * Math.max(1, Math.round(h / 2)) +
          Math.max(1, Math.round(w / 4)) * Math.max(1, Math.round(h / 4)))
    );
  }
  function resize(width: number, height: number) {
    alive();
    if (![width, height].every((v) => Number.isFinite(v) && v > 0))
      throw Error("Invalid render size");
    const w = Math.max(1, Math.round(width * pixelRatio)),
      h = Math.max(1, Math.round(height * pixelRatio));
    if (
      w > gl!.getParameter(gl!.MAX_TEXTURE_SIZE) ||
      h > gl!.getParameter(gl!.MAX_TEXTURE_SIZE) ||
      targetBytes(w, h, hdr) + sourceBytes > maxTextureBytes
    )
      throw Error("Render size exceeds texture budget");
    if (canvas.width === w && canvas.height === h && targets.length) return;
    const next: Target[] = [];
    try {
      for (let i = 0; i < 2; i++) {
        const t = newTexture();
        const f = gl!.createFramebuffer();
        if (!f) {
          gl!.deleteTexture(t);
          throw Error("Framebuffer allocation failed");
        }
        const target: Target = {
          texture: t,
          framebuffer: f,
          width: w,
          height: h,
        };
        next.push(target);
        gl!.texImage2D(
          gl!.TEXTURE_2D,
          0,
          // Keep low-light sRGB precision without requiring floating-point
          // attachments for ordinary image scenes. Sampling this attachment
          // decodes back to the same linear premultiplied composition space.
          hdr ? gl!.RGBA16F : gl!.SRGB8_ALPHA8,
          w,
          h,
          0,
          gl!.RGBA,
          hdr ? gl!.HALF_FLOAT : gl!.UNSIGNED_BYTE,
          null,
        );
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, f);
        gl!.framebufferTexture2D(
          gl!.FRAMEBUFFER,
          gl!.COLOR_ATTACHMENT0,
          gl!.TEXTURE_2D,
          t,
          0,
        );
        if (hdr) {
          target.emission = newTexture();
          gl!.texImage2D(
            gl!.TEXTURE_2D,
            0,
            gl!.RGBA16F,
            w,
            h,
            0,
            gl!.RGBA,
            gl!.HALF_FLOAT,
            null,
          );
          gl!.framebufferTexture2D(
            gl!.FRAMEBUFFER,
            gl!.COLOR_ATTACHMENT1,
            gl!.TEXTURE_2D,
            target.emission,
            0,
          );
        }
        gl!.drawBuffers(
          hdr
            ? [gl!.COLOR_ATTACHMENT0, gl!.COLOR_ATTACHMENT1]
            : [gl!.COLOR_ATTACHMENT0],
        );
        if (
          gl!.checkFramebufferStatus(gl!.FRAMEBUFFER) !==
          gl!.FRAMEBUFFER_COMPLETE
        )
          throw Error("Framebuffer unavailable");
      }
    } catch (e) {
      dropTargets(next);
      throw e;
    }
    dropTargets(targets);
    dropTargets(bloomTargets);
    bloomTargets = [];
    targets = next;
    canvas.width = w;
    canvas.height = h;
    renderWidth = width;
    renderHeight = height;
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
  }
  function uniform(p: WebGLProgram, name: string) {
    return gl!.getUniformLocation(p, name);
  }
  function bind(t: WebGLTexture, unit = 0) {
    gl!.activeTexture(gl!.TEXTURE0 + unit);
    gl!.bindTexture(gl!.TEXTURE_2D, t);
  }
  return {
    async loadScene(value: SceneManifest, resolve: AssetResolver) {
      alive();
      validateScene(value);
      const m = structuredClone(value),
        nextHDR =
          !!m.postEffects?.some((e) => e.intensity > 0) ||
          m.layers.some((l) =>
            l.effects?.some((e) => e.type === "contourGlow" && e.intensity > 0),
          );
      if (nextHDR && !gl.getExtension("EXT_color_buffer_float"))
        throw Error("HDR/Bloom requires EXT_color_buffer_float");
      const token = ++generation,
        next = new Map<string, Texture>();
      let bytes = 0;
      try {
        for (const path of assetPaths(m)) {
          let blob: Blob;
          try {
            blob = await resolve(path);
          } catch (error) {
            throw Error("Asset " + path + ": " + String(error));
          }
          alive();
          if (token !== generation) throw Error("Scene load superseded");
          if (blob.size > 64 * 1024 * 1024)
            throw Error("Asset too large: " + path);
          const url = URL.createObjectURL(blob);
          const image = new Image();
          try {
            image.src = url;
            await image.decode();
            alive();
            if (token !== generation) throw Error("Scene load superseded");
            if (
              image.width > gl.getParameter(gl.MAX_TEXTURE_SIZE) ||
              image.height > gl.getParameter(gl.MAX_TEXTURE_SIZE)
            )
              throw Error("Texture too large: " + path);
            bytes += image.width * image.height * 4;
            if (
              bytes + targetBytes(canvas.width, canvas.height, nextHDR) >
              maxTextureBytes
            )
              throw Error("Texture memory budget exceeded");
            const t = newTexture();
            next.set(path, {
              texture: t,
              width: image.width,
              height: image.height,
            });
            gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
            gl.texImage2D(
              gl.TEXTURE_2D,
              0,
              gl.RGBA8,
              gl.RGBA,
              gl.UNSIGNED_BYTE,
              image,
            );
          } catch (e) {
            throw Error("Asset " + path + ": " + String(e));
          } finally {
            URL.revokeObjectURL(url);
          }
        }
        for (const l of m.layers) {
          const firstPath =
            l.source.type === "image" ? l.source.path : l.source.frames[0];
          const firstSize = next.get(firstPath)!;
          for (const p of materialPaths(l.material)) {
            const t = next.get(p)!;
            if (t.width !== firstSize.width || t.height !== firstSize.height)
              throw Error("Material dimensions mismatch: " + l.id);
          }
          if (l.source.type === "sequence") {
            const first = next.get(l.source.frames[0])!;
            for (const p of [
              ...l.source.frames,
              ...(l.material?.emissionFrames ?? []),
              ...(l.material?.holographicFrames ?? []),
            ]) {
              const tex = next.get(p)!;
              if (tex.width !== first.width || tex.height !== first.height)
                throw Error("Sequence dimensions mismatch: " + l.id);
            }
          }
        }
        textures.forEach((t) => gl.deleteTexture(t.texture));
        textures = next;
        manifest = m;
        sourceBytes = bytes;
        if (hdr !== nextHDR) {
          dropTargets(targets);
          targets = [];
          dropTargets(bloomTargets);
          bloomTargets = [];
          hdr = nextHDR;
        }
      } catch (e) {
        next.forEach((t) => gl.deleteTexture(t.texture));
        throw e;
      }
    },
    setInput(partial) {
      alive();
      for (const k of ["yaw", "pitch", "time"] as const)
        if (partial[k] !== undefined && !Number.isFinite(partial[k]))
          throw Error("Invalid input: " + k);
      if (
        partial.pointer &&
        ![partial.pointer.x, partial.pointer.y].every(Number.isFinite)
      )
        throw Error("Invalid pointer");
      input = { ...input, ...partial };
    },
    resize,
    render() {
      alive();
      if (!manifest) throw Error("No scene loaded");
      if (!targets.length) resize(renderWidth, renderHeight);
      gl.bindVertexArray(vao);
      gl.disable(gl.BLEND);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, targets[0].framebuffer);
      const hex = manifest.canvas.background ?? "#00000000";
      const rgba = [0, 2, 4, 6].map((n, i) =>
        i === 3 && hex.length === 7
          ? 1
          : parseInt(hex.slice(n + 1, n + 3), 16) / 255,
      );
      const linear = (c: number) =>
        c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      gl.clearColor(
        linear(rgba[0]) * rgba[3],
        linear(rgba[1]) * rgba[3],
        linear(rgba[2]) * rgba[3],
        rgba[3],
      );
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (hdr) gl.clearBufferfv(gl.COLOR, 1, new Float32Array([0, 0, 0, 0]));
      const cameraState = manifest.camera
        ? perspective(manifest, input, canvas.width / canvas.height)
        : undefined;
      const cardUV = cameraState
        ? planeUV(
            cameraState.matrix,
            manifest,
            {
              x: manifest.canvas.width / 2,
              y: manifest.canvas.height / 2,
              rotation: 0,
              anchor: [0.5, 0.5],
              scale: [1, 1],
            },
            manifest.canvas.width,
            manifest.canvas.height,
          )
        : undefined;
      const mixedClipping =
        !!cameraState && manifest.layers.some((l) => l.clipToCard === false);
      let current = 0;
      gl.useProgram(layer);
      gl.uniform1i(uniform(layer, "aperture"), 7);
      bind(
        manifest.clipMask
          ? textures.get(manifest.clipMask)!.texture
          : textures.values().next().value!.texture,
        7,
      );
      if (cardUV)
        gl.uniformMatrix3fv(uniform(layer, "screenToCard"), false, cardUV);
      gl.uniform1f(uniform(layer, "hasAperture"), manifest.clipMask ? 1 : 0);
      gl.uniform1f(
        uniform(layer, "cornerRadius"),
        (manifest.presentation?.cornerRadius ?? 0) / manifest.canvas.width,
      );
      gl.uniform1f(
        uniform(layer, "cardAspect"),
        manifest.canvas.height / manifest.canvas.width,
      );
      gl.uniform1i(uniform(layer, "image"), 0);
      gl.uniform1i(uniform(layer, "previous"), 1);
      gl.uniform1i(uniform(layer, "previousEmission"), 8);
      gl.uniform1f(uniform(layer, "emissionEnabled"), hdr ? 1 : 0);
      gl.uniform2f(
        uniform(layer, "canvasSize"),
        manifest.canvas.width,
        manifest.canvas.height,
      );
      for (const l of manifest.layers) {
        if (cameraState && !cameraState.front) continue;
        const shadow = l.effects?.find((e) => e.type === "shadow");
        if (shadow?.intensity === 0) continue;
        gl.uniform1f(uniform(layer, "shadowOpacity"), shadow?.intensity ?? -1);
        gl.uniform1f(uniform(layer, "shadowSoftness"), shadow?.softness ?? 2);
        gl.uniform1f(
          uniform(layer, "applyCardClip"),
          mixedClipping && l.clipToCard !== false ? 1 : 0,
        );
        const state = evaluateLayer(l, manifest, input);
        const paths =
          l.source.type === "image" ? [l.source.path] : l.source.frames;
        const t = textures.get(paths[state.frameIndex])!,
          nt = textures.get(paths[state.nextFrame])!;
        const sourceUV = cameraState
          ? planeUV(
              cameraState.matrix,
              manifest,
              { ...state, z: l.transform?.z },
              t.width,
              t.height,
            )
          : undefined;
        if (cameraState && !sourceUV) continue;
        gl.uniform1f(uniform(layer, "projected"), cameraState ? 1 : 0);
        if (sourceUV)
          gl.uniformMatrix3fv(uniform(layer, "screenToLayer"), false, sourceUV);
        gl.uniform1f(
          uniform(layer, "clampOutside"),
          l.overflow === "clamp" ? 1 : 0,
        );
        const material = l.material ?? {};
        gl.uniform1i(
          uniform(layer, "holoChannel"),
          ["coverage", "alpha", "luminance"].indexOf(
            material.holographicChannel ?? "coverage",
          ),
        );
        gl.uniform1i(
          uniform(layer, "emissionChannel"),
          ["coverage", "alpha", "luminance"].indexOf(
            material.emissionChannel ?? "coverage",
          ),
        );
        const hPath =
            material.holographicFrames?.[state.frameIndex] ??
            material.holographicMask,
          ePath =
            material.emissionFrames?.[state.frameIndex] ??
            material.emissionMask;
        const hm = hPath ? textures.get(hPath)! : t,
          em = ePath ? textures.get(ePath)! : t;
        const nhPath =
            material.holographicFrames?.[state.nextFrame] ??
            material.holographicMask,
          nePath =
            material.emissionFrames?.[state.nextFrame] ?? material.emissionMask;
        bind(nt.texture, 4);
        bind(nhPath ? textures.get(nhPath)!.texture : nt.texture, 5);
        bind(nePath ? textures.get(nePath)!.texture : nt.texture, 6);
        gl.uniform1i(uniform(layer, "nextImage"), 4);
        gl.uniform1i(uniform(layer, "nextHoloMask"), 5);
        gl.uniform1i(uniform(layer, "nextEmissionMask"), 6);
        gl.uniform1f(uniform(layer, "frameMix"), state.mix);
        gl.uniform1f(uniform(layer, "stripeDensity"), state.stripeDensity);
        bind(hm.texture, 2);
        bind(em.texture, 3);
        gl.uniform1i(uniform(layer, "holoMask"), 2);
        gl.uniform1i(uniform(layer, "emissionMask"), 3);
        gl.uniform1f(uniform(layer, "hasHoloMask"), hPath ? 1 : 0);
        gl.uniform1f(uniform(layer, "hasEmissionMask"), ePath ? 1 : 0);
        const optical = l.effects?.find((e) => e.type === "holographic");
        gl.uniform1f(uniform(layer, "foilStrength"), optical?.foil ?? 1);
        gl.uniform1f(
          uniform(layer, "glitterStrength"),
          optical?.glitter ?? 0.12,
        );
        gl.uniform1f(uniform(layer, "starsStrength"), optical?.stars ?? 0.65);
        gl.uniform1f(uniform(layer, "glareStrength"), optical?.glare ?? 0.12);
        gl.uniform1f(uniform(layer, "holographic"), optical?.intensity ?? 0);
        gl.uniform1f(
          uniform(layer, "contour"),
          l.effects?.find((e) => e.type === "contourGlow")?.intensity ?? 0,
        );
        gl.uniform2f(
          uniform(layer, "view"),
          cameraState?.view[0] ??
            Math.sin(((input.yaw % 360) * Math.PI) / 180) * 0.65,
          cameraState?.view[1] ??
            Math.sin(((input.pitch % 360) * Math.PI) / 180) * 0.65,
        );
        gl.uniform1i(
          uniform(layer, "blendMode"),
          ["normal", "add", "multiply", "screen"].indexOf(
            l.blendMode ?? "normal",
          ),
        );
        bind(t.texture);
        bind(targets[current].texture, 1);
        bind(targets[current].emission ?? t.texture, 8);
        const dest = 1 - current;
        gl.bindFramebuffer(gl.FRAMEBUFFER, targets[dest].framebuffer);
        gl.uniform2f(uniform(layer, "imageSize"), t.width, t.height);
        gl.uniform2f(uniform(layer, "position"), state.x, state.y);
        gl.uniform2fv(uniform(layer, "anchor"), state.anchor);
        gl.uniform2fv(uniform(layer, "scale"), state.scale);
        gl.uniform1f(uniform(layer, "angle"), state.rotation);
        gl.uniform1f(uniform(layer, "opacity"), state.opacity);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        current = dest;
      }
      const bloomIntensity =
        cameraState && !cameraState.front
          ? 0
          : (manifest.postEffects?.[0]?.intensity ?? 0);
      if (bloomIntensity > 0) {
        if (!bloomTargets.length) {
          try {
            for (let i = 0; i < 4; i++) {
              const texture = newTexture(),
                framebuffer = gl.createFramebuffer();
              if (!framebuffer) {
                gl.deleteTexture(texture);
                throw Error("Bloom framebuffer allocation failed");
              }
              const factor = i < 2 ? 2 : 4;
              const w = Math.max(1, Math.round(canvas.width / factor)),
                h = Math.max(1, Math.round(canvas.height / factor));
              const t = { texture, framebuffer, width: w, height: h };
              bloomTargets.push(t);
              gl.texImage2D(
                gl.TEXTURE_2D,
                0,
                gl.RGBA16F,
                w,
                h,
                0,
                gl.RGBA,
                gl.HALF_FLOAT,
                null,
              );
              gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
              gl.framebufferTexture2D(
                gl.FRAMEBUFFER,
                gl.COLOR_ATTACHMENT0,
                gl.TEXTURE_2D,
                texture,
                0,
              );
              if (
                gl.checkFramebufferStatus(gl.FRAMEBUFFER) !==
                gl.FRAMEBUFFER_COMPLETE
              )
                throw Error("Bloom framebuffer unavailable");
            }
          } catch (error) {
            dropTargets(bloomTargets);
            bloomTargets = [];
            throw error;
          }
        }
        gl.useProgram(blur);
        gl.uniform1i(uniform(blur, "image"), 0);
        for (let i = 0; i < 4; i++) {
          const dest = bloomTargets[i];
          gl.bindFramebuffer(gl.FRAMEBUFFER, dest.framebuffer);
          gl.viewport(0, 0, dest.width, dest.height);
          bind(
            i === 0 ? targets[current].emission! : bloomTargets[i - 1].texture,
          );
          gl.uniform2f(
            uniform(blur, "stepSize"),
            i === 0
              ? 1.2 / bloomTargets[0].width
              : i === 2
                ? 5 / bloomTargets[1].width
                : 0,
            i === 1
              ? 1.2 / bloomTargets[0].height
              : i === 3
                ? 2.5 / bloomTargets[2].height
                : 0,
          );
          gl.uniform1f(uniform(blur, "extract"), i === 0 ? 1 : 0);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        }
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(output);
      bind(targets[current].texture);
      bind(
        bloomIntensity > 0 ? bloomTargets[1].texture : targets[current].texture,
        1,
      );
      gl.uniform1i(uniform(output, "bloom"), 1);
      gl.uniform1f(uniform(output, "bloomIntensity"), bloomIntensity);
      gl.uniform1i(uniform(output, "image"), 0);
      bind(hdr ? targets[current].emission! : targets[current].texture, 4);
      bind(
        bloomIntensity > 0 ? bloomTargets[3].texture : targets[current].texture,
        5,
      );
      gl.uniform1i(uniform(output, "emissionTexture"), 4);
      gl.uniform1i(uniform(output, "bloomWide"), 5);
      gl.uniform1f(uniform(output, "hdrEnabled"), hdr ? 1 : 0);
      gl.uniform1f(uniform(output, "cameraEnabled"), cameraState ? 1 : 0);
      gl.uniform1f(uniform(output, "clipOnOutput"), mixedClipping ? 0 : 1);
      gl.uniform1f(uniform(output, "cardVisible"), cardUV ? 1 : 0);
      gl.uniform1f(
        uniform(output, "isBack"),
        cameraState && !cameraState.front ? 1 : 0,
      );
      if (cardUV)
        gl.uniformMatrix3fv(uniform(output, "screenToCard"), false, cardUV);
      bind(
        manifest.clipMask
          ? textures.get(manifest.clipMask)!.texture
          : targets[current].texture,
        2,
      );
      gl.uniform1i(uniform(output, "aperture"), 2);
      gl.uniform1f(uniform(output, "hasAperture"), manifest.clipMask ? 1 : 0);
      const back = manifest.presentation?.back;
      bind(back ? textures.get(back)!.texture : targets[current].texture, 3);
      gl.uniform1i(uniform(output, "backImage"), 3);
      gl.uniform1f(uniform(output, "hasBack"), back ? 1 : 0);
      gl.uniform1f(
        uniform(output, "cornerRadius"),
        (manifest.presentation?.cornerRadius ?? 0) / manifest.canvas.width,
      );
      gl.uniform1f(
        uniform(output, "cardAspect"),
        manifest.canvas.height / manifest.canvas.width,
      );
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      if (dead) return;
      dead = true;
      generation++;
      textures.forEach((t) => gl.deleteTexture(t.texture));
      textures.clear();
      dropTargets(targets);
      dropTargets(bloomTargets);
      targets = [];
      bloomTargets = [];
      shaders.forEach((s) => gl.deleteShader(s));
      programs.forEach((p) => gl.deleteProgram(p));
      gl.deleteVertexArray(vao);
      manifest = undefined;
    },
  };
}
