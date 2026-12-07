import { it, expect } from "vitest";
import { evaluateLayer } from "../src/behavior";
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
