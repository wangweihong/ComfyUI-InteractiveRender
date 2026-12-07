import { execFileSync } from "node:child_process";
import { test, expect } from "@playwright/test";
import { resolve } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";
const output = resolve(".local/quality/fix07");
test.beforeAll(() => { execFileSync(process.env.IR_PYTHON || "python3", ["scripts/prepare-lenticular-fixtures.py"]); });
test("FIX-07 real 2/3-person and native 16-frame sequences scan reversibly without blank or reset frames", async ({
  page,
}) => {
  test.setTimeout(240000);
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({
    path: resolve("sdk/dist/interactive-render.global.js"),
  });
  const result = await page.evaluate(async () => {
    const sdk = window["InteractiveRender"];
    const canvas = document.createElement("canvas");
    document.body.replaceChildren(canvas);
    const r = sdk.createRenderer({ canvas, maxTextureBytes: 512 * 1024 ** 2 });
    const resolveAsset = async (p: string) =>
      (await fetch("/.local/quality/fix07/fixtures/" + p.slice(7))).blob();
    const fingerprint = () => {
      const gl = canvas.getContext("webgl2")!;
      const bytes = new Uint8Array(canvas.width * canvas.height * 4);
      gl.readPixels(
        0,
        0,
        canvas.width,
        canvas.height,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        bytes,
      );
      let hash = 2166136261,
        alpha = 0,
        light = 0;
      for (let i = 0; i < bytes.length; i++) {
        hash = Math.imul(hash ^ bytes[i], 16777619);
        if (i % 4 === 3) alpha += bytes[i];
        else light += bytes[i];
      }
      return { hash: hash >>> 0, alpha, light, error: gl.getError() };
    };
    const results = [];
    for (const count of [2, 3, 16])
      for (const mode of ["flip", "crossfade", "stripe"]) {
        const large = count === 16,
          w = 1024,
          h = 1536;
        const paths = Array.from({ length: count }, (_, i) =>
          large
            ? `assets/frame-${String(i).padStart(2, "0")}.png`
            : `assets/person-${i}.png`,
        );
        const behavior = {
          type: "lenticular",
          axis: "yaw",
          angleRange: [-30, 30],
          transition: { type: mode, widthDegrees: 6, lensDensity: 120 },
        };
        const layer: any = {
          id: "art",
          source: { type: "sequence", frames: paths },
          behaviors: [behavior],
        };
        const layers: any[] = [];
        if (large) {
          layers.push({
            id: "plate",
            source: {
              type: "sequence",
              frames: paths.map(
                (_, i) => `assets/background-${String(i).padStart(2, "0")}.png`,
              ),
            },
            behaviors: [behavior],
          });
          layer.material = {
            emissionFrames: paths.map(
              (_, i) => `assets/mask-${String(i).padStart(2, "0")}.png`,
            ),
            holographicFrames: paths.map(
              (_, i) => `assets/mask-${String(i).padStart(2, "0")}.png`,
            ),
          };
          layer.effects = [
            { type: "contourGlow", intensity: 0.15 },
            { type: "holographic", intensity: 0.2, glitter: 0, stars: 0 },
          ];
        }
        layers.push(layer);
        const m: any = {
          version: "1.0",
          name: "real scan",
          canvas: { width: w, height: h },
          layers,
        };
        if (large) m.postEffects = [{ type: "bloom", intensity: 1 }];
        r.resize(w, h);
        await r.loadScene(m, resolveAsset);
        // Include all exact interval boundaries and both nearby sides. Hashes on
        // the return scan must match the forward scan exactly, including light.
        const angles = [
          ...new Set([
            -30,
            30,
            ...Array.from(
              { length: count },
              (_, i) => -30 + (60 * i) / (count - 1),
            ).flatMap((a) => [
              Math.max(-30, a - 0.000001),
              a,
              Math.min(30, a + 0.000001),
            ]),
            ...Array.from({ length: 31 }, (_, i) => -30 + 2 * i),
          ]),
        ].sort((a, b) => a - b);
        const forward = [];
        for (const yaw of angles) {
          r.setInput({ yaw, pitch: 0, time: 0 });
          r.render();
          forward.push(fingerprint());
        }
        const reverse = [];
        for (const yaw of [...angles].reverse()) {
          r.setInput({ yaw, pitch: 0, time: 0 });
          r.render();
          reverse.push(fingerprint());
        }
        reverse.reverse();
        const boundaryErrors = [];
        if (mode !== "flip")
          for (let i = 1; i < count - 1; i++) {
            const a = -30 + (60 * i) / (count - 1),
              index = angles.indexOf(a);
            for (const j of [index - 1, index + 1])
              boundaryErrors.push(
                Math.abs(forward[index].light - forward[j].light) / (w * h * 3),
              );
          }
        results.push({
          count,
          mode,
          width: canvas.width,
          height: canvas.height,
          angles,
          forward,
          reverse,
          boundaryErrors,
        });
        if (mode === "stripe") {
          r.setInput({ yaw: -14 });
          r.render();
          window["lastScan"] = canvas.toDataURL();
        }
      }
    r.dispose();
    return results;
  });
  mkdirSync(output, { recursive: true });
  writeFileSync(output + "/scans.json", JSON.stringify(result, null, 2));
  for (const scan of result) {
    expect(scan.reverse).toEqual(scan.forward);
    expect(
      scan.forward.every((p) => p.error === 0 && p.alpha > 0 && p.light > 0),
    ).toBe(true);
    expect(scan.width).toBe(1024);
    expect(scan.height).toBe(1536);
    expect(scan.forward[0].hash).not.toBe(scan.forward.at(-1)!.hash);
    for (const error of scan.boundaryErrors) expect(error).toBeLessThan(0.01);
  }
  const image = await page.evaluate(() => window["lastScan"]);
  writeFileSync(
    output + "/real-stripe.png",
    Buffer.from(image.split(",")[1], "base64"),
  );
});

test("FIX-07 subpixel lens stripes integrate coverage instead of aliasing into full-frame flicker", async ({
  page,
}) => {
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({
    path: resolve("sdk/dist/interactive-render.global.js"),
  });
  const values = await page.evaluate(async () => {
    const sdk = window["InteractiveRender"],
      c = document.createElement("canvas");
    c.width = c.height = 64;
    const r = sdk.createRenderer({ canvas: c });
    const solid = async (color: string) => {
      const a = document.createElement("canvas");
      a.width = a.height = 64;
      const ctx = a.getContext("2d")!;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 64, 64);
      return await new Promise<Blob>((resolve) => a.toBlob((b) => resolve(b!)));
    };
    const assets = {
      "assets/a.png": await solid("red"),
      "assets/b.png": await solid("blue"),
    };
    await r.loadScene(
      {
        version: "1.0",
        name: "lens integration",
        canvas: { width: 64, height: 64 },
        layers: [
          {
            id: "a",
            source: {
              type: "sequence",
              frames: ["assets/a.png", "assets/b.png"],
            },
            behaviors: [
              {
                type: "lenticular",
                axis: "yaw",
                angleRange: [-30, 30],
                transition: {
                  type: "stripe",
                  widthDegrees: 60,
                  lensDensity: 1000,
                },
              },
            ],
          },
        ],
      },
      async (p) => assets[p],
    );
    r.setInput({ yaw: 0 });
    r.render();
    const gl = c.getContext("webgl2")!,
      pixels = new Uint8Array(256);
    gl.readPixels(0, 32, 64, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    r.dispose();
    return [...pixels];
  });
  const integral = (x: number) =>
      Math.floor(x) * 0.5 + Math.min(x - Math.floor(x), 0.5),
    encode = (x: number) =>
      Math.round(
        255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055),
      );
  for (let i = 0; i < 64; i++) {
    const phase = ((i + 0.5) * 1000) / 64,
      d = 1000 / 64,
      mix = (integral(phase + d / 2) - integral(phase - d / 2)) / d;
    expect(Math.abs(values[i * 4] - encode(1 - mix))).toBeLessThanOrEqual(1);
    expect(Math.abs(values[i * 4 + 2] - encode(mix))).toBeLessThanOrEqual(1);
    expect(values[i * 4 + 3]).toBe(255);
  }
});

test("FIX-07 displaced layers share the same card-surface lens phase", async ({
  page,
}) => {
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({
    path: resolve("sdk/dist/interactive-render.global.js"),
  });
  const equal = await page.evaluate(async () => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const r = window["InteractiveRender"].createRenderer({ canvas });
    const assets = {};
    for (const [path, color] of [
      ["assets/a.png", "red"],
      ["assets/b.png", "blue"],
    ]) {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 64, 64);
      assets[path] = await new Promise<Blob>((resolve) =>
        c.toBlob((b) => resolve(b!)),
      );
    }
    const a = {
      id: "a",
      source: { type: "sequence", frames: ["assets/a.png", "assets/b.png"] },
      behaviors: [
        {
          type: "lenticular",
          axis: "yaw",
          angleRange: [-30, 30],
          transition: { type: "stripe", widthDegrees: 60, lensDensity: 7 },
        },
      ],
    };
    const m: any = {
      version: "1.0",
      name: "shared lenses",
      canvas: { width: 64, height: 64 },
      layers: [a],
    };
    await r.loadScene(m, async (p) => assets[p]);
    r.setInput({ yaw: 0 });
    r.render();
    const before = canvas.toDataURL();
    m.layers.push({ ...a, id: "b", transform: { position: [48, 32] } });
    await r.loadScene(m, async (p) => assets[p]);
    r.render();
    const same = before === canvas.toDataURL();
    r.dispose();
    return same;
  });
  expect(equal).toBe(true);
});
