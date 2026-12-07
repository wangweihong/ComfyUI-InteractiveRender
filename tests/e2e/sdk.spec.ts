import { test, expect } from "@playwright/test";
import { resolve } from "node:path";
async function boot(page) {
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({
    path: resolve("sdk/dist/interactive-render.global.js"),
  });
  await page.evaluate(() => {
    document.body.innerHTML = '<canvas width="64" height="64"></canvas>';
    window["r"] = window["InteractiveRender"].createRenderer({
      canvas: document.querySelector("canvas"),
    });
    window["pixel"] = () => {
      const gl = document.querySelector("canvas")!.getContext("webgl2")!;
      const p = new Uint8Array(4);
      gl.readPixels(32, 32, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p);
      return [...p];
    };
    window["solid"] = async (color) => {
      const c = document.createElement("canvas");
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 64, 64);
      return new Promise<Blob>((r) => c.toBlob((b) => r(b!)));
    };
    window["manifest"] = (layers) => ({
      version: "1.0",
      name: "test",
      canvas: { width: 64, height: 64 },
      layers,
    });
  });
}
test("P0 order, linear alpha, transform and transactional failure", async ({
  page,
}) => {
  await boot(page);
  const values = await page.evaluate(async () => {
    const r = window["r"],
      m = window["manifest"],
      solid = window["solid"],
      pixel = window["pixel"];
    const assets = {
      "assets/a.png": await solid("rgb(255,0,0)"),
      "assets/b.png": await solid("rgba(0,0,255,0.5)"),
    };
    const layers = [
      { id: "arbitrary1", source: { type: "image", path: "assets/a.png" } },
      { id: "unrelated2", source: { type: "image", path: "assets/b.png" } },
    ];
    await r.loadScene(m(layers), async (p) => assets[p]);
    r.render();
    const alpha = pixel();
    await r.loadScene(m([...layers].reverse()), async (p) => assets[p]);
    r.render();
    const order = pixel();
    await r.loadScene(
      m([{ ...layers[0], transform: { position: [-100, -100] } }]),
      async (p) => assets[p],
    );
    r.render();
    const moved = pixel();
    let failed = false;
    try {
      await r.loadScene(m(layers), async () => {
        throw Error("missing");
      });
    } catch {
      failed = true;
    }
    r.render();
    const retained = pixel();
    r.dispose();
    r.dispose();
    let dead = false;
    try {
      r.render();
    } catch {
      dead = true;
    }
    return { alpha, order, moved, retained, failed, dead };
  });
  expect(values.alpha[0]).toBeGreaterThan(180);
  expect(values.alpha[2]).toBeGreaterThan(180);
  expect(values.alpha[3]).toBe(255);
  expect(values.order).toEqual([255, 0, 0, 255]);
  expect(values.moved).toEqual([0, 0, 0, 0]);
  expect(values.retained).toEqual(values.moved);
  expect(values.failed && values.dead).toBe(true);
});
test("Gate 1 five arbitrary layers respond independently", async ({ page }) => {
  await boot(page);
  const result = await page.evaluate(async () => {
    const m = await (
      await fetch("/examples/scenes/parallax-scene.json")
    ).json();
    const r = window["r"];
    r.resize(320, 480);
    await r.loadScene(m, async (p) => (await fetch("/examples/" + p)).blob());
    r.render();
    const initial = document.querySelector("canvas")!.toDataURL();
    r.setInput({ yaw: 25, pitch: 10 });
    r.render();
    const next = document.querySelector("canvas")!.toDataURL();
    const positions = m.layers.map(
      (l) =>
        window["InteractiveRender"].evaluateLayer(l, m, {
          yaw: 25,
          pitch: 10,
          time: 0,
        }).x,
    );
    r.dispose();
    return { changed: initial !== next, positions };
  });
  expect(result.changed).toBe(true);
  expect(new Set(result.positions).size).toBe(5);
});
test("GPU resources released after scene switches and dispose", async ({
  page,
}) => {
  await boot(page);
  const counts = await page.evaluate(async () => {
    window["r"].dispose();
    const proto = WebGL2RenderingContext.prototype;
    const count = {
      Texture: 0,
      Framebuffer: 0,
      Shader: 0,
      Program: 0,
      VertexArray: 0,
    };
    for (const name of Object.keys(count)) {
      const create = proto["create" + name],
        del = proto["delete" + name];
      proto["create" + name] = function (...a) {
        const v = create.apply(this, a);
        if (v) count[name]++;
        return v;
      };
      proto["delete" + name] = function (v) {
        if (v) count[name]--;
        return del.call(this, v);
      };
    }
    const r = window["InteractiveRender"].createRenderer({
      canvas: document.querySelector("canvas"),
    });
    const b = await window["solid"]("red");
    for (let i = 0; i < 4; i++) {
      const m = window["manifest"]([
        {
          id: "x",
          source: { type: "image", path: "assets/x.png" },
          effects: i % 2 ? [{ type: "contourGlow", intensity: 1 }] : [],
        },
      ]);
      if (i % 2) m.postEffects = [{ type: "bloom", intensity: 0.5 }];
      await r.loadScene(m, async () => b);
      r.resize(64 + i, 64 + i);
      r.render();
    }
    r.dispose();
    return count;
  });
  expect(counts).toEqual({
    Texture: 0,
    Framebuffer: 0,
    Shader: 0,
    Program: 0,
    VertexArray: 0,
  });
});
test("standalone host mounts manifest without ComfyUI", async ({ page }) => {
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({ path: resolve("web/lib/host.global.js") });
  await page.evaluate(async () => {
    document.body.innerHTML =
      '<div id="host" style="width:320px;height:480px"></div>';
    const m = await (
      await fetch("/examples/scenes/parallax-scene.json")
    ).json();
    await window["InteractiveRenderHost"].mountScene(
      document.querySelector("#host"),
      m,
      async (p) => (await fetch("/examples/" + p)).blob(),
    );
  });
  await expect(page.locator("canvas[data-ready=true]")).toBeVisible();
});
test("straight-alpha transparent edges interpolate premultiplied linear texels", async ({
  page,
}) => {
  await boot(page);
  const color = await page.evaluate(async () => {
    const c = document.createElement("canvas");
    c.width = 2;
    c.height = 1;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "red";
    ctx.fillRect(0, 0, 1, 1);
    const blob = await new Promise<Blob>((r) => c.toBlob((b) => r(b!)));
    const m = window["manifest"]([
      {
        id: "edge",
        source: { type: "image", path: "assets/edge.png" },
        transform: { scale: [32, 64] },
      },
    ]);
    await window["r"].loadScene(m, async () => blob);
    window["r"].render();
    return window["pixel"]();
  });
  expect(color[3]).toBeGreaterThan(115);
  expect(color[3]).toBeLessThan(135);
  expect(Math.abs(color[0] - color[3])).toBeLessThanOrEqual(1);
  expect(color.slice(1, 3)).toEqual([0, 0]);
});
test("P1 holographic mask, HDR bloom and resources", async ({ page }) => {
  await boot(page);
  const result = await page.evaluate(async () => {
    const r = window["r"];
    const mask = document.createElement("canvas");
    mask.width = mask.height = 64;
    const ctx = mask.getContext("2d")!;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, 32, 64);
    const maskBlob = await new Promise<Blob>((r) => mask.toBlob((b) => r(b!)));
    const assets = {
      "assets/image.png": await window["solid"]("#666666"),
      "assets/mask.png": maskBlob,
    };
    const l = {
      id: "optics",
      source: { type: "image", path: "assets/image.png" },
      material: {
        holographicMask: "assets/mask.png",
        emissionMask: "assets/mask.png",
      },
    };
    const make = window["manifest"];
    const canvas = document.querySelector("canvas")!,
      gl = canvas.getContext("webgl2")!;
    const read = () => {
      const data = new Uint8Array(64 * 64 * 4);
      gl.readPixels(0, 0, 64, 64, gl.RGBA, gl.UNSIGNED_BYTE, data);
      return data;
    };
    await r.loadScene(make([l]), async (p) => assets[p]);
    r.setInput({ yaw: 20, pitch: 10 });
    r.render();
    const base = read();
    await r.loadScene(
      make([{ ...l, effects: [{ type: "holographic", intensity: 2 }] }]),
      async (p) => assets[p],
    );
    r.render();
    const holo = read();
    let left = 0,
      right = 0;
    for (let y = 0; y < 64; y++)
      for (let x = 0; x < 64; x++) {
        const i = (y * 64 + x) * 4;
        if (
          base[i] !== holo[i] ||
          base[i + 1] !== holo[i + 1] ||
          base[i + 2] !== holo[i + 2]
        ) {
          if (x < 32) left++;
          else right++;
        }
      }
    const m = make([
      { ...l, effects: [{ type: "contourGlow", intensity: 2 }] },
    ]);
    m.postEffects = [{ type: "bloom", intensity: 1 }];
    await r.loadScene(m, async (p) => assets[p]);
    r.render();
    const hdr = read();
    const changed = hdr.some((v, i) => v !== base[i]);
    const error = gl.getError();
    r.dispose();
    return { left, right, changed, error };
  });
  expect(result.left).toBeGreaterThan(0);
  expect(result.right).toBe(0);
  expect(result.changed).toBe(true);
  expect(result.error).toBe(0);
});
test("P1 blend modes use linear color", async ({ page }) => {
  await boot(page);
  const values = await page.evaluate(async () => {
    const b = await window["solid"]("#808080"),
      r = window["r"],
      result = {};
    for (const mode of ["normal", "add", "multiply", "screen"]) {
      await r.loadScene(
        window["manifest"]([
          { id: "a", source: { type: "image", path: "assets/x.png" } },
          {
            id: "b",
            source: { type: "image", path: "assets/x.png" },
            blendMode: mode,
          },
        ]),
        async () => b,
      );
      r.render();
      result[mode] = window["pixel"]()[0];
    }
    r.dispose();
    return result;
  });
  expect(values.normal).toBeCloseTo(128, -1);
  expect(values.add).toBeGreaterThan(values.screen);
  expect(values.screen).toBeGreaterThan(values.normal);
  expect(values.multiply).toBeLessThan(values.normal);
});
test("P1 card presentation flips with keyboard and handles sensor denial", async ({
  page,
}) => {
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({ path: resolve("web/lib/host.global.js") });
  await page.evaluate(async () => {
    Object.defineProperty(window, "DeviceOrientationEvent", {
      value: class {
        static requestPermission() {
          return Promise.resolve("denied");
        }
      },
      configurable: true,
    });
    document.body.innerHTML =
      '<div id="host" style="width:200px;height:300px"></div>';
    const c = document.createElement("canvas");
    c.width = 2;
    c.height = 3;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "red";
    ctx.fillRect(0, 0, 2, 3);
    const blob = await new Promise<Blob>((r) => c.toBlob((b) => r(b!)));
    await window["InteractiveRenderHost"].mountScene(
      document.querySelector("#host"),
      {
        version: "1.0",
        name: "card",
        canvas: { width: 2, height: 3 },
        layers: [
          { id: "any", source: { type: "image", path: "assets/front.png" } },
        ],
        presentation: {
          type: "card",
          cornerRadius: 0,
          maxRotation: 20,
          back: "assets/back.png",
        },
      },
      async () => blob,
    );
  });
  await page.locator("canvas[data-ready=true]").focus();
  await page.keyboard.press("Enter");
  await expect
    .poll(() =>
      page
        .locator("canvas")
        .evaluate((c) => c.parentElement!.parentElement!.style.transform),
    )
    .toContain("180deg");
  await page.getByRole("button", { name: "启用倾斜" }).click();
  await expect(page.locator('button[data-action="motion"]')).toHaveText(
    "倾斜权限未获允许",
  );
  await expect(page.locator('button[data-action="motion"]')).toHaveAttribute(
    "aria-pressed",
    "false",
  );
});
test("clockwise rotation, native scale and anchor map pixels correctly", async ({
  page,
}) => {
  await boot(page);
  const pixels = await page.evaluate(async () => {
    const c = document.createElement("canvas");
    c.width = c.height = 2;
    const ctx = c.getContext("2d")!;
    for (const [x, y, color] of [
      [0, 0, "red"],
      [1, 0, "blue"],
      [0, 1, "lime"],
      [1, 1, "white"],
    ] as const) {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, 1, 1);
    }
    const blob = await new Promise<Blob>((r) => c.toBlob((b) => r(b!)));
    const m = window["manifest"]([
      {
        id: "rotated",
        source: { type: "image", path: "assets/corners.png" },
        transform: { scale: [32, 32], rotation: 90 },
      },
    ]);
    await window["r"].loadScene(m, async () => blob);
    window["r"].render();
    const gl = document.querySelector("canvas")!.getContext("webgl2")!,
      p = new Uint8Array(4);
    gl.readPixels(48, 48, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p);
    return [...p];
  });
  expect(pixels).toEqual([255, 0, 0, 255]);
});
test("pixel ratio remains stable across HDR scene switches", async ({
  page,
}) => {
  await boot(page);
  const sizes = await page.evaluate(async () => {
    window["r"].dispose();
    const r = window["InteractiveRender"].createRenderer({
        canvas: document.querySelector("canvas"),
        pixelRatio: 2,
      }),
      blob = await window["solid"]("red"),
      sizes = [];
    r.resize(64, 64);
    for (let i = 0; i < 3; i++) {
      const m = window["manifest"]([
        { id: "a", source: { type: "image", path: "assets/x.png" } },
      ]);
      if (i % 2) m.postEffects = [{ type: "bloom", intensity: 0.5 }];
      await r.loadScene(m, async () => blob);
      r.render();
      sizes.push(document.querySelector("canvas")!.width);
    }
    r.dispose();
    return sizes;
  });
  expect(sizes).toEqual([128, 128, 128]);
});
test("RGB JPEG texture decodes as opaque alongside RGBA support", async ({
  page,
}) => {
  await boot(page);
  const pixel = await page.evaluate(async () => {
    await window["r"].loadScene(
      {
        version: "1.0",
        name: "rgb",
        canvas: { width: 8, height: 6 },
        layers: [
          { id: "rgb", source: { type: "image", path: "assets/rgb-test.jpg" } },
        ],
      },
      async (p) => (await fetch("/examples/" + p)).blob(),
    );
    window["r"].render();
    return window["pixel"]();
  });
  expect(pixel[3]).toBe(255);
  expect(pixel[0]).toBeLessThan(50);
  expect(pixel[1]).toBeGreaterThan(150);
  expect(pixel[2]).toBeGreaterThan(220);
});
