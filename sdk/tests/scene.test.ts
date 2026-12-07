import { describe, it, expect } from "vitest";
import { validateScene, assetPaths } from "../src/scene";
import { evaluateLayer } from "../src/behavior";
import scene from "../../examples/scenes/parallax-scene.json";
import type { SceneManifest } from "../src/types";
describe("portable scene", () => {
  it("material channel metadata is never treated as an asset path", () => {
    const m: SceneManifest = {
      version: "1.0",
      name: "channels",
      canvas: { width: 1, height: 1 },
      layers: [
        {
          id: "x",
          source: { type: "image", path: "assets/art.png" },
          material: {
            emissionMask: "assets/line.png",
            emissionChannel: "alpha",
            holographicChannel: "luminance",
          },
        },
      ],
    };
    validateScene(m);
    expect(assetPaths(m)).toEqual(["assets/art.png", "assets/line.png"]);
  });
  it("accepts arbitrary five layer IDs", () =>
    expect(() => validateScene(scene)).not.toThrow());
  it.each([
    ["version", "2.0"],
    ["unexpected", "bad"],
  ])("rejects %s", (key, v) =>
    expect(() => validateScene({ ...scene, [key]: v })).toThrow(),
  );
  it("rejects traversal, remote code and duplicate IDs", () => {
    for (const path of [
      "../x.png",
      "assets/../x.png",
      "https://x/a.png",
      "assets/%2e%2e/x.png",
    ]) {
      const m = structuredClone(scene);
      m.layers[0].source.path = path;
      expect(() => validateScene(m)).toThrow();
    }
    expect(() =>
      validateScene({ ...scene, layers: [scene.layers[0], scene.layers[0]] }),
    ).toThrow();
  });
  it("sums offsets without changing source objects", () => {
    const m = scene as SceneManifest;
    const l = {
      ...m.layers[0],
      behaviors: [
        { type: "parallax" as const, strength: 0.1 },
        { type: "parallax" as const, strength: 0.2 },
      ],
    };
    const a = evaluateLayer(l, m, { yaw: 30, pitch: -30, time: 2 });
    expect(a.x).toBeCloseTo(160 + 48);
    expect(a.y).toBeCloseTo(240 - 72);
    expect(m.layers[0].transform?.position).toBeUndefined();
  });
});
