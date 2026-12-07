import { test, expect } from "@playwright/test";
import { resolve } from "node:path";
test("Gate 0 original demo draws and responds", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://127.0.0.1:8799/.local/phase0/");
  await expect(page.locator(".status")).toBeHidden();
  const initial = await page
    .locator("canvas")
    .evaluate((c: HTMLCanvasElement) => c.toDataURL());
  await page.locator("#depth").fill("2");
  await page.mouse.move(700, 200);
  await page.waitForTimeout(600);
  const next = await page
    .locator("canvas")
    .evaluate((c: HTMLCanvasElement) => c.toDataURL());
  expect(next).not.toEqual(initial);
  expect(errors).toEqual([]);
});
test("Gate 0 standalone file uses shared renderer offline", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (r) => {
    if (/^https?:/.test(r.url())) requests.push(r.url());
  });
  await page.goto("file://" + resolve(".local/phase0/standalone.html"));
  await page.waitForFunction(() => window["ready"]);
  expect(requests).toEqual([]);
  const p = await page.locator("canvas").evaluate((c: HTMLCanvasElement) => {
    const gl = c.getContext("webgl2")!;
    const p = new Uint8Array(4);
    gl.readPixels(128, 190, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p);
    return [...p];
  });
  expect(p[3]).toBe(255);
  // The ordinary-image intermediate must preserve dark sRGB texels exactly.
  expect(p.slice(0, 3)).toEqual([15, 30, 60]);
});
// The initial no-input probe was replaced by production IR_SCENE integration.
// Historical execution evidence is recorded in docs/progress.md; current host coverage: integration.spec.ts.
