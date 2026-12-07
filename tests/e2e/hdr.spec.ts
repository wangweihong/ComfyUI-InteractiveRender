import { test, expect } from "@playwright/test";
import { resolve } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";

async function boot(page) {
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({
    path: resolve("sdk/dist/interactive-render.global.js"),
  });
}

test("FIX-04 HDR emission exceeds one before display mapping and has distinct near/wide support", async ({
  page,
}) => {
  await boot(page);
  const result = await page.evaluate(async () => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      preserveDrawingBuffer: true,
    })!;
    const emission: any[] = [],
      blur: any[] = [];
    const draw = gl.drawArrays.bind(gl);
    gl.drawArrays = (...args) => {
      draw(...args);
      const fbo = gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING);
      if (!fbo) return;
      const viewport = gl.getParameter(gl.VIEWPORT),
        w = viewport[2],
        h = viewport[3];
      const previous = gl.getParameter(gl.READ_BUFFER);
      if (gl.getParameter(gl.DRAW_BUFFER1) === gl.COLOR_ATTACHMENT1) {
        const light = new Float32Array(4),
          base = new Float32Array(4);
        gl.readBuffer(gl.COLOR_ATTACHMENT1);
        gl.readPixels(64, 64, 1, 1, gl.RGBA, gl.FLOAT, light);
        gl.readBuffer(gl.COLOR_ATTACHMENT0);
        gl.readPixels(64, 64, 1, 1, gl.RGBA, gl.FLOAT, base);
        emission.push({ light: [...light], base: [...base] });
      } else {
        const pixels = new Float32Array(w * h * 4);
        gl.readPixels(0, 0, w, h, gl.RGBA, gl.FLOAT, pixels);
        let radius = 0,
          peak = 0;
        for (let y = 0; y < h; y++)
          for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4,
              value = Math.max(pixels[i], pixels[i + 1], pixels[i + 2]);
            peak = Math.max(peak, value);
            if (value > 1e-5)
              radius = Math.max(radius, Math.abs((y + 0.5) / h - 0.5) * 128);
          }
        blur.push({ w, h, radius, peak });
      }
      gl.readBuffer(previous);
    };
    async function texture(mask: boolean) {
      const c = document.createElement("canvas");
      c.width = c.height = 128;
      const ctx = c.getContext("2d")!;
      if (mask) {
        ctx.fillStyle = "white";
        ctx.fillRect(62, 62, 4, 4);
      } else {
        ctx.fillStyle = "rgb(128,128,128)";
        ctx.fillRect(0, 0, 128, 128);
      }
      return new Promise<Blob>((done) => c.toBlob((b) => done(b!)));
    }
    const assets = {
      "assets/art.png": await texture(false),
      "assets/line.png": await texture(true),
    };
    const renderer = window["InteractiveRender"].createRenderer({ canvas });
    await renderer.loadScene(
      {
        version: "1.0",
        name: "HDR separation",
        canvas: { width: 128, height: 128 },
        layers: [
          {
            id: "emitter",
            source: { type: "image", path: "assets/art.png" },
            material: { emissionMask: "assets/line.png" },
            effects: [{ type: "contourGlow", intensity: 0.15 }],
          },
        ],
        postEffects: [{ type: "bloom", intensity: 1 }],
      },
      async (path) => assets[path],
    );
    renderer.render();
    const final = new Uint8Array(4);
    gl.readPixels(64, 64, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, final);
    const error = gl.getError();
    renderer.dispose();
    return { emission, blur, final: [...final], error };
  });
  expect(result.error).toBe(0);
  expect(result.emission).toHaveLength(1);
  expect(Math.max(...result.emission[0].light.slice(0, 3))).toBeGreaterThan(1);
  expect(Math.max(...result.emission[0].base.slice(0, 3))).toBeLessThan(1);
  expect(result.blur.map((v) => [v.w, v.h])).toEqual([
    [64, 64],
    [64, 64],
    [32, 32],
    [32, 32],
  ]);
  expect(result.blur[3].radius).toBeGreaterThan(result.blur[1].radius + 8);
  expect(result.blur[1].peak).toBeGreaterThan(0);
  expect(result.blur[3].peak).toBeGreaterThan(0);
  expect(result.final[3]).toBe(255);
  expect(Math.max(...result.final.slice(0, 3))).toBeGreaterThan(128);
  expect(result.final.slice(0, 3).every((v) => v < 255)).toBe(true);
  mkdirSync(resolve(".local/quality/fix04"), { recursive: true });
  writeFileSync(
    resolve(".local/quality/fix04/hdr-probe.json"),
    JSON.stringify(result, null, 2) + "\n",
  );
});

test("FIX-04 disabled effects retain LDR fidelity without float capability and active HDR fails explicitly", async ({
  page,
}) => {
  await boot(page);
  const result = await page.evaluate(async () => {
    const source = document.createElement("canvas");
    source.width = source.height = 1;
    const ctx = source.getContext("2d")!;
    ctx.fillStyle = "rgb(15,30,60)";
    ctx.fillRect(0, 0, 1, 1);
    const blob = await new Promise<Blob>((done) =>
      source.toBlob((b) => done(b!)),
    );
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const renderer = window["InteractiveRender"].createRenderer({ canvas });
    const gl = canvas.getContext("webgl2")!,
      getExtension = gl.getExtension.bind(gl);
    let floatRequests = 0;
    gl.getExtension = (name) => {
      if (name === "EXT_color_buffer_float") {
        floatRequests++;
        return null;
      }
      return getExtension(name);
    };
    const scene = {
      version: "1.0",
      name: "disabled HDR",
      canvas: { width: 1, height: 1 },
      layers: [{ id: "a", source: { type: "image", path: "assets/a.png" } }],
      postEffects: [{ type: "bloom", intensity: 0 }],
    };
    await renderer.loadScene(scene, async () => blob);
    renderer.render();
    const first = new Uint8Array(4);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, first);
    const beforeRequests = floatRequests;
    let error = "";
    try {
      await renderer.loadScene(
        { ...scene, postEffects: [{ type: "bloom", intensity: 1 }] },
        async () => blob,
      );
    } catch (e) {
      error = String(e);
    }
    renderer.render();
    const retained = new Uint8Array(4);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, retained);
    renderer.dispose();
    return {
      first: [...first],
      retained: [...retained],
      beforeRequests,
      floatRequests,
      error,
    };
  });
  expect(result.first).toEqual([15, 30, 60, 255]);
  expect(result.retained).toEqual(result.first);
  expect(result.beforeRequests).toBe(0);
  expect(result.floatRequests).toBe(1);
  expect(result.error).toContain("HDR/Bloom requires EXT_color_buffer_float");
});

test("FIX-04 bright additive base color is not mistaken for emission", async ({
  page,
}) => {
  await boot(page);
  const result = await page.evaluate(async () => {
    const source = document.createElement("canvas");
    source.width = source.height = 32;
    const ctx = source.getContext("2d")!;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, 32, 32);
    const blob = await new Promise<Blob>((done) =>
      source.toBlob((b) => done(b!)),
    );
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const renderer = window["InteractiveRender"].createRenderer({ canvas });
    const outputs = [];
    for (const intensity of [0, 1]) {
      await renderer.loadScene(
        {
          version: "1.0",
          name: "base is not light",
          canvas: { width: 128, height: 128 },
          layers: [
            { id: "a", source: { type: "image", path: "assets/art.png" } },
            {
              id: "b",
              source: { type: "image", path: "assets/art.png" },
              blendMode: "add",
            },
          ],
          postEffects: [{ type: "bloom", intensity }],
        },
        async () => blob,
      );
      renderer.render();
      const gl = canvas.getContext("webgl2")!,
        pixels = new Uint8Array(128 * 128 * 4);
      gl.readPixels(0, 0, 128, 128, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
      outputs.push([...pixels]);
    }
    renderer.dispose();
    return outputs;
  });
  expect(result[1]).toEqual(result[0]);
});

test("FIX-04 texture budget counts both HDR attachments and four bloom targets", async ({
  page,
}) => {
  await boot(page);
  const result = await page.evaluate(async () => {
    const source = document.createElement("canvas");
    source.width = source.height = 1;
    const blob = await new Promise<Blob>((done) =>
      source.toBlob((b) => done(b!)),
    );
    const manifest = {
      version: "1.0",
      name: "tiny HDR budget",
      canvas: { width: 1, height: 1 },
      layers: [{ id: "a", source: { type: "image", path: "assets/a.png" } }],
      postEffects: [{ type: "bloom", intensity: 1 }],
    };
    const results = [];
    for (const budget of [60, 68]) {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1;
      const renderer = window["InteractiveRender"].createRenderer({
        canvas,
        maxTextureBytes: budget,
      });
      try {
        await renderer.loadScene(manifest, async () => blob);
        renderer.render();
        results.push("pass");
      } catch (error) {
        results.push(String(error));
      } finally {
        renderer.dispose();
      }
    }
    return results;
  });
  expect(result[0]).toContain("Texture memory budget exceeded");
  expect(result[1]).toBe("pass");
});

test("FIX-04 failed bloom allocation cleans its partial pool and can be retried", async ({
  page,
}) => {
  await boot(page);
  const result = await page.evaluate(async () => {
    const source = document.createElement("canvas");
    source.width = source.height = 8;
    const ctx = source.getContext("2d")!;
    ctx.fillStyle = "red";
    ctx.fillRect(0, 0, 8, 8);
    const blob = await new Promise<Blob>((done) =>
      source.toBlob((b) => done(b!)),
    );
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 8;
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      preserveDrawingBuffer: true,
    })!;
    const createTexture = gl.createTexture.bind(gl),
      deleteTexture = gl.deleteTexture.bind(gl),
      createFramebuffer = gl.createFramebuffer.bind(gl);
    let created = 0,
      deleted = 0,
      attempts = 0;
    gl.createTexture = () => {
      const t = createTexture();
      if (t) created++;
      return t;
    };
    gl.deleteTexture = (t) => {
      if (t) deleted++;
      deleteTexture(t);
    };
    gl.createFramebuffer = () =>
      ++attempts === 4 ? null : createFramebuffer();
    const renderer = window["InteractiveRender"].createRenderer({ canvas });
    await renderer.loadScene(
      {
        version: "1.0",
        name: "allocation retry",
        canvas: { width: 8, height: 8 },
        layers: [{ id: "a", source: { type: "image", path: "assets/a.png" } }],
        postEffects: [{ type: "bloom", intensity: 1 }],
      },
      async () => blob,
    );
    let failure = "";
    try {
      renderer.render();
    } catch (error) {
      failure = String(error);
    }
    gl.createFramebuffer = createFramebuffer;
    renderer.render();
    const pixel = new Uint8Array(4);
    gl.readPixels(4, 4, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    const error = gl.getError();
    renderer.dispose();
    return { failure, pixel: [...pixel], created, deleted, error };
  });
  expect(result.failure).toContain("Bloom framebuffer allocation failed");
  expect(result.pixel).toEqual([255, 0, 0, 255]);
  expect(result.created).toBe(result.deleted);
  expect(result.error).toBe(0);
});
