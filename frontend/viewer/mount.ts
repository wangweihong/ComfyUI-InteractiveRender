import { createRenderer, evaluateLayer } from "../../sdk/src/index";
import type { AssetResolver, SceneManifest } from "../../sdk/src/types";
import { approachAngle } from "./motion";

export interface HostOptions {
  pixelRatio?: number;
  maxTextureBytes?: number;
  signal?: AbortSignal;
}

export async function mountScene(
  container: HTMLElement,
  manifest: SceneManifest,
  resolve: AssetResolver,
  options: HostOptions = {},
) {
  const canvas = document.createElement("canvas");
  canvas.style.cssText =
    "width:100%;height:100%;object-fit:contain;touch-action:none;display:block";
  canvas.tabIndex = -1;
  const presentation = manifest.presentation;
  const canFlip = !!presentation?.back;
  const label = canFlip
    ? "Interactive card. Drag to rotate; arrows adjust; Enter flips."
    : "Interactive scene. Move or drag; arrows adjust.";
  canvas.setAttribute("aria-label", label);
  const stage = document.createElement("div"),
    card = document.createElement("div"),
    front = document.createElement("div");
  stage.style.cssText =
    "width:100%;height:100%;display:grid;place-items:center";
  card.style.cssText =
    "position:relative;transform-style:preserve-3d;touch-action:none;user-select:none;cursor:grab";
  card.tabIndex = 0;
  card.setAttribute("role", canFlip ? "button" : "group");
  card.setAttribute("aria-label", label);
  front.style.cssText =
    "position:absolute;inset:0;backface-visibility:hidden;overflow:hidden;border-radius:inherit";
  if (manifest.camera) front.style.overflow = "visible";
  if (presentation) front.style.filter = "drop-shadow(0 18px 30px #000a)";
  front.append(canvas);
  card.append(front);
  stage.append(card);
  let backUrl: string | undefined, backImage: HTMLImageElement | undefined;
  const controls = document.createElement("div"),
    motion = document.createElement("button"),
    recenter = document.createElement("button"),
    errorLabel = document.createElement("div");
  controls.style.cssText =
    "position:absolute;bottom:6px;left:6px;display:flex;gap:6px;z-index:2;font:12px system-ui";
  motion.textContent = "启用倾斜";
  motion.dataset.action = "motion";
  motion.setAttribute("aria-pressed", "false");
  recenter.textContent = "回正";
  recenter.dataset.action = "recenter";
  controls.append(motion, recenter);
  errorLabel.hidden = true;
  errorLabel.setAttribute("role", "alert");
  errorLabel.style.cssText =
    "position:absolute;inset:20px 12px auto;text-align:center;background:#222d;padding:12px;z-index:3;font:13px system-ui";
  container.style.position = "relative";
  container.replaceChildren(stage, controls, errorLabel);
  const renderer = createRenderer({
    canvas,
    pixelRatio: options.pixelRatio ?? Math.min(devicePixelRatio || 1, 2),
    // Desktop viewer budget accommodates native 16-frame art + synchronized masks.
    // The SDK itself retains its 256 MiB default and explicit caller override.
    maxTextureBytes: options.maxTextureBytes ?? 512 * 1024 * 1024,
  });
  const abort = new AbortController(),
    signal = abort.signal;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const limit = presentation?.maxRotation ?? 30;
  const clamp = (v: number, max = limit) => Math.max(-max, Math.min(max, v));
  const neutralYaw = presentation ? -Math.min(20, limit) : 0,
    neutralPitch = presentation ? Math.min(10, limit) : 0;
  const animatedLayers = manifest.layers.filter(
    (l) =>
      l.source.type === "sequence" &&
      l.source.frames.length > 1 &&
      l.behaviors?.some((b) => b.type === "animation"),
  );
  const state = {
    yaw: neutralYaw,
    pitch: neutralPitch,
    targetYaw: neutralYaw,
    targetPitch: neutralPitch,
    base: 0,
    pointer: null as number | null,
    startX: 0,
    startY: 0,
    px: 0,
    py: 0,
    moved: false,
  };
  let frame = 0,
    lastTick = 0,
    started = 0,
    loaded = false,
    disposed = false,
    dirty = true;
  let lastYaw = NaN,
    lastPitch = NaN,
    lastSignature = "",
    fitWidth = 0,
    fitHeight = 0;
  let sensor = false,
    sensorReady = false,
    sensorTimer: number | undefined;
  let origin:
    { beta: number; gamma: number; yaw: number; pitch: number } | undefined;
  const clearSensorTimer = () => {
    if (sensorTimer !== undefined) window.clearTimeout(sensorTimer);
    sensorTimer = undefined;
  };
  const cancelFrame = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTick = 0;
  };
  const cleanup = () => {
    if (disposed) return;
    disposed = true;
    sensor = false;
    clearSensorTimer();
    cancelFrame();
    abort.abort();
    observer.disconnect();
    renderer.dispose();
    options.signal?.removeEventListener("abort", cleanup);
    if (backUrl) URL.revokeObjectURL(backUrl);
  };
  const fail = (error: unknown) => {
    cleanup();
    motion.disabled = recenter.disabled = true;
    canvas.removeAttribute("data-ready");
    errorLabel.textContent = "预览渲染失败：" + String(error);
    errorLabel.hidden = false;
  };
  const timeNow = () => Math.max(0, (performance.now() - started) / 1000);
  const frontFacing = () =>
    Math.cos((state.yaw * Math.PI) / 180) *
      Math.cos((state.pitch * Math.PI) / 180) >
    0.001;
  const signature = (time: number) =>
    animatedLayers
      .map(
        (l) =>
          evaluateLayer(l, manifest, {
            yaw: state.yaw,
            pitch: state.pitch,
            time,
          }).frameIndex,
      )
      .join(":");
  const animationActive = (time: number) =>
    frontFacing() &&
    animatedLayers.some((l) =>
      l.behaviors?.some(
        (b) =>
          b.type === "animation" &&
          (b.loop !== false ||
            (l.source.type === "sequence" &&
              time * b.fps < l.source.frames.length - 1)),
      ),
    );
  const draw = (time: number) => {
    renderer.setInput({ yaw: state.yaw, pitch: state.pitch, time });
    if (presentation && !manifest.camera) {
      card.style.transform = `rotateX(${-state.pitch}deg) rotateY(${state.yaw}deg)`;
      front.style.visibility = frontFacing() ? "visible" : "hidden";
      if (backImage)
        backImage.style.visibility = frontFacing() ? "hidden" : "visible";
    }
    // A legacy CSS back is static. Camera scenes render their own actual back.
    if (!presentation || manifest.camera || frontFacing()) renderer.render();
    lastYaw = state.yaw;
    lastPitch = state.pitch;
    lastSignature = signature(time);
    dirty = false;
  };
  const schedule = () => {
    if (!disposed && loaded && !document.hidden && !frame)
      frame = requestAnimationFrame(tick);
  };
  function tick(now: number) {
    frame = 0;
    if (disposed || document.hidden) return;
    const dt = lastTick
      ? Math.min(100, Math.max(0, now - lastTick))
      : 1000 / 60;
    lastTick = now;
    const direct = reduced.matches && !sensor;
    state.yaw = approachAngle(state.yaw, state.targetYaw, dt, direct);
    state.pitch = approachAngle(state.pitch, state.targetPitch, dt, direct);
    const time = timeNow();
    if (
      dirty ||
      Math.abs(state.yaw - lastYaw) > 1e-6 ||
      Math.abs(state.pitch - lastPitch) > 1e-6 ||
      signature(time) !== lastSignature
    ) {
      try {
        draw(time);
      } catch (error) {
        fail(error);
        return;
      }
    }
    if (
      state.yaw !== state.targetYaw ||
      state.pitch !== state.targetPitch ||
      animationActive(time)
    )
      schedule();
    else lastTick = 0;
  }
  const target = (yaw: number, pitch: number) => {
    if (state.targetYaw === yaw && state.targetPitch === pitch) return;
    state.targetYaw = yaw;
    state.targetPitch = pitch;
    schedule();
  };
  const flip = () => {
    if (!canFlip) return;
    state.base += 180;
    origin = undefined;
    target(state.base, 0);
    card.focus({ preventScroll: true });
  };
  const resize = () => {
    if (disposed || !loaded) return;
    const ratio = manifest.canvas.width / manifest.canvas.height;
    const width = Math.min(
        Math.max(1, container.clientWidth),
        Math.max(1, container.clientHeight) * ratio,
      ),
      height = width / ratio;
    if (width === fitWidth && height === fitHeight) return;
    fitWidth = width;
    fitHeight = height;
    card.style.width = width + "px";
    card.style.height = height + "px";
    card.style.borderRadius =
      ((presentation?.cornerRadius ?? 0) * width) / manifest.canvas.width +
      "px";
    stage.style.perspective = manifest.camera ? "none" : `${3 * width}px`;
    renderer.resize(width, height);
    draw(timeNow());
    schedule();
  };
  const observer = new ResizeObserver(() => {
    try {
      resize();
    } catch (error) {
      fail(error);
    }
  });
  options.signal?.addEventListener("abort", cleanup, { once: true });
  try {
    if (options.signal?.aborted)
      throw new DOMException("Preview aborted", "AbortError");
    await renderer.loadScene(manifest, resolve);
    if (disposed) throw new DOMException("Preview aborted", "AbortError");
    if (presentation?.back && !manifest.camera) {
      const backBlob = await resolve(presentation.back);
      if (disposed) throw new DOMException("Preview aborted", "AbortError");
      backUrl = URL.createObjectURL(backBlob);
      backImage = new Image();
      backImage.src = backUrl;
      await backImage.decode();
      backImage.alt = "Card back";
      backImage.draggable = false;
      backImage.style.cssText =
        "position:absolute;inset:0;width:100%;height:100%;object-fit:fill;backface-visibility:hidden;transform:rotateY(180deg);border-radius:inherit;filter:drop-shadow(0 18px 30px #000a)";
      card.append(backImage);
    }
    if (disposed) throw new DOMException("Preview aborted", "AbortError");
    loaded = true;
    started = performance.now();
    resize();
    observer.observe(container);
    card.addEventListener(
      "pointerdown",
      (e) => {
        if (
          state.pointer !== null ||
          (e.pointerType === "mouse" && e.button !== 0)
        )
          return;
        state.pointer = e.pointerId;
        state.startX = state.px = e.clientX;
        state.startY = state.py = e.clientY;
        state.moved = false;
        card.style.cursor = "grabbing";
        card.focus({ preventScroll: true });
        card.setPointerCapture(e.pointerId);
      },
      { signal },
    );
    card.addEventListener(
      "pointermove",
      (e) => {
        if (state.pointer === e.pointerId) {
          if (
            Math.hypot(e.clientX - state.startX, e.clientY - state.startY) > 5
          )
            state.moved = true;
          const yaw = state.targetYaw + (e.clientX - state.px) * 0.62;
          target(
            canFlip ? yaw : clamp(yaw),
            clamp(
              state.targetPitch + (e.clientY - state.py) * 0.3,
              Math.min(limit, 50),
            ),
          );
          state.px = e.clientX;
          state.py = e.clientY;
        } else if (
          state.pointer === null &&
          !sensor &&
          e.pointerType === "mouse"
        ) {
          const box = stage.getBoundingClientRect();
          const nx = clamp(
            (e.clientX - box.left - box.width / 2) /
              (Math.max(1, fitWidth) / 2),
            1,
          );
          const ny = clamp(
            (e.clientY - box.top - box.height / 2) /
              (Math.max(1, fitHeight) / 2),
            1,
          );
          target(
            state.base + nx * Math.min(limit, 32),
            ny * Math.min(limit, 26),
          );
        }
      },
      { signal },
    );
    const finishDrag = () => {
      state.pointer = null;
      state.base = canFlip ? Math.round(state.targetYaw / 180) * 180 : 0;
      origin = undefined;
      card.style.cursor = "grab";
    };
    card.addEventListener(
      "pointerup",
      (e) => {
        if (state.pointer !== e.pointerId) return;
        const moved = state.moved;
        finishDrag();
        if (card.hasPointerCapture(e.pointerId))
          card.releasePointerCapture(e.pointerId);
        if (!moved) flip();
      },
      { signal },
    );
    card.addEventListener(
      "pointercancel",
      (e) => {
        if (state.pointer === e.pointerId) finishDrag();
      },
      { signal },
    );
    card.addEventListener(
      "lostpointercapture",
      () => {
        if (state.pointer !== null) finishDrag();
      },
      { signal },
    );
    card.addEventListener(
      "pointerleave",
      (e) => {
        if (e.pointerType === "mouse" && state.pointer === null && !sensor)
          target(state.base + neutralYaw, neutralPitch);
      },
      { signal },
    );
    card.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (canFlip) {
            e.preventDefault();
            flip();
          }
        }
        if (e.key.startsWith("Arrow")) {
          e.preventDefault();
          const yaw =
            state.targetYaw +
            (e.key === "ArrowLeft" ? -8 : e.key === "ArrowRight" ? 8 : 0);
          target(
            canFlip ? yaw : clamp(yaw),
            clamp(
              state.targetPitch +
                (e.key === "ArrowUp" ? -8 : e.key === "ArrowDown" ? 8 : 0),
              Math.min(limit, 45),
            ),
          );
          origin = undefined;
        }
      },
      { signal },
    );
    recenter.addEventListener(
      "click",
      () => {
        origin = undefined;
        target(state.base, 0);
      },
      { signal },
    );
    const waitForSensor = () => {
      clearSensorTimer();
      sensorTimer = window.setTimeout(() => {
        if (!disposed && sensor && !sensorReady) {
          sensor = false;
          motion.setAttribute("aria-pressed", "false");
          motion.textContent = "未收到倾斜数据，可拖动";
        }
      }, 6000);
    };
    window.addEventListener(
      "deviceorientation",
      (e) => {
        if (
          !sensor ||
          document.hidden ||
          state.pointer !== null ||
          e.beta === null ||
          e.gamma === null ||
          !Number.isFinite(e.beta) ||
          !Number.isFinite(e.gamma)
        )
          return;
        origin ??= {
          beta: e.beta,
          gamma: e.gamma,
          yaw: state.targetYaw - state.base,
          pitch: state.targetPitch,
        };
        const wrap = (v: number) => ((((v + 180) % 360) + 360) % 360) - 180;
        const beta = wrap(e.beta - origin.beta),
          gamma = wrap(e.gamma - origin.gamma),
          angle = ((screen.orientation?.angle ?? 0) * Math.PI) / 180;
        const delta = (v: number) =>
          Math.abs(v) < 0.3 ? 0 : clamp(v, Math.min(limit, 28));
        target(
          state.base +
            origin.yaw +
            delta((gamma * Math.cos(angle) - beta * Math.sin(angle)) * 0.85),
          clamp(
            origin.pitch +
              delta((beta * Math.cos(angle) + gamma * Math.sin(angle)) * 0.85),
            Math.min(limit, 50),
          ),
        );
        clearSensorTimer();
        sensorReady = true;
        motion.textContent = "关闭倾斜";
        motion.setAttribute("aria-pressed", "true");
      },
      { signal },
    );
    screen.orientation?.addEventListener(
      "change",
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
          sensorReady = false;
          origin = undefined;
          clearSensorTimer();
          motion.setAttribute("aria-pressed", "false");
          motion.textContent = "启用倾斜";
          return;
        }
        if (!isSecureContext) {
          motion.textContent = "倾斜需要 HTTPS";
          return;
        }
        const api =
          globalThis.DeviceOrientationEvent as typeof DeviceOrientationEvent & {
            requestPermission?: () => Promise<string>;
          };
        if (!api) {
          motion.textContent = "设备无倾斜传感器";
          return;
        }
        motion.disabled = true;
        try {
          const permission = api.requestPermission
            ? await api.requestPermission()
            : "granted";
          if (disposed) return;
          if (permission !== "granted") {
            motion.textContent = "倾斜权限未获允许";
            return;
          }
          sensor = true;
          sensorReady = false;
          origin = undefined;
          motion.textContent = "等待倾斜数据";
          motion.setAttribute("aria-pressed", "false");
          waitForSensor();
        } catch {
          if (!disposed) motion.textContent = "倾斜权限不可用";
        } finally {
          if (!disposed) motion.disabled = false;
        }
      },
      { signal },
    );
    document.addEventListener(
      "visibilitychange",
      () => {
        origin = undefined;
        if (document.hidden) {
          cancelFrame();
          clearSensorTimer();
        } else {
          dirty = true;
          if (sensor && !sensorReady) waitForSensor();
          schedule();
        }
      },
      { signal },
    );
    reduced.addEventListener(
      "change",
      () => {
        dirty = true;
        schedule();
      },
      { signal },
    );
    window.addEventListener(
      "pagehide",
      (e) => {
        if (e.persisted) cancelFrame();
        else cleanup();
      },
      { signal },
    );
    window.addEventListener(
      "pageshow",
      (e) => {
        if (e.persisted) {
          dirty = true;
          schedule();
        }
      },
      { signal },
    );
    canvas.addEventListener(
      "webglcontextlost",
      (e) => {
        e.preventDefault();
        fail("图形上下文已丢失，请重新加载预览");
      },
      { signal },
    );
    canvas.dataset.ready = "true";
    schedule();
    return { renderer, canvas, dispose: cleanup };
  } catch (error) {
    cleanup();
    if (!options.signal?.aborted && container.contains(canvas))
      container.textContent = String(error);
    if (options.signal?.aborted)
      throw new DOMException("Preview aborted", "AbortError");
    throw error;
  }
}
