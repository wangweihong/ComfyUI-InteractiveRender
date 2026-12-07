import type { Layer, RenderInput, SceneManifest } from "./types";
export function evaluateLayer(l: Layer, m: SceneManifest, input: RenderInput) {
  const t = l.transform;
  let x = t?.position?.[0] ?? m.canvas.width / 2,
    y = t?.position?.[1] ?? m.canvas.height / 2;
  let frameIndex = 0,
    nextFrame = 0,
    mix = 0,
    stripeDensity = 0;
  const count = l.source.type === "sequence" ? l.source.frames.length : 1;
  for (const b of l.behaviors ?? []) {
    if (b.type === "parallax") {
      x +=
        Math.sin(((input.yaw % 360) * Math.PI) / 180) *
        b.strength *
        m.canvas.width;
      y +=
        Math.sin(((input.pitch % 360) * Math.PI) / 180) *
        b.strength *
        m.canvas.height;
    }
    if (b.type === "animation") {
      const time = Math.max(0, input.time);
      frameIndex =
        b.loop === false
          ? Math.min(Math.floor(time * b.fps), count - 1)
          : Math.floor((time % (count / b.fps)) * b.fps) % count;
      nextFrame = frameIndex;
    }
    if (b.type === "lenticular" && count > 1) {
      const [min, max] = b.angleRange;
      const raw =
        Math.max(0, Math.min(1, (input[b.axis] - min) / (max - min))) *
        (count - 1);
      if (b.transition.type === "flip") {
        frameIndex = Math.min(count - 1, Math.floor(raw + 0.5));
        nextFrame = frameIndex;
      } else {
        frameIndex = Math.min(count - 2, Math.floor(raw));
        nextFrame = frameIndex + 1;
        mix = Math.max(
          0,
          Math.min(
            1,
            ((raw - frameIndex - 0.5) * (max - min)) /
              (count - 1) /
              (b.transition.widthDegrees ?? 6) +
              0.5,
          ),
        );
        stripeDensity =
          b.transition.type === "stripe"
            ? (b.transition.lensDensity ?? 120)
            : 0;
      }
    }
  }
  return {
    x,
    y,
    anchor: t?.anchor ?? [0.5, 0.5],
    scale: t?.scale ?? [1, 1],
    rotation: ((t?.rotation ?? 0) * Math.PI) / 180,
    opacity: l.opacity ?? 1,
    frameIndex,
    nextFrame,
    mix,
    stripeDensity,
  };
}
