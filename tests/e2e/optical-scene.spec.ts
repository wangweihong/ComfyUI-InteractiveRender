import { test, expect } from "@playwright/test";
import { resolve } from "node:path";
test("Gate 3 seven-layer scene optical view and masks", async ({ page }) => {
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({
    path: resolve("sdk/dist/interactive-render.global.js"),
  });
  const result = await page.evaluate(async () => {
    const m = await (await fetch("/examples/scenes/holo-card.json")).json();
    const c = document.createElement("canvas");
    document.body.replaceChildren(c);
    const r = window["InteractiveRender"].createRenderer({ canvas: c });
    r.resize(320, 480);
    await r.loadScene(m, async (p) => (await fetch("/examples/" + p)).blob());
    r.render();
    const a = c.toDataURL();
    r.setInput({ yaw: 25, pitch: 10 });
    r.render();
    const b = c.toDataURL();
    const ext = c.getContext("webgl2")!.getExtension("EXT_color_buffer_float");
    r.dispose();
    return { layers: m.layers.length, changed: a !== b, hdr: !!ext };
  });
  expect(result.layers).toBe(7);
  expect(result.changed && result.hdr).toBe(true);
});
test("Gate 3 exported optical card draws offline, tilts and flips", async ({
  page,
  context,
}) => {
  await context.setOffline(true);
  await page.goto("file://" + resolve(".local/acceptance/03_holo_card.html"));
  await expect(page.locator("canvas[data-ready=true]")).toBeVisible();
  const canvas = page.locator("canvas");
  const before = await canvas.evaluate((c: HTMLCanvasElement) => c.toDataURL());
  await page.mouse.move(500, 300);
  const after = await canvas.evaluate((c: HTMLCanvasElement) => c.toDataURL());
  expect(after).not.toEqual(before);
  const rotation = () =>
    canvas.evaluate((c) =>
      Number(
        c.parentElement!.parentElement!.style.transform.match(
          /rotateY\(([-.0-9]+)deg\)/,
        )![1],
      ),
    );
  const yaw = await rotation();
  await canvas.focus();
  await page.keyboard.press("Enter");
  expect((await rotation()) - yaw).toBeCloseTo(180, 3);
});
test("touch tap flips exported card through pointer input", async ({
  browser,
}) => {
  const context = await browser.newContext({ hasTouch: true });
  const page = await context.newPage();
  await page.goto("file://" + resolve(".local/acceptance/03_holo_card.html"));
  const canvas = page.locator("canvas[data-ready=true]");
  await canvas.waitFor();
  const box = (await canvas.boundingBox())!;
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  const rotation = await canvas.evaluate((c) =>
    Number(
      c.parentElement!.parentElement!.style.transform.match(
        /rotateY\(([-.0-9]+)deg\)/,
      )![1],
    ),
  );
  expect(rotation).toBeCloseTo(180, 2);
  await context.close();
});
