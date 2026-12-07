import { test, expect } from "@playwright/test";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { unzipSync } from "fflate";
for (const dpr of [1, 2])
  test(`FIX-08 actual ComfyUI, offline HTML and standalone ZIP match at DPR ${dpr}`, async ({
    browser,
  }) => {
    test.setTimeout(120000);
    const context = await browser.newContext({ deviceScaleFactor: dpr });
    const ui = await context.newPage();
    if (process.env.IR_CLEAN_EXTENSIONS === "1")
      await ui.route("**/extensions", async (route) => {
        const response = await route.fetch();
        await route.fulfill({
          response,
          json: (await response.json()).filter(
            (p) =>
              p.startsWith("/extensions/core/") ||
              p === "/extensions/ComfyUI-InteractiveRender/preview.js",
          ),
        });
      });
    await ui.goto("http://127.0.0.1:8188");
    await ui.locator("#comfy-file-input").waitFor({ state: "attached" });
    await ui.waitForFunction(() => window["comfyAPI"]?.app.app.vueAppReady);
    await ui.waitForTimeout(10000);
    const records = [];
    for (const name of ["03_holo_card", "07_animated_card"]) {
      const history = JSON.parse(
        readFileSync(resolve(`.local/acceptance/${name}.history.json`), "utf8"),
      );
      const message: any = Object.values(history.outputs).find(
        (o: any) => o.ir_scene,
      );
      const html = readFileSync(
        resolve(`.local/acceptance/${name}.html`),
        "utf8",
      );
      const data = JSON.parse(
        html.match(/id="ir-data">([\s\S]*?)<\/script>/)![1],
      );
      const zipped = readFileSync(
        resolve(`.local/acceptance/${name}.scene.zip`),
      );
      const files = unzipSync(zipped);
      expect(data.manifest).toEqual(message.ir_scene[0]);
      expect(
        JSON.parse(new TextDecoder().decode(files["manifest.json"])),
      ).toEqual(message.ir_scene[0]);
      for (const [path, encoded] of Object.entries(data.assets)) {
        const hash = (b: Uint8Array) =>
          createHash("sha256").update(b).digest("hex");
        expect(hash(Buffer.from(encoded as string, "base64"))).toBe(
          hash(files[path]),
        );
        const response = await ui.request.get(
          "http://127.0.0.1:8188" + message.ir_assets[0][path],
        );
        expect(response.ok()).toBe(true);
        expect(hash(await response.body())).toBe(hash(files[path]));
      }
      const workflow = JSON.parse(
        readFileSync(resolve(`examples/workflows/${name}.json`), "utf8"),
      );
      const graphName = `${name} parity ${dpr} ${Date.now()}`;
      workflow.nodes.find((n) => n.type === "IRCreateScene").widgets_values[0] =
        graphName;
      await ui
        .locator("#comfy-file-input")
        .setInputFiles({
          name: graphName + ".json",
          mimeType: "application/json",
          buffer: Buffer.from(JSON.stringify(workflow)),
        });
      await ui.waitForFunction(
        (graphName) =>
          window["comfyAPI"].app.app.graph._nodes.some(
            (n) =>
              n.type === "IRCreateScene" &&
              n.widgets?.find((w) => w.name === "name")?.value === graphName,
          ),
        graphName,
      );
      await ui.evaluate(() => {
        const app = window["comfyAPI"].app.app;
        app.canvas.centerOnNode(
          app.graph._nodes.find((n) => n.type === "IRPreviewScene"),
        );
      });
      await ui.waitForFunction(
        () =>
          window["comfyAPI"].app.app.graph._nodes.find(
            (n) => n.type === "IRPreviewScene",
          )?.irRoot?.isConnected,
      );
      await ui.evaluate(async (message) => {
        const n = window["comfyAPI"].app.app.graph._nodes.find(
          (n) => n.type === "IRPreviewScene",
        );
        await n.onExecuted(message);
        window["irMounted"] = n.irMounted;
      }, message);
      await expect
        .poll(() =>
          ui.evaluate(() => {
            const n = window["comfyAPI"].app.app.graph._nodes.find(
              (n) => n.type === "IRPreviewScene",
            );
            return n.irMounted ? "ready" : n.irRoot.textContent;
          }),
        )
        .toBe("ready");
      await ui.evaluate(
        () =>
          (window["irMounted"] = window["comfyAPI"].app.app.graph._nodes.find(
            (n) => n.type === "IRPreviewScene",
          ).irMounted),
      );
      await expect(ui.locator("canvas[data-ready=true]")).toBeAttached();
      const offline = await browser.newContext({
        deviceScaleFactor: dpr,
        offline: true,
      });
      const exported = await offline.newPage(),
        viewer = await offline.newPage();
      const requests: string[] = [];
      for (const p of [exported, viewer])
        p.on("request", (r) => {
          if (/^https?:/.test(r.url())) requests.push(r.url());
        });
      await exported.goto(
        "file://" + resolve(`.local/acceptance/${name}.html`),
      );
      await expect(exported.locator("canvas[data-ready=true]")).toBeAttached();
      await viewer.goto("file://" + resolve("web/viewer/index.html"));
      await viewer.evaluate(async (encoded) => {
        const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
        window["irMounted"] = await window[
          "InteractiveRenderViewer"
        ].openPackage(
          document.querySelector("#scene"),
          new File([bytes], "scene.zip"),
        );
      }, zipped.toString("base64"));
      const settings =
        name === "03_holo_card"
          ? [
              [0, 0, 0],
              [-15, 0, 0],
              [15, 0, 0],
              [0, -15, 0],
              [0, 15, 0],
              [25, 15, 0],
              [180, 0, 0],
            ]
          : [
              [0, 0, 0],
              [0, 0, 0.25],
              [0, 0, 0.5],
              [15, 10, 1.25],
            ];
      for (const [yaw, pitch, time] of settings) {
        const outputs = [];
        for (const p of [ui, exported, viewer])
          outputs.push(
            await p.evaluate(
              ({ yaw, pitch, time }) => {
                const { renderer: r, canvas: c } = window["irMounted"];
                r.resize(320, 480);
                r.setInput({ yaw, pitch, time });
                r.render();
                return {
                  image: c.toDataURL(),
                  build: c.dataset.irBuild,
                  width: c.width,
                  height: c.height,
                };
              },
              { yaw, pitch, time },
            ),
          );
        expect(outputs[1]).toEqual(outputs[0]);
        expect(outputs[2]).toEqual(outputs[0]);
        expect(outputs[0].width).toBe(320 * dpr);
        expect(outputs[0].height).toBe(480 * dpr);
        expect(outputs[0].build).toMatch(/^[a-f0-9]{64}$/);
        records.push({
          name,
          yaw,
          pitch,
          time,
          dpr,
          build: outputs[0].build,
          sha256: createHash("sha256").update(outputs[0].image).digest("hex"),
        });
      }
      expect(requests).toEqual([]);
      await offline.close();
    }
    mkdirSync(".local/quality/fix08", { recursive: true });
    writeFileSync(
      `.local/quality/fix08/parity-dpr${dpr}.json`,
      JSON.stringify(records, null, 2),
    );
    await context.close();
  });
