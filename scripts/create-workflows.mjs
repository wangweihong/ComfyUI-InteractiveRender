import { execFileSync } from "node:child_process";
import { chromium } from "@playwright/test";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const browser = await chromium.launch({
  executablePath: process.env.IR_CHROMIUM_PATH,
  headless: true,
  args: [
    "--no-sandbox",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
  ],
});
const page = await browser.newPage();
await page.goto("http://127.0.0.1:8188");
await page.waitForFunction(() => window.app?.graph);
for (const name of process.argv.slice(2)) {
  const api = JSON.parse(
    readFileSync(`examples/workflows/${name}.api.json`, "utf8"),
  );
  const workflow = await page.evaluate(
    ({ api }) => {
      const app = window.app;
      app.graph.clear();
      const map = {};
      for (const [id, desc] of Object.entries(api)) {
        const node = window.LiteGraph.createNode(desc.class_type);
        if (!node) throw Error("Node unavailable: " + desc.class_type);
        node.id = Number(id);
        node.title = desc._meta.title;
        app.graph.add(node);
        map[id] = node;
        for (const [key, value] of Object.entries(desc.inputs)) {
          if (!Array.isArray(value)) {
            const widget = node.widgets?.find((w) => w.name === key);
            if (!widget) throw Error("Widget missing: " + key);
            widget.value = value;
          }
        }
        const n = Number(id);
        node.pos =
          desc._meta.ir_pos ??
          (n < 100
            ? [((n - 1) % 10) * 340, Math.floor((n - 1) / 10) * 450]
            : [
                1600 + (n === 100 ? 0 : 400),
                n === 100 ? 350 : (n - 101) * 460,
              ]);
      }
      for (const [id, desc] of Object.entries(api))
        for (const [key, value] of Object.entries(desc.inputs)) {
          if (Array.isArray(value)) {
            const slot = map[id].inputs.findIndex((p) => p.name === key);
            if (slot < 0) throw Error("Input missing: " + key);
            map[value[0]].connect(value[1], map[id], slot);
          }
        }
      const note = window.LiteGraph.createNode("Note");
      note.title = "Note - 工作流来源与使用说明";
      note.widgets[0].value =
        "技术来源：https://github.com/LerSent001/holo-card\n参考 commit：9d2b79997c2cb97453777ea6225b369e747cb1ce\nhttps://docs.comfy.org/custom-nodes/backend/images_and_masks\nhttps://docs.comfy.org/custom-nodes/backend/more_on_inputs\nhttps://docs.comfy.org/custom-nodes/js/javascript_overview\nhttps://github.com/Comfy-Org/ComfyUI_frontend/blob/main/src/scripts/domWidget.ts\n场景 SDK 独立于 ComfyUI。测试素材由本项目绘制，无需模型。\n输入在最左侧；导出到 output/interactive-render/exports。";
      note.pos = [0, -240];
      note.size = [600, 220];
      app.graph.add(note);
      app.canvas.ds.scale = 0.4;
      app.canvas.ds.offset = [100, 260];
      return app.graph.serialize();
    },
    { api },
  );
  const body = JSON.stringify(workflow, null, 2);
  writeFileSync(`examples/workflows/${name}.json`, body);
  const container =
    process.env.IR_CONTAINER || "comfyui-test-cu130-megapak-pt211";
  const dest = "/root/ComfyUI/user/default/workflows/002 i2i/交互式引擎";
  execFileSync("docker", ["exec", container, "mkdir", "-p", dest]);
  execFileSync("docker", [
    "cp",
    `examples/workflows/${name}.json`,
    `${container}:${dest}/${name}.json`,
  ]);
  console.log("Saved " + name);
}
await browser.close();
