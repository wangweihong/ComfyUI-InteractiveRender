import { test, expect } from "@playwright/test";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

test("Gate 2 real ComfyUI file import, serialization and interactive preview", async ({
  page,
}) => {
  if (process.env.IR_CLEAN_EXTENSIONS === "1")
    await page.route("**/extensions", async (route) => {
      const response = await route.fetch();
      const extensions = await response.json();
      await route.fulfill({
        response,
        json: extensions.filter(
          (p: string) =>
            p.startsWith("/extensions/core/") ||
            p === "/extensions/ComfyUI-InteractiveRender/preview.js",
        ),
      });
    });
  let promptId: string | undefined;
  page.on("response", async (response) => {
    if (response.url().endsWith("/prompt") && response.ok())
      promptId = (await response.json()).prompt_id;
  });
  const workflowName = process.env.IR_WORKFLOW_NAME || "02_parallax_scene";
  const path = resolve("examples/workflows/" + workflowName + ".json");
  const graph = JSON.parse(readFileSync(path, "utf8"));
  await page.goto("http://127.0.0.1:8188");
  await page.locator("#comfy-file-input").waitFor({ state: "attached" });
  await page.waitForFunction(
    () =>
      window["comfyAPI"]?.app.app.vueAppReady &&
      !!window["comfyAPI"]?.app.app.graph,
  );
  await page.waitForTimeout(10000);
  await page.locator("#comfy-file-input").setInputFiles(path);
  await page.waitForFunction(
    (name) =>
      window["comfyAPI"]?.app.app.graph?._nodes.some(
        (n) =>
          n.type === "IRCreateScene" &&
          n.widgets?.find((w) => w.name === "name")?.value === name,
      ),
    graph.nodes.find((n) => n.type === "IRCreateScene").widgets_values[0],
  );
  const serialized = await page.evaluate(() =>
    window["comfyAPI"].app.app.graph.serialize(),
  );
  expect(serialized.nodes.length).toBe(graph.nodes.length);
  expect(serialized.links.length).toBe(graph.links.length);
  serialized.nodes.find((n) => n.type === "IRCreateScene").widgets_values[0] +=
    " roundtrip";
  await page.locator("#comfy-file-input").setInputFiles({
    name: `${workflowName}-${test.info().project.name}-${Date.now()}-roundtrip.json`,
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(serialized)),
  });
  await page.waitForFunction(
    (name) =>
      window["comfyAPI"]?.app.app.graph?._nodes.some(
        (n) =>
          n.type === "IRCreateScene" &&
          n.widgets?.find((w) => w.name === "name")?.value === name,
      ),
    serialized.nodes.find((n) => n.type === "IRCreateScene").widgets_values[0],
  );
  await page.evaluate(async () => {
    const app = window["comfyAPI"].app.app;
    app.canvas.centerOnNode(
      app.graph._nodes.find((n) => n.type === "IRPreviewScene"),
    );
    await app.queuePrompt(0, 1);
  });
  await expect(page.locator("canvas[data-ready=true]")).toBeVisible({
    timeout: 45000,
  });
  expect(promptId).toBeTruthy();
  const response = await page.request.get(
    "http://127.0.0.1:8188/history/" + promptId,
  );
  const record = (await response.json())[promptId!];
  expect(record.status.status_str).toBe("success");
  const expectedPath = resolve(
    `.local/acceptance/${workflowName}.history.json`,
  );
  if (existsSync(expectedPath)) {
    const expectedRecord = JSON.parse(readFileSync(expectedPath, "utf8"));
    const manifest = (value: any) =>
      Object.values(value.outputs).find((o: any) => o.ir_scene)["ir_scene"][0];
    const actual = manifest(record),
      expected = manifest(expectedRecord);
    expect({ ...actual, name: expected.name }).toEqual(expected);
  }
  writeFileSync(
    resolve(`.local/acceptance/ui-${workflowName}.history.json`),
    JSON.stringify(record, null, 2),
  );
  const initial = await page
    .locator("canvas[data-ready=true]")
    .evaluate((c: HTMLCanvasElement) => c.toDataURL());
  const bounds = await page.locator("canvas[data-ready=true]").boundingBox();
  await page.mouse.move(bounds!.x + 20, bounds!.y + 40);
  await expect
    .poll(() =>
      page
        .locator("canvas[data-ready=true]")
        .evaluate((c: HTMLCanvasElement) => c.toDataURL()),
    )
    .not.toEqual(initial);
});
test("Gate 2 actual exported file runs offline with no HTTP requests", async ({
  page,
  context,
}) => {
  const requests: string[] = [];
  page.on("request", (r) => {
    if (/^https?:/.test(r.url())) requests.push(r.url());
  });
  await context.setOffline(true);
  await page.goto(
    "file://" + resolve(".local/acceptance/02_parallax_scene.html"),
  );
  await expect(page.locator("canvas[data-ready=true]")).toBeVisible();
  expect(requests).toEqual([]);
  expect(await page.locator("#status").textContent()).not.toContain("Error");
});
test("Gate 2 scene ZIP opens in independent viewer", async ({ page }) => {
  await page.goto("http://127.0.0.1:8799/web/viewer/");
  await page
    .locator("input[type=file]")
    .setInputFiles(resolve(".local/acceptance/02_parallax_scene.scene.zip"));
  await expect(page.locator("canvas[data-ready=true]")).toBeVisible();
  await expect(page.locator("[role=status]")).toContainText("已加载");
});
test("portable ZIP viewer itself opens from file offline", async ({
  page,
  context,
}) => {
  const requests: string[] = [];
  page.on("request", (r) => {
    if (/^https?:/.test(r.url())) requests.push(r.url());
  });
  await context.setOffline(true);
  await page.goto("file://" + resolve("web/viewer/index.html"));
  await page
    .locator("input[type=file]")
    .setInputFiles(resolve(".local/acceptance/02_parallax_scene.scene.zip"));
  await expect(page.locator("canvas[data-ready=true]")).toBeVisible();
  expect(requests).toEqual([]);
});
