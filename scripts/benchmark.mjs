import { chromium } from "@playwright/test";
import { writeFileSync } from "node:fs";
const b = await chromium.launch({
  args: [
    "--no-sandbox",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
  ],
});
const p = await b.newPage();
await p.goto("http://127.0.0.1:8799");
await p.addScriptTag({ path: "sdk/dist/interactive-render.global.js" });
const stats = await p.evaluate(async () => {
  const canvas = document.createElement("canvas"),
    r = InteractiveRender.createRenderer({ canvas });
  r.resize(320, 480);
  const m = await (await fetch("/examples/scenes/parallax-scene.json")).json();
  await r.loadScene(m, async (path) =>
    (await fetch("/examples/" + path)).blob(),
  );
  const gl = canvas.getContext("webgl2");
  const ext = gl.getExtension("WEBGL_debug_renderer_info");
  const times = [];
  for (let i = 0; i < 110; i++) {
    r.setInput({ yaw: i * 0.3 });
    const t = performance.now();
    r.render();
    gl.readPixels(160, 240, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    if (i >= 10) times.push(performance.now() - t);
  }
  times.sort((a, b) => a - b);
  const out = {
    userAgent: navigator.userAgent,
    gpu: ext
      ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)
      : gl.getParameter(gl.RENDERER),
    width: 320,
    height: 480,
    layers: 5,
    frames: 100,
    medianMs: times[50],
    p95Ms: times[95],
    method:
      "render + synchronous pixel readback; 10 warmup frames; software ANGLE SwiftShader, not hardware performance",
  };
  r.dispose();
  return out;
});
writeFileSync(
  ".local/acceptance/performance.json",
  JSON.stringify(stats, null, 2),
);
console.log(stats);
await b.close();
