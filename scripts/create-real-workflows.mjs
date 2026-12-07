import { chromium } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
const recipes = JSON.parse(
  readFileSync("examples/real-workflows.json", "utf8"),
);
const browser = await chromium.launch({
  args: [
    "--no-sandbox",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
  ],
});
const page = await browser.newPage();
await page.goto("http://127.0.0.1:8188");
await page.waitForFunction(() => window.comfyAPI?.app.app.vueAppReady);
await page.waitForTimeout(10000);
for (const recipe of recipes) {
  const api = JSON.parse(
    readFileSync(`examples/workflows/${recipe.name}.api.json`, "utf8"),
  );
  const workflow = await page.evaluate(
    async ({ api, recipe }) => {
      const app = window.comfyAPI.app.app;
      await app.loadApiJson(api, recipe.name + ".api.json");
      for (const node of app.graph._nodes) {
        const desc = api[String(node.id)];
        if (!desc) throw Error("Unmapped node " + node.id);
        node.title = desc._meta.title;
        node.pos = desc._meta.ir_pos;
        node.size[0] = Math.max(node.size[0], 300);
      }
      const note = window.LiteGraph.createNode("Note");
      note.title = "Note - 真实素材与参考来源";
      note.widgets[0].value =
        "来源：https://github.com/LerSent001/holo-card\n本地 ComfyUI-HoloCard 为主要质量对照，原节点未修改。\n" +
        recipe.notes +
        "\n原始素材由素材库按服务器路径直接引用；不调用模型、不复制到 input。\n左侧为素材及图层/光效参数，右侧为合成与导出；输出 output/interactive-render/exports。\n真人摄影与 VLM 分支暂缓；真实手机/物理GPU未验收。";
      note.pos = [0, -500];
      note.size = [900, 400];
      app.graph.add(note);
      const group = new window.LGraphGroup("输入与参数");
      group.pos = [-30, -60];
      group.size = [1800, 4900];
      app.graph.add(group);
      const roundtrip = (await app.graphToPrompt()).output;
      for (const [id, desc] of Object.entries(api)) {
        if (roundtrip[id]?.class_type !== desc.class_type)
          throw Error("Roundtrip node missing " + id);
        for (const [key, value] of Object.entries(desc.inputs))
          if (
            JSON.stringify(roundtrip[id].inputs[key]) !== JSON.stringify(value)
          )
            throw Error(
              `Roundtrip input differs ${id}.${key}: ${JSON.stringify(roundtrip[id].inputs[key])} vs ${JSON.stringify(value)}`,
            );
      }
      app.canvas.ds.scale = 0.25;
      app.canvas.ds.offset = [100, 600];
      return app.graph.serialize();
    },
    { api, recipe },
  );
  writeFileSync(
    `examples/workflows/${recipe.name}.json`,
    JSON.stringify(workflow, null, 2) + "\n",
  );
  const container =
      process.env.IR_CONTAINER || "comfyui-test-cu130-megapak-pt211",
    dest = "/root/ComfyUI/user/default/workflows/002 i2i/交互式引擎/真实素材";
  execFileSync("docker", ["exec", container, "mkdir", "-p", dest]);
  execFileSync("docker", [
    "cp",
    `examples/workflows/${recipe.name}.json`,
    `${container}:${dest}/${recipe.name}.json`,
  ]);
  console.log("Saved " + recipe.name);
}
await browser.close();
