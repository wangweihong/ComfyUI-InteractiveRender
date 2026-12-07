import { it, expect } from "vitest";
import { evaluateLayer, mapAngleToFrame } from "../src/behavior";
import { validateScene } from "../src/scene";
import type { Layer, SceneManifest, Behavior } from "../src/types";
const base: SceneManifest = {
  version: "1.0",
  name: "sequence",
  canvas: { width: 10, height: 10 },
  layers: [],
};
const frames = ["assets/a.png", "assets/b.png", "assets/c.png"];
const layer = (behavior: Behavior): Layer => ({
  id: "x",
  source: { type: "sequence", frames },
  behaviors: [behavior],
});
it("angle endpoints, single frame and transition center", () => {
  const b: Behavior = {
    type: "lenticular",
    axis: "yaw",
    angleRange: [-30, 30],
    transition: { type: "flip" },
  };
  const evaluate = (yaw: number) =>
    evaluateLayer(layer(b), base, { yaw, pitch: 0, time: 0 });
  expect(evaluate(-100).frameIndex).toBe(0);
  expect(evaluate(0).frameIndex).toBe(1);
  expect(evaluate(100).frameIndex).toBe(2);
  const c = layer({ ...b, transition: { type: "crossfade", widthDegrees: 6 } });
  expect(
    evaluateLayer(c, base, { yaw: -15, pitch: 0, time: 0 }).mix,
  ).toBeCloseTo(0.5);
});
it("time wraps or clamps independently of angle", () => {
  const l = layer({ type: "animation", fps: 2 });
  expect(
    evaluateLayer(l, base, { yaw: 100, pitch: 0, time: 1.5 }).frameIndex,
  ).toBe(0);
  expect(
    evaluateLayer(layer({ type: "animation", fps: 2, loop: false }), base, {
      yaw: 0,
      pitch: 0,
      time: 99,
    }).frameIndex,
  ).toBe(2);
});
it("rejects driver conflicts and mismatched auxiliary frame count", () => {
  const l = layer({ type: "animation", fps: 2 });
  l.behaviors!.push({
    type: "lenticular",
    axis: "yaw",
    angleRange: [-30, 30],
    transition: { type: "flip" },
  });
  expect(() => validateScene({ ...base, layers: [l] })).toThrow();
  l.behaviors!.pop();
  l.material = { emissionFrames: ["assets/mask.png"] };
  expect(() => validateScene({ ...base, layers: [l] })).toThrow();
});

it("continuous 2/3/16-frame mapping is reversible with pure endpoints and no interval reset", () => {
  for (const count of [2, 3, 16])
    for (const type of ["crossfade", "stripe"] as const)
      for (const width of [0.1, 6, 180]) {
        const l: Layer = {
          id: "scan",
          source: {
            type: "sequence",
            frames: Array.from({ length: count }, (_, i) => `assets/${i}.png`),
          },
          behaviors: [
            {
              type: "lenticular",
              axis: "yaw",
              angleRange: [-30, 30],
              transition: { type, widthDegrees: width },
            },
          ],
        };
        const sample = (yaw: number) =>
          evaluateLayer(l, base, { yaw, pitch: 0, time: 0 });
        const position = (yaw: number) => {
          const s = sample(yaw);
          return s.frameIndex * (1 - s.mix) + s.nextFrame * s.mix;
        };
        expect(position(-100)).toBe(0);
        expect(position(100)).toBe(count - 1);
        const forward = Array.from({ length: 1201 }, (_, i) =>
          position(-30 + i / 20),
        );
        for (let i = 1; i < forward.length; i++)
          expect(forward[i]).toBeGreaterThanOrEqual(forward[i - 1] - 1e-12);
        const reverse = Array.from({ length: 1201 }, (_, i) =>
          position(30 - i / 20),
        ).reverse();
        forward.forEach((v, i) => expect(reverse[i]).toBeCloseTo(v, 10));
        for (let i = 1; i < count - 1; i++) {
          const yaw = -30 + (60 * i) / (count - 1);
          expect(position(yaw + 1e-7) - position(yaw - 1e-7)).toBeLessThan(
            1e-5,
          );
          expect(position(yaw)).toBeCloseTo(i, 10);
        }
      }
});

it("public continuous locator validates input and supports one frame", () => {
  expect(mapAngleToFrame(0, -30, 30, 1)).toEqual({
    currentFrame: 0,
    nextFrame: 0,
    progress: 0,
  });
  expect(mapAngleToFrame(30, -30, 30, 16)).toEqual({
    currentFrame: 15,
    nextFrame: 15,
    progress: 0,
  });
  for (const args of [
    [0, 0, 0, 2],
    [NaN, -30, 30, 2],
    [0, -30, 30, 0],
    [0, -30, 30, 1.5],
  ])
    expect(() =>
      mapAngleToFrame(...(args as [number, number, number, number])),
    ).toThrow();
});
