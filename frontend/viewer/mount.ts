import { createRenderer } from "../../sdk/src/index";
import type { AssetResolver, SceneManifest } from "../../sdk/src/types";
export async function mountScene(
  container: HTMLElement,
  manifest: SceneManifest,
  resolve: AssetResolver,
) {
  const canvas = document.createElement("canvas");
  canvas.style.cssText =
    "width:100%;height:100%;object-fit:contain;touch-action:none;display:block";
  canvas.tabIndex = 0;
  canvas.setAttribute(
    "aria-label",
    "Interactive scene. Move or drag; arrows rotate; Enter flips card.",
  );
  const presentation = manifest.presentation;
  const stage = document.createElement("div"),
    card = document.createElement("div");
  stage.style.cssText =
    "width:100%;height:100%;display:grid;place-items:center;perspective:1000px";
  card.style.cssText =
    "position:relative;transform-style:preserve-3d;touch-action:none";
  stage.append(card);
  const front = document.createElement("div");
  front.style.cssText =
    "position:absolute;inset:0;backface-visibility:hidden;overflow:hidden";
  front.append(canvas);
  card.append(front);
  front.style.borderRadius = "inherit";
  if (manifest.camera) {
    // Perspective and the frame aperture are already composed by the SDK.
    // Applying a second CSS projection would magnify/crop the same card twice.
    stage.style.perspective = "none";
    front.style.overflow = "visible";
  }
  let backUrl: string | undefined;
  const controls = document.createElement("div");
  controls.style.cssText =
    "position:absolute;bottom:6px;left:6px;display:flex;gap:6px;z-index:2;font:12px system-ui";
  const motion = document.createElement("button");
  motion.textContent = "启用倾斜";
  motion.setAttribute("aria-pressed", "false");
  controls.append(motion);
  container.style.position = "relative";
  container.replaceChildren(stage, controls);
  const renderer = createRenderer({
    canvas,
    pixelRatio: Math.min(devicePixelRatio || 1, 2),
  });
  const abort = new AbortController();
  const signal = abort.signal;
  const animated = manifest.layers.some((l) =>
    l.behaviors?.some((b) => b.type === "animation"),
  );
  const started = performance.now();
  let frame = 0,
    disposed = false,
    yaw = 0,
    pitch = 0,
    flipped = false,
    origin: { beta: number; gamma: number } | undefined,
    sensor = false;
  const setStatus = (s: string) => {
    motion.textContent = s;
  };
  const update = () => {
    if (disposed) return;
    renderer.setInput({
      yaw: manifest.camera && flipped ? yaw + 180 : yaw,
      pitch,
      time: (performance.now() - started) / 1000,
    });
    if (presentation && !manifest.camera)
      card.style.transform = `rotateX(${-pitch}deg) rotateY(${yaw + (flipped ? 180 : 0)}deg)`;
    renderer.render();
  };
  const resize = () => {
    if (disposed) return;
    const w = Math.max(1, container.clientWidth),
      h = Math.max(1, container.clientHeight);
    const ratio = manifest.canvas.width / manifest.canvas.height;
    const width = Math.min(w, h * ratio),
      height = width / ratio;
    card.style.width = width + "px";
    card.style.borderRadius =
      ((presentation?.cornerRadius ?? 0) * width) / manifest.canvas.width +
      "px";
    card.style.height = height + "px";
    renderer.resize(width, height);
    renderer.render();
  };
  const observer = new ResizeObserver(resize);
  const cleanup = () => {
    if (disposed) return;
    disposed = true;
    sensor = false;
    abort.abort();
    cancelAnimationFrame(frame);
    observer.disconnect();
    renderer.dispose();
    if (backUrl) URL.revokeObjectURL(backUrl);
  };
  try {
    await renderer.loadScene(manifest, resolve);
    if (disposed) throw Error("Mount removed");
    if (presentation?.back && !manifest.camera) {
      const blob = await resolve(presentation.back);
      backUrl = URL.createObjectURL(blob);
      const back = document.createElement("img");
      back.src = backUrl;
      await back.decode();
      back.alt = "Card back";
      back.style.cssText =
        "position:absolute;inset:0;width:100%;height:100%;object-fit:fill;backface-visibility:hidden;transform:rotateY(180deg)";
      back.style.borderRadius = "inherit";
      card.append(back);
    }
    resize();
    observer.observe(container);
    const limit = presentation?.maxRotation ?? 30;
    const clamp = (v: number) => Math.max(-limit, Math.min(limit, v));
    stage.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch" && e.buttons === 0) return;
        const b = stage.getBoundingClientRect();
        yaw = clamp(((e.clientX - b.left) / b.width - 0.5) * limit * 2);
        pitch = clamp(((e.clientY - b.top) / b.height - 0.5) * limit * 2);
        update();
      },
      { signal },
    );
    let start: { x: number; y: number } | undefined;
    stage.addEventListener(
      "pointerdown",
      (e) => {
        if (!card.contains(e.target as Node)) return;
        start = { x: e.clientX, y: e.clientY };
        stage.setPointerCapture(e.pointerId);
      },
      { signal },
    );
    stage.addEventListener(
      "pointerup",
      (e) => {
        if (
          presentation?.back &&
          start &&
          Math.hypot(e.clientX - start.x, e.clientY - start.y) < 5
        ) {
          flipped = !flipped;
          update();
        }
        start = undefined;
      },
      { signal },
    );
    stage.addEventListener(
      "pointerleave",
      () => {
        if (!sensor) {
          yaw = pitch = 0;
          update();
        }
      },
      { signal },
    );
    canvas.addEventListener(
      "keydown",
      (e) => {
        if ((e.key === "Enter" || e.key === " ") && presentation?.back) {
          e.preventDefault();
          flipped = !flipped;
          update();
        }
        if (e.key.startsWith("Arrow")) {
          e.preventDefault();
          yaw = clamp(
            yaw + (e.key === "ArrowLeft" ? -5 : e.key === "ArrowRight" ? 5 : 0),
          );
          pitch = clamp(
            pitch + (e.key === "ArrowUp" ? -5 : e.key === "ArrowDown" ? 5 : 0),
          );
          update();
        }
      },
      { signal },
    );
    const onOrientation = (e: DeviceOrientationEvent) => {
      if (
        !sensor ||
        document.hidden ||
        start ||
        e.beta === null ||
        e.gamma === null ||
        !Number.isFinite(e.beta) ||
        !Number.isFinite(e.gamma)
      )
        return;
      origin ??= { beta: e.beta, gamma: e.gamma };
      const wrap = (v: number) => ((((v + 180) % 360) + 360) % 360) - 180;
      const b = wrap(e.beta - origin.beta),
        g = wrap(e.gamma - origin.gamma),
        a = ((screen.orientation?.angle ?? 0) * Math.PI) / 180;
      yaw = clamp(g * Math.cos(a) - b * Math.sin(a));
      pitch = clamp(b * Math.cos(a) + g * Math.sin(a));
      update();
    };
    window.addEventListener("deviceorientation", onOrientation, { signal });
    screen.orientation?.addEventListener(
      "change",
      () => {
        origin = undefined;
      },
      { signal },
    );
    document.addEventListener(
      "visibilitychange",
      () => {
        origin = undefined;
      },
      { signal },
    );
    motion.addEventListener(
      "click",
      async () => {
        if (sensor) {
          sensor = false;
          motion.setAttribute("aria-pressed", "false");
          setStatus("启用倾斜");
          return;
        }
        if (!isSecureContext) {
          setStatus("倾斜需要 HTTPS");
          return;
        }
        const api =
          globalThis.DeviceOrientationEvent as typeof DeviceOrientationEvent & {
            requestPermission?: () => Promise<string>;
          };
        if (!api) {
          setStatus("设备无倾斜传感器");
          return;
        }
        try {
          const permission = api.requestPermission
            ? await api.requestPermission()
            : "granted";
          if (permission !== "granted") {
            setStatus("倾斜权限未获允许");
            return;
          }
          sensor = true;
          origin = undefined;
          motion.setAttribute("aria-pressed", "true");
          setStatus("倾斜已启用（待设备数据）");
        } catch {
          setStatus("倾斜权限不可用");
        }
      },
      { signal },
    );
    if (animated) {
      const tick = () => {
        if (disposed) return;
        if (!document.hidden) update();
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }
    canvas.dataset.ready = "true";
    return { renderer, canvas, dispose: cleanup };
  } catch (e) {
    cleanup();
    if (container.contains(canvas)) container.textContent = String(e);
    throw e;
  }
}
