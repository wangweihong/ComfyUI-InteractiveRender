import { test, expect } from "@playwright/test";
import { resolve } from "node:path";
async function boot(page) {
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({
    path: resolve("sdk/dist/interactive-render.global.js"),
  });
  await page.evaluate(() => {
    document.body.innerHTML = '<canvas width="64" height="64"></canvas>';
    window["r"] = window["InteractiveRender"].createRenderer({
      canvas: document.querySelector("canvas"),
    });
    window["solid"] = async (color) => {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 64, 64);
      return new Promise<Blob>((r) => c.toBlob((b) => r(b!)));
    };
    window["m"] = (behavior) => ({
      version: "1.0",
      name: "seq",
      canvas: { width: 64, height: 64 },
      layers: [
        {
          id: "sequence",
          source: {
            type: "sequence",
            frames: ["assets/a.png", "assets/b.png", "assets/c.png"],
          },
          behaviors: [behavior],
        },
      ],
    });
    window["pixel"] = () => {
      const gl = document.querySelector("canvas")!.getContext("webgl2")!;
      const p = new Uint8Array(4);
      gl.readPixels(32, 32, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p);
      return [...p];
    };
  });
}
test("angle flip endpoints, crossfade and stripe operate on one source", async ({
  page,
}) => {
  await boot(page);
  const out = await page.evaluate(async () => {
    const r = window["r"];
    const a = {
      "assets/a.png": await window["solid"]("red"),
      "assets/b.png": await window["solid"]("blue"),
      "assets/c.png": await window["solid"]("lime"),
    };
    const result = {};
    for (const type of ["flip", "crossfade", "stripe"]) {
      await r.loadScene(
        window["m"]({
          type: "lenticular",
          axis: "yaw",
          angleRange: [-30, 30],
          transition: { type, widthDegrees: 6, lensDensity: 8 },
        }),
        async (p) => a[p],
      );
      r.setInput({ yaw: -30 });
      r.render();
      const first = window["pixel"]();
      r.setInput({ yaw: 30 });
      r.render();
      const last = window["pixel"]();
      r.setInput({ yaw: -15 });
      r.render();
      const middle = window["pixel"]();
      const gl = document.querySelector("canvas")!.getContext("webgl2")!,
        row = new Uint8Array(64 * 4);
      gl.readPixels(0, 32, 64, 1, gl.RGBA, gl.UNSIGNED_BYTE, row);
      result[type] = {
        first,
        last,
        middle,
        reds: [...Array(64)].filter((_, i) => row[i * 4] > 240).length,
        blues: [...Array(64)].filter((_, i) => row[i * 4 + 2] > 240).length,
      };
    }
    r.dispose();
    return result;
  });
  for (const mode of Object.values(out) as any[]) {
    expect(mode.first).toEqual([255, 0, 0, 255]);
    expect(mode.last).toEqual([0, 255, 0, 255]);
  }
  expect(out.crossfade.middle[0]).toBeGreaterThan(180);
  expect(out.crossfade.middle[2]).toBeGreaterThan(180);
  expect(out.stripe.reds).toBeGreaterThan(20);
  expect(out.stripe.blues).toBeGreaterThan(20);
});
test("time frame, synchronized material mask and memory budget errors", async ({
  page,
}) => {
  await boot(page);
  const result = await page.evaluate(async () => {
    const r = window["r"];
    const a = {
      "assets/a.png": await window["solid"]("#808080"),
      "assets/b.png": await window["solid"]("#808080"),
      "assets/c.png": await window["solid"]("#808080"),
      "assets/white.png": await window["solid"]("white"),
      "assets/black.png": await window["solid"]("black"),
    };
    const m = window["m"]({ type: "animation", fps: 1, loop: false });
    m.layers[0].material = {
      emissionFrames: [
        "assets/white.png",
        "assets/black.png",
        "assets/black.png",
      ],
    };
    m.layers[0].effects = [{ type: "contourGlow", intensity: 1 }];
    await r.loadScene(m, async (p) => a[p]);
    r.setInput({ time: 0 });
    r.render();
    const lit = window["pixel"]();
    r.setInput({ time: 1 });
    r.render();
    const dark = window["pixel"]();
    r.dispose();
    const bounded = window["InteractiveRender"].createRenderer({
      canvas: document.createElement("canvas"),
      maxTextureBytes: 1000,
    });
    let rejected = false;
    try {
      await bounded.loadScene(
        window["m"]({ type: "animation", fps: 2 }),
        async (p) => a[p],
      );
    } catch (e) {
      rejected = String(e).includes("budget");
    }
    bounded.dispose();
    return { lit, dark, rejected };
  });
  expect(result.dark[0]).toBeCloseTo(128, -1);
  expect(result.lit[0] + result.lit[1] + result.lit[2]).toBeGreaterThan(
    result.dark[0] + result.dark[1] + result.dark[2],
  );
  expect(result.rejected).toBe(true);
});
test("Gate 4 shared sixteen frames render under angle and time drivers", async ({
  page,
}) => {
  await boot(page);
  const result = await page.evaluate(async () => {
    const angle = await (
        await fetch("/examples/scenes/motion-lenticular.json")
      ).json(),
      time = await (await fetch("/examples/scenes/animated-card.json")).json();
    const same =
      JSON.stringify(angle.layers[0].source) ===
      JSON.stringify(time.layers[0].source);
    const r = window["r"];
    r.resize(320, 480);
    const c = document.querySelector("canvas")!;
    const values = [];
    for (const [m, first, last] of [
      [angle, { yaw: -30, time: 0 }, { yaw: 30, time: 0 }],
      [time, { yaw: 0, time: 0 }, { yaw: 0, time: 0.5 }],
    ]) {
      await r.loadScene(m, async (p) => (await fetch("/examples/" + p)).blob());
      r.setInput(first);
      r.render();
      const a = c.toDataURL();
      r.setInput(last);
      r.render();
      values.push(a !== c.toDataURL());
    }
    r.dispose();
    return {
      same,
      count: angle.layers[0].source.frames.length,
      changed: values,
    };
  });
  expect(result).toEqual({ same: true, count: 16, changed: [true, true] });
});
