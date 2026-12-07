import { it, expect } from "vitest";
import { perspective, planeUV } from "../src/projection";
import type { SceneManifest } from "../src/types";
// @ts-expect-error Immutable third-party JavaScript test reference has no .d.ts.
import { createCardScene } from "../../tests/visual/reference/local-holo/renderer.js";

const scene: SceneManifest = {
  version: "1.0",
  name: "generic planes",
  canvas: { width: 832, height: 1232 },
  camera: { type: "perspective" },
  layers: [],
};
it("shares the exact reference camera matrix, viewing vector and face semantics", () => {
  for (const [yaw, pitch] of [
    [0, 0],
    [-15, 0],
    [15, 0],
    [0, -15],
    [0, 15],
    [25, 15],
    [180, 0],
  ]) {
    const actual = perspective(scene, { yaw, pitch, time: 0 }, 1280 / 1895);
    const reference = createCardScene(
      1232 / 832,
      1.6,
      -pitch,
      yaw,
      1280 / 1895,
      false,
    );
    expect([...actual.matrix]).toEqual([...reference.mvp]);
    expect(actual.view).toEqual(reference.view);
    expect(actual.front).toBe(reference.front);
  }
});
it("inverse plane mapping follows source coordinates at signed depth and arbitrary transforms", () => {
  for (const z of [-120, 0, 120]) {
    const reference = createCardScene(
      1232 / 832,
      1.6,
      -15,
      25,
      1280 / 1895,
      false,
    );
    const plane = {
      x: 416,
      y: 616,
      z,
      rotation: 0,
      anchor: [0.5, 0.5],
      scale: [1, 1],
    };
    const inverse = planeUV(reference.mvp, scene, plane, 832, 1232)!;
    for (const [u, v] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
      [0.37, 0.62],
    ]) {
      const x = u * 2 - 1,
        y = ((1 - v * 2) * 1232) / 832,
        depth = z / 416,
        m = reference.mvp;
      const px = m[0] * x + m[4] * y + m[8] * depth + m[12],
        py = m[1] * x + m[5] * y + m[9] * depth + m[13],
        w = m[3] * x + m[7] * y + m[11] * depth + m[15];
      const su = (px / w + 1) / 2,
        sv = (py / w + 1) / 2;
      const denominator = inverse[2] * su + inverse[5] * sv + inverse[8];
      expect(
        (inverse[0] * su + inverse[3] * sv + inverse[6]) / denominator,
      ).toBeCloseTo(u, 5);
      expect(
        (inverse[1] * su + inverse[4] * sv + inverse[7]) / denominator,
      ).toBeCloseTo(v, 5);
    }
  }
});
