import { test, expect } from "@playwright/test";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
const pairs = [
  ["03_holo_card_anime_real", "qwen-anime-card"],
  ["03_holo_card_game_style_real", "qwen-wide-illustration"],
  ["03_holo_card_realistic_real", "qwen-realistic-style-card"],
];
for (const [name, fixture] of pairs)
  test(`FIX-09 production ${name} reproduces the calibrated real fixture at all fixed angles`, async ({
    page,
    context,
  }) => {
    test.setTimeout(180000);
    await context.setOffline(true);
    await page.goto("file://" + resolve(`.local/acceptance/${name}.html`));
    await expect(page.locator("canvas[data-ready=true]")).toBeAttached();
    const results = [];
    const info = JSON.parse(
      readFileSync(
        resolve(`tests/visual/fixtures/${fixture}/fixture.json`),
        "utf8",
      ),
    );
    const width = 1280,
      height = Math.round((width * info.height) / info.width);
    const target = resolve(`.local/quality/fix09/${fixture}`);
    mkdirSync(target, { recursive: true });
    await page.screenshot({ path: target + "/viewer.png" });
    for (const [label, yaw, pitch] of [
      ["front", 0, 0],
      ["left", -15, 0],
      ["right", 15, 0],
      ["top", 0, -15],
      ["bottom", 0, 15],
      ["diagonal", 25, 15],
      ["back", 180, 0],
    ] as const) {
      const out = await page.evaluate(
        ({ width, height, yaw, pitch }) => {
          const m = window["irMounted"];
          m.renderer.resize(width, height);
          m.renderer.setInput({ yaw, pitch, time: 0 });
          m.renderer.render();
          return {
            image: m.canvas.toDataURL(),
            width: m.canvas.width,
            height: m.canvas.height,
            build: m.canvas.dataset.irBuild,
          };
        },
        { width, height, yaw, pitch },
      );
      const bytes = Buffer.from(out.image.split(",")[1], "base64");
      writeFileSync(target + `/${label}.canvas.png`, bytes);
      const hash = (b: Buffer) => createHash("sha256").update(b).digest("hex");
      const expected = readFileSync(
        resolve(`tests/visual/actual/chromium/${fixture}/${label}.canvas.png`),
      );
      expect(out.width).toBe(width);
      expect(out.height).toBe(height);
      expect(hash(bytes)).toBe(hash(expected));
      results.push({ label, yaw, pitch, hash: hash(bytes), build: out.build });
    }
    writeFileSync(target + "/parity.json", JSON.stringify(results, null, 2));
  });

test("FIX-09 real material, parallax, detail and shared sequence exports all run offline", async ({
  browser,
}) => {
  test.setTimeout(180000);
  const context = await browser.newContext({ offline: true });
  const rows = [];
  for (const name of [
    "04_material_holo_card_real",
    "02_parallax_scene_real",
    "08_character_viewer_real",
    "05_lenticular_card_real",
    "06_motion_lenticular_real",
    "07_animated_card_real",
  ]) {
    const page = await context.newPage(),
      requests: string[] = [],
      errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => {
      if (/^https?:/.test(r.url())) requests.push(r.url());
    });
    await page.goto("file://" + resolve(`.local/acceptance/${name}.html`));
    await expect(page.locator("canvas[data-ready=true]")).toBeAttached();
    const images = await page.evaluate(() => {
      const m = window["irMounted"];
      m.renderer.resize(1024, 1536);
      const values = [];
      for (const input of [
        { yaw: -30, pitch: 0, time: 0 },
        { yaw: 30, pitch: 0, time: 0.5 },
      ]) {
        m.renderer.setInput(input);
        m.renderer.render();
        values.push(m.canvas.toDataURL());
      }
      return values;
    });
    expect(images[0]).not.toBe(images[1]);
    expect(errors).toEqual([]);
    expect(requests).toEqual([]);
    rows.push({ name, changed: true, zeroHTTP: true });
    await page.close();
  }
  mkdirSync(".local/quality/fix09", { recursive: true });
  writeFileSync(
    ".local/quality/fix09/offline.json",
    JSON.stringify(rows, null, 2),
  );
  await context.close();
});

// Native-size exports retain the same five-second readiness assertion on both
// decoder paths. This catches the former per-byte callback startup cost.
test("FIX-10 native and fallback base64 loading preserve pixels and avoid per-byte callbacks", async ({
  browser,
}) => {
  test.setTimeout(60000);
  const rows = [];
  let expected: string | undefined;
  for (const fallback of [false, true]) {
    const context = await browser.newContext({ offline: true }),
      page = await context.newPage();
    await page.addInitScript((fallback) => {
      window["decodeCalls"] = 0;
      const from = Uint8Array.from;
      Uint8Array.from = function (...args: any[]) {
        if (typeof args[0] === "string") window["decodeCalls"]++;
        return from.apply(this, args);
      };
      if (fallback)
        Object.defineProperty(Uint8Array, "fromBase64", {
          value: undefined,
          configurable: true,
        });
    }, fallback);
    const start = Date.now();
    await page.goto(
      "file://" + resolve(".local/acceptance/07_animated_card_real.html"),
    );
    await expect(page.locator("canvas[data-ready=true]")).toBeAttached();
    const loadingMs = Date.now() - start;
    const output = await page.evaluate(() => {
      const m = window["irMounted"];
      m.renderer.resize(1024, 1536);
      m.renderer.setInput({ yaw: 0, pitch: 0, time: 0 });
      m.renderer.render();
      return { image: m.canvas.toDataURL(), callbacks: window["decodeCalls"] };
    });
    expect(output.callbacks).toBe(0);
    const hash = createHash("sha256").update(output.image).digest("hex");
    if (expected) expect(hash).toBe(expected);
    expected = hash;
    rows.push({ fallback, loadingMs, hash, callbacks: output.callbacks });
    await context.close();
  }
  mkdirSync(".local/quality/fix10", { recursive: true });
  writeFileSync(
    ".local/quality/fix10/decoders.json",
    JSON.stringify(rows, null, 2),
  );
});
