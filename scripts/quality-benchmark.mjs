// Rendering benchmark, same browser/inputs/resolution; not a physical-GPU claim.
import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
const hardware = process.argv.includes("--hardware");
const browser = await chromium.launch({
  args: hardware
    ? [
        "--no-sandbox",
        "--enable-gpu",
        "--use-angle=gl",
        "--disable-software-rasterizer",
      ]
    : [
        "--no-sandbox",
        "--use-angle=swiftshader",
        "--enable-unsafe-swiftshader",
      ],
});
const results = [];
for (const engine of ["before", "actual"]) {
  const page = await browser.newPage();
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({
    path:
      engine === "before"
        ? "tests/visual/baseline/interactive-render/before.js"
        : "sdk/dist/interactive-render.global.js",
  });
  results.push(
    await page.evaluate(async (engine) => {
      const canvas = document.createElement("canvas"),
        r = window.InteractiveRender.createRenderer({ canvas });
      r.resize(320, 480);
      const m = await (
        await fetch("/examples/scenes/parallax-scene.json")
      ).json();
      await r.loadScene(m, async (p) => (await fetch("/examples/" + p)).blob());
      const gl = canvas.getContext("webgl2"),
        times = [],
        pixel = new Uint8Array(4);
      for (let i = 0; i < 110; i++) {
        r.setInput({ yaw: -20 + i * 0.4, pitch: 10 });
        const start = performance.now();
        r.render();
        gl.finish();
        gl.readPixels(
          Math.floor(canvas.width / 2),
          Math.floor(canvas.height / 2),
          1,
          1,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          pixel,
        );
        if (pixel[3] === 0) throw Error("Blank benchmark frame");
        if (i >= 10) times.push(performance.now() - start);
      }
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      const result = {
        scenario: "five-layer-legacy",
        engine,
        width: canvas.width,
        height: canvas.height,
        frames: 100,
        warmup: 10,
        medianMs: (times.sort((a, b) => a - b)[49] + times[50]) / 2,
        p95Ms: times[94],
        gpu: ext
          ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)
          : gl.getParameter(gl.RENDERER),
        ua: navigator.userAgent,
        error: gl.getError(),
      };
      r.dispose();
      return result;
    }, engine),
  );
  await page.close();
}
for (const engine of ["local", "before", "actual"]) {
  const page = await browser.newPage();
  await page.goto(
    `http://127.0.0.1:8799/tests/visual/harness.html?fixture=qwen-anime-card&engine=${engine}`,
  );
  await page.waitForFunction(() => window.ready);
  results.push(
    await page.evaluate((engine) => {
      const c = document.querySelector("canvas"),
        gl = c.getContext(engine === "local" ? "webgl" : "webgl2"),
        times = [],
        pixel = new Uint8Array(4);
      for (let i = 0; i < 18; i++) {
        const t = performance.now();
        window.draw(-20 + i * 2, 10);
        gl.finish();
        gl.readPixels(
          Math.floor(c.width / 2),
          Math.floor(c.height / 2),
          1,
          1,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          pixel,
        );
        if (pixel[3] === 0) throw Error("Blank benchmark frame");
        if (i >= 3) times.push(performance.now() - t);
      }
      times.sort((a, b) => a - b);
      return {
        scenario: "real-holographic-card",
        engine,
        width: c.width,
        height: c.height,
        frames: 15,
        warmup: 3,
        medianMs: times[7],
        p95Ms: times[14],
        error: gl.getError(),
      };
    }, engine),
  );
  await page.close();
}
if (hardware) {
  if (
    !results[0].gpu.includes("NVIDIA") ||
    /SwiftShader|llvmpipe|software/i.test(results[0].gpu)
  )
    throw Error("Physical GPU not selected");
  const page = await browser.newPage();
  await page.goto(
    "file://" + process.cwd() + "/.local/acceptance/07_animated_card_real.html",
  );
  await page.waitForFunction(() => window.irMounted);
  results.push(
    await page.evaluate(() => {
      const { renderer: r, canvas: c } = window.irMounted;
      r.resize(1024, 1536);
      const gl = c.getContext("webgl2"),
        times = [],
        pixel = new Uint8Array(4);
      for (let i = 0; i < 110; i++) {
        r.setInput({ yaw: -20 + i * 0.4, pitch: 10, time: i / 12 });
        const start = performance.now();
        r.render();
        gl.finish();
        gl.readPixels(
          Math.floor(c.width / 2),
          Math.floor(c.height / 2),
          1,
          1,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          pixel,
        );
        if (pixel[3] === 0) throw Error("Blank benchmark frame");
        if (i >= 10) times.push(performance.now() - start);
      }
      times.sort((a, b) => a - b);
      return {
        scenario: "native16-frame-animation",
        engine: "actual",
        width: c.width,
        height: c.height,
        frames: 100,
        warmup: 10,
        medianMs: (times[49] + times[50]) / 2,
        p95Ms: times[94],
        error: gl.getError(),
      };
    }),
  );
  await page.close();
}
await browser.close();
mkdirSync(".local/quality/fix10", { recursive: true });
const report = {
  method:
    "render + gl.finish + synchronous one-pixel readback; independent sequential contexts; same dimensions and view trajectory. " +
    (hardware
      ? "NVIDIA physical GPU; render timing, not end-to-end FPS."
      : "SwiftShader only, no hardware-FPS claim."),
  results,
};
writeFileSync(
  hardware
    ? ".local/quality/fix10/hardware-performance.json"
    : ".local/quality/fix10/performance.json",
  JSON.stringify(report, null, 2),
);
console.log(report);
