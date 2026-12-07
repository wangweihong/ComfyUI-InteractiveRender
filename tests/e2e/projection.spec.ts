import { test, expect } from "@playwright/test";
import { resolve } from "node:path";

test("FIX-02 real foreground supports positive-depth breakout while ordinary planes remain clipped", async ({
  page,
}) => {
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({
    path: resolve("sdk/dist/interactive-render.global.js"),
  });
  const result = await page.evaluate(async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 768;
    const renderer = window["InteractiveRender"].createRenderer({ canvas });
    const root = "/tests/visual/fixtures/qwen-anime-card/";
    const background = {
      id: "plate",
      source: { type: "image", path: "assets/background.png" },
      overflow: "clamp",
    };
    const manifest = {
      version: "1.0",
      name: "generic breakout",
      canvas: { width: 832, height: 1232 },
      camera: { type: "perspective" },
      clipMask: "assets/cardMask.png",
      layers: [background],
    };
    const gl = canvas.getContext("webgl2")!;
    async function render(layers) {
      await renderer.loadScene({ ...manifest, layers }, async (path) =>
        (await fetch(root + path)).blob(),
      );
      renderer.setInput({ yaw: 25, pitch: 15, time: 0 });
      renderer.render();
      const pixels = new Uint8Array(canvas.width * canvas.height * 4);
      gl.readPixels(
        0,
        0,
        canvas.width,
        canvas.height,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        pixels,
      );
      return pixels;
    }
    const aperture = await render([background]);
    const character = {
      id: "free-foreground",
      source: { type: "image", path: "assets/subject.png" },
      transform: { z: 160 },
    };
    const clipped = await render([background, character]);
    const breakout = await render([
      background,
      { ...character, clipToCard: false },
    ]);
    const recessed = await render([
      background,
      { ...character, transform: { z: -160 } },
    ]);
    let clippedErrors = 0,
      recessedErrors = 0,
      outsidePixels = 0;
    for (let i = 3; i < aperture.length; i += 4) {
      if (aperture[i] !== clipped[i]) clippedErrors++;
      if (aperture[i] !== recessed[i]) recessedErrors++;
      if (aperture[i] === 0 && breakout[i] > 0) outsidePixels++;
    }
    renderer.dispose();
    return {
      clippedErrors,
      recessedErrors,
      outsidePixels,
      error: gl.getError(),
    };
  });
  expect(result.error).toBe(0);
  expect(result.clippedErrors).toBe(0);
  expect(result.recessedErrors).toBe(0);
  expect(result.outsidePixels).toBeGreaterThan(100);
});

test("FIX-02 camera host applies projection once and flips the SDK back face", async ({
  page,
}) => {
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({ path: resolve("web/lib/host.global.js") });
  await page.evaluate(async () => {
    document.body.innerHTML =
      '<div id="host" style="width:320px;height:480px"></div>';
    async function solid(color) {
      const c = document.createElement("canvas");
      c.width = 64;
      c.height = 96;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 64, 96);
      return new Promise<Blob>((done) => c.toBlob((b) => done(b!)));
    }
    const assets = {
      "assets/front.png": await solid("red"),
      "assets/back.png": await solid("blue"),
    };
    window["mounted"] = await window["InteractiveRenderHost"].mountScene(
      document.querySelector("#host"),
      {
        version: "1.0",
        name: "projected host",
        canvas: { width: 64, height: 96 },
        camera: { type: "perspective" },
        presentation: { type: "card", back: "assets/back.png" },
        layers: [
          {
            id: "front-plane",
            source: { type: "image", path: "assets/front.png" },
          },
        ],
      },
      async (path) => assets[path],
    );
    window["centerPixel"] = () => {
      const c = window["mounted"].canvas,
        gl = c.getContext("webgl2"),
        p = new Uint8Array(4);
      gl.readPixels(
        Math.floor(c.width / 2),
        Math.floor(c.height / 2),
        1,
        1,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        p,
      );
      return [...p];
    };
  });
  expect(await page.evaluate(() => window["centerPixel"]())).toEqual([
    255, 0, 0, 255,
  ]);
  await page.locator("canvas").focus();
  await page.locator("canvas").press("Enter");
  await expect
    .poll(() => page.evaluate(() => window["centerPixel"]()))
    .toEqual([0, 0, 255, 255]);
  expect(await page.locator("#host img").count()).toBe(0);
  expect(
    await page
      .locator("canvas")
      .evaluate((c) => c.parentElement!.parentElement!.style.transform),
  ).toBe("");
  await page.evaluate(() => window["mounted"].dispose());
});
