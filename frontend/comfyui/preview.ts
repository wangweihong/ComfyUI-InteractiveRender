// @ts-ignore ComfyUI host module
import { app } from "/scripts/app.js";
import { precisionNodeTypes, preserveFloatPrecision } from "./precision";
import { mountScene } from "../viewer/mount";
app.registerExtension({
  name: "InteractiveRender.Preview",
  async beforeRegisterNodeDef(type: any, data: any) {
    if (precisionNodeTypes.has(data.name)) {
      const created = type.prototype.onNodeCreated;
      type.prototype.onNodeCreated = function () {
        created?.apply(this, arguments);
        preserveFloatPrecision(this, data);
      };
    }
    if (data.name !== "IRPreviewScene") return;
    const created = type.prototype.onNodeCreated;
    type.prototype.onNodeCreated = function () {
      created?.apply(this, arguments);
      const root = document.createElement("div");
      root.style.cssText =
        "width:100%;height:340px;overflow:hidden;background:#111923";
      this.addDOMWidget("ir_preview", "IR_CANVAS", root, {
        serialize: false,
        hideOnZoom: false,
        getMinHeight: () => 340,
        getMaxHeight: () => 340,
      });
      this.size = [360, 400];
      this.irRoot = root;
      this.irVersion = 0;
    };
    const execute = type.prototype.onExecuted;
    type.prototype.onExecuted = async function (message: any) {
      execute?.apply(this, arguments);
      const version = ++this.irVersion;
      this.irController?.abort();
      const controller = new AbortController();
      this.irController = controller;
      this.irMounted?.dispose();
      this.irMounted = undefined;
      try {
        const mounted = await mountScene(
          this.irRoot,
          message.ir_scene[0],
          async (p) => {
            const url = message.ir_assets[0][p];
            if (!url) throw Error("Missing preview asset: " + p);
            const res = await fetch(url, { signal: controller.signal });
            if (!res.ok) throw Error("Preview asset failed: " + p);
            return res.blob();
          },
          { signal: controller.signal },
        );
        if (version !== this.irVersion) mounted.dispose();
        else this.irMounted = mounted;
      } catch (e) {
        if (!controller.signal.aborted) {
          if (version === this.irVersion) this.irRoot.textContent = String(e);
          console.error(e);
        }
      }
    };
    const removed = type.prototype.onRemoved;
    type.prototype.onRemoved = function () {
      this.irVersion++;
      this.irController?.abort();
      this.irMounted?.dispose();
      removed?.apply(this, arguments);
    };
  },
});
