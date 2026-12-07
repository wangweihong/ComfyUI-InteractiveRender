import { test, expect } from "@playwright/test";
import { resolve } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

test("FIX-01 all 256 sRGB levels survive an unscaled opaque pass", async ({
  page,
}) => {
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({
    path: resolve("sdk/dist/interactive-render.global.js"),
  });
  const result = await page.evaluate(async () => {
    const source = document.createElement("canvas");
    source.width = 256;
    source.height = 1;
    const context = source.getContext("2d")!;
    const image = context.createImageData(256, 1);
    for (let x = 0; x < 256; x++)
      image.data.set([x, 255 - x, (x * 37) % 256, 255], x * 4);
    context.putImageData(image, 0, 0);
    const blob = await new Promise<Blob>((done) =>
      source.toBlob((value) => done(value!)),
    );
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 1;
    const renderer = window["InteractiveRender"].createRenderer({ canvas });
    await renderer.loadScene(
      {
        version: "1.0",
        name: "sRGB levels",
        canvas: { width: 256, height: 1 },
        layers: [
          {
            id: "gradient",
            source: { type: "image", path: "assets/gradient.png" },
          },
        ],
      },
      async () => blob,
    );
    renderer.render();
    const gl = canvas.getContext("webgl2")!,
      pixels = new Uint8Array(256 * 4);
    gl.readPixels(0, 0, 256, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    const mismatches = [...pixels].filter(
      (value, index) => value !== image.data[index],
    ).length;
    renderer.dispose();
    return { mismatches, error: gl.getError() };
  });
  expect(result).toEqual({ mismatches: 0, error: 0 });
});

test("FIX-01 real card texture retains every unscaled opaque pixel", async ({
  page,
}, testInfo) => {
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({
    path: resolve("tests/visual/baseline/interactive-render/before.js"),
  });
  await page.evaluate(
    () =>
      (window["BeforeRenderer"] = window["InteractiveRender"].createRenderer),
  );
  await page.addScriptTag({
    path: resolve("sdk/dist/interactive-render.global.js"),
  });
  const result = await page.evaluate(async () => {
    const blob = await (
      await fetch(
        "/tests/visual/fixtures/qwen-photo-bird-run3/assets/background.png",
      )
    ).blob();
    const image = new Image(),
      url = URL.createObjectURL(blob);
    image.src = url;
    await image.decode();
    const reference = document.createElement("canvas");
    reference.width = image.width;
    reference.height = image.height;
    const context = reference.getContext("2d")!;
    context.drawImage(image, 0, 0);
    const expected = context.getImageData(0, 0, image.width, image.height).data;
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    document.body.replaceChildren(canvas);
    const beforeCanvas = document.createElement("canvas");
    beforeCanvas.width = image.width;
    beforeCanvas.height = image.height;
    const before = window["BeforeRenderer"]({ canvas: beforeCanvas });
    const scene = {
      version: "1.0",
      name: "no effects fidelity",
      canvas: { width: image.width, height: image.height },
      layers: [
        { id: "texture", source: { type: "image", path: "assets/photo.png" } },
      ],
    };
    await before.loadScene(scene, async () => blob);
    before.render();
    const beforePNG = beforeCanvas.toDataURL();
    before.dispose();
    const renderer = window["InteractiveRender"].createRenderer({ canvas });
    await renderer.loadScene(
      {
        version: "1.0",
        name: "photo no effects",
        canvas: { width: image.width, height: image.height },
        layers: [
          { id: "photo", source: { type: "image", path: "assets/photo.png" } },
        ],
      },
      async () => blob,
    );
    renderer.render();
    const gl = canvas.getContext("webgl2")!,
      pixels = new Uint8Array(expected.length);
    gl.readPixels(
      0,
      0,
      canvas.width,
      canvas.height,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      pixels,
    );
    let mismatches = 0,
      maxError = 0;
    for (let y = 0; y < canvas.height; y++)
      for (let x = 0; x < canvas.width * 4; x++) {
        const error = Math.abs(
          pixels[(canvas.height - 1 - y) * canvas.width * 4 + x] -
            expected[y * canvas.width * 4 + x],
        );
        if (error) mismatches++;
        maxError = Math.max(maxError, error);
      }
    const png = canvas.toDataURL();
    renderer.dispose();
    URL.revokeObjectURL(url);
    return { mismatches, maxError, png, beforePNG };
  });
  await testInfo.attach("effects-off-photo", {
    body: Buffer.from(result.png.split(",")[1], "base64"),
    contentType: "image/png",
  });
  const evidence = resolve("tests/visual/actual/fix01");
  mkdirSync(evidence, { recursive: true });
  writeFileSync(
    resolve(evidence, "before.png"),
    Buffer.from(result.beforePNG.split(",")[1], "base64"),
  );
  writeFileSync(
    resolve(evidence, "after.png"),
    Buffer.from(result.png.split(",")[1], "base64"),
  );
  expect({ mismatches: result.mismatches, maxError: result.maxError }).toEqual({
    mismatches: 0,
    maxError: 0,
  });
});

test("FIX-01 real transparent artwork composes over black and white in linear light", async ({
  page,
}) => {
  execFileSync(process.env.IR_PYTHON ?? "python3", [
    resolve("scripts/fidelity-reference.py"),
  ]);
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({
    path: resolve("sdk/dist/interactive-render.global.js"),
  });
  const result = await page.evaluate(async () => {
    const blob = await (
      await fetch("/tests/visual/fixtures/qwen-anime-card/assets/subject.png")
    ).blob();
    const image = new Image(),
      url = URL.createObjectURL(blob);
    image.src = url;
    await image.decode();
    const source = document.createElement("canvas");
    source.width = image.width;
    source.height = image.height;
    const context = source.getContext("2d")!;
    context.drawImage(image, 0, 0);
    const rgba = context.getImageData(0, 0, image.width, image.height).data;
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const renderer = window["InteractiveRender"].createRenderer({ canvas });
    const results = [];
    for (const background of [0, 1]) {
      const referenceImage = new Image();
      referenceImage.src = `/.local/fix01/reference-${background}.png`;
      await referenceImage.decode();
      context.clearRect(0, 0, source.width, source.height);
      context.drawImage(referenceImage, 0, 0);
      const expected = context.getImageData(
        0,
        0,
        source.width,
        source.height,
      ).data;
      await renderer.loadScene(
        {
          version: "1.0",
          name: "linear alpha",
          canvas: {
            width: image.width,
            height: image.height,
            background: background ? "#ffffff" : "#000000",
          },
          layers: [
            { id: "art", source: { type: "image", path: "assets/art.png" } },
          ],
        },
        async () => blob,
      );
      renderer.render();
      const gl = canvas.getContext("webgl2")!,
        pixels = new Uint8Array(rgba.length);
      gl.readPixels(
        0,
        0,
        canvas.width,
        canvas.height,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        pixels,
      );
      let edgeMaxError = 0,
        opaqueErrors = 0,
        alphaErrors = 0,
        edgePixels = 0;
      for (let y = 0; y < canvas.height; y++)
        for (let x = 0; x < canvas.width; x++) {
          const i = (y * canvas.width + x) * 4,
            o = ((canvas.height - y - 1) * canvas.width + x) * 4,
            a = rgba[i + 3] / 255;
          if (a > 0 && a < 1) edgePixels++;
          if (pixels[o + 3] !== 255) alphaErrors++;
          for (let c = 0; c < 3; c++) {
            const error = Math.abs(expected[i + c] - pixels[o + c]);
            if (a > 0 && a < 1) edgeMaxError = Math.max(edgeMaxError, error);
            else if (error) opaqueErrors++;
          }
        }
      results.push({ edgeMaxError, opaqueErrors, alphaErrors, edgePixels });
    }
    renderer.dispose();
    URL.revokeObjectURL(url);
    return results;
  });
  for (const sample of result) {
    expect(sample.edgePixels).toBeGreaterThan(100);
    expect(sample.opaqueErrors).toBe(0);
    expect(sample.alphaErrors).toBe(0);
    // One display-byte rounding unit for the fractional-alpha composition;
    // opaque no-resampling source texels above are required to match exactly.
    expect(sample.edgeMaxError).toBeLessThanOrEqual(1);
  }
});
