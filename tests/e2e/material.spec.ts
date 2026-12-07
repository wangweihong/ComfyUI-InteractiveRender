import { test, expect } from "@playwright/test";
import { resolve } from "node:path";

async function boot(page) {
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({
    path: resolve("sdk/dist/interactive-render.global.js"),
  });
  await page.evaluate(() => {
    window["blob"] = async (color: string) => {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 64, 64);
      return new Promise<Blob>((done) => c.toBlob((b) => done(b!)));
    };
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    window["renderer"] = window["InteractiveRender"].createRenderer({ canvas });
    window["read"] = () => {
      const gl = canvas.getContext("webgl2")!,
        p = new Uint8Array(64 * 64 * 4);
      gl.readPixels(0, 0, 64, 64, gl.RGBA, gl.UNSIGNED_BYTE, p);
      return [...p];
    };
    window["scene"] = (layers, postEffects = []) => ({
      version: "1.0",
      name: "material coverage",
      canvas: { width: 64, height: 64 },
      layers,
      postEffects,
    });
  });
}

test("FIX-05 mask channels are explicit and coverage strength is continuous", async ({
  page,
}) => {
  await boot(page);
  const result = await page.evaluate(async () => {
    const assets = {
      "assets/art.png": await window["blob"]("rgb(128,128,128)"),
      "assets/black.png": await window["blob"]("black"),
      "assets/half.png": await window["blob"]("rgba(255,255,255,0.5)"),
      "assets/white.png": await window["blob"]("white"),
      "assets/green.png": await window["blob"]("lime"),
    };
    const values = [];
    for (const [mask, channel] of [
      ["black", "coverage"],
      ["half", "coverage"],
      ["white", "coverage"],
      ["black", "alpha"],
      ["green", "coverage"],
      ["green", "luminance"],
    ]) {
      const material = {
        emissionMask: `assets/${mask}.png`,
        emissionChannel: channel,
      };
      await window["renderer"].loadScene(
        window["scene"]([
          {
            id: "emitter",
            source: { type: "image", path: "assets/art.png" },
            material,
            effects: [{ type: "contourGlow", intensity: 0.15 }],
          },
        ]),
        async (path) => assets[path],
      );
      window["renderer"].render();
      values.push(
        window["read"]().slice((32 * 64 + 32) * 4, (32 * 64 + 32) * 4 + 4),
      );
    }
    window["renderer"].dispose();
    return values;
  });
  expect(result[0]).toEqual([128, 128, 128, 255]);
  expect(result[4]).toEqual(result[0]);
  expect(result[3]).toEqual(result[2]);
  for (let c = 0; c < 3; c++) {
    expect(result[1][c]).toBeGreaterThan(result[0][c]);
    expect(result[2][c]).toBeGreaterThan(result[1][c]);
    expect(result[5][c]).toBeGreaterThan(result[0][c]);
    expect(result[5][c]).toBeLessThan(result[2][c]);
  }
});

test("FIX-05 auxiliary frames interpolate scalar coverage before combining RGB and alpha", async ({
  page,
}) => {
  await boot(page);
  const result = await page.evaluate(async () => {
    const assets = {
      "assets/a.png": await window["blob"]("rgb(128,128,128)"),
      "assets/b.png": await window["blob"]("rgb(128,128,128)"),
      "assets/half.png": await window["blob"](
        "rgba(255,255,255,0.5019607843137255)",
      ),
      "assets/black.png": await window["blob"]("black"),
      "assets/quarter.png": await window["blob"](
        "rgba(255,255,255,0.25098039215686274)",
      ),
    };
    const results = [];
    for (const type of ["holographic", "contourGlow"]) {
      const frameKey =
          type === "holographic" ? "holographicFrames" : "emissionFrames",
        maskKey = type === "holographic" ? "holographicMask" : "emissionMask";
      const effect = { type, intensity: type === "holographic" ? 1 : 0.15 };
      const base = { id: "x", effects: [effect] };
      const sequence = {
        ...base,
        source: { type: "sequence", frames: ["assets/a.png", "assets/b.png"] },
        material: { [frameKey]: ["assets/half.png", "assets/black.png"] },
        behaviors: [
          {
            type: "lenticular",
            axis: "yaw",
            angleRange: [-30, 30],
            transition: { type: "crossfade", widthDegrees: 6 },
          },
        ],
      };
      const reference = {
        ...base,
        source: { type: "image", path: "assets/a.png" },
        material: { [maskKey]: "assets/quarter.png" },
      };
      const pixels = [];
      for (const layer of [sequence, reference]) {
        await window["renderer"].loadScene(
          window["scene"]([layer]),
          async (path) => assets[path],
        );
        window["renderer"].setInput({ yaw: 0, pitch: 0, time: 0 });
        window["renderer"].render();
        pixels.push(window["read"]());
      }
      results.push(pixels[0].every((v, i) => v === pixels[1][i]));
    }
    window["renderer"].dispose();
    return results;
  });
  expect(result).toEqual([true, true]);
});

test("FIX-05 opaque and partial foregrounds occlude direct light and blurred light", async ({
  page,
}) => {
  await boot(page);
  const result = await page.evaluate(async () => {
    const assets = {
      "assets/art.png": await window["blob"]("rgb(128,128,128)"),
      "assets/line.png": await window["blob"]("white"),
    };
    const values = [];
    for (const opacity of [0, 0.5, 1]) {
      const layers = [
        {
          id: "emitter",
          source: { type: "image", path: "assets/art.png" },
          material: { emissionMask: "assets/line.png" },
          effects: [{ type: "contourGlow", intensity: 0.15 }],
        },
        {
          id: "occluder-without-material",
          source: { type: "image", path: "assets/art.png" },
          opacity,
        },
      ];
      await window["renderer"].loadScene(
        window["scene"](layers, [{ type: "bloom", intensity: 1 }]),
        async (path) => assets[path],
      );
      window["renderer"].render();
      values.push(
        window["read"]().slice((32 * 64 + 32) * 4, (32 * 64 + 32) * 4 + 4),
      );
    }
    window["renderer"].dispose();
    return values;
  });
  expect(result[2]).toEqual([128, 128, 128, 255]);
  for (let c = 0; c < 3; c++) {
    expect(result[0][c]).toBeGreaterThan(result[1][c]);
    expect(result[1][c]).toBeGreaterThan(result[2][c]);
  }
});

test("FIX-05 nonzero masks and Bloom never light transparent source regions or holes", async ({
  page,
}) => {
  await boot(page);
  const result = await page.evaluate(async () => {
    const source = document.createElement("canvas");
    source.width = source.height = 64;
    const ctx = source.getContext("2d")!;
    ctx.fillStyle = "rgb(128,128,128)";
    ctx.fillRect(8, 8, 48, 48);
    ctx.clearRect(24, 24, 16, 16);
    const assets = {
      "assets/art.png": await new Promise<Blob>((done) =>
        source.toBlob((b) => done(b!)),
      ),
      "assets/line.png": await window["blob"]("white"),
    };
    await window["renderer"].loadScene(
      window["scene"](
        [
          {
            id: "perforated-art",
            source: { type: "image", path: "assets/art.png" },
            material: { emissionMask: "assets/line.png" },
            effects: [{ type: "contourGlow", intensity: 0.15 }],
          },
        ],
        [{ type: "bloom", intensity: 1 }],
      ),
      async (path) => assets[path],
    );
    window["renderer"].render();
    const pixels = window["read"]();
    let wrong = 0;
    for (let y = 0; y < 64; y++)
      for (let x = 0; x < 64; x++)
        if (
          x < 8 ||
          x >= 56 ||
          y < 8 ||
          y >= 56 ||
          (x >= 24 && x < 40 && y >= 24 && y < 40)
        ) {
          const i = ((63 - y) * 64 + x) * 4;
          if (pixels.slice(i, i + 4).some((v) => v !== 0)) wrong++;
        }
    window["renderer"].dispose();
    return wrong;
  });
  expect(result).toBe(0);
});
