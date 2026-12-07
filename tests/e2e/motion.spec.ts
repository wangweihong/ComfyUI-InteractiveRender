import { test, expect } from "@playwright/test";
import { resolve } from "node:path";
const errorsByPage = new WeakMap<object, string[]>();
test.beforeEach(({ page }) => {
  const errors: string[] = [];
  errorsByPage.set(page, errors);
  page.on("pageerror", (error) => errors.push(error.message));
});
test.afterEach(async ({ page }) => {
  await page.evaluate(() => window["mounted"]?.dispose()).catch(() => {});
  expect(errorsByPage.get(page)).toEqual([]);
});

async function boot(page, animated = false) {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install({ time: new Date("2026-12-07T00:00:00Z") });
  await page.goto("http://127.0.0.1:8799");
  await page.clock.pauseAt(new Date("2026-12-07T00:01:00Z"));
  await page.addScriptTag({ path: resolve("web/lib/host.global.js") });
  await page.evaluate(async (animated) => {
    document.body.innerHTML =
      '<div id="host" style="width:256px;height:384px"></div>';
    async function solid(color) {
      const c = document.createElement("canvas");
      c.width = 64;
      c.height = 96;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 64, 96);
      return new Promise<Blob>((done) => c.toBlob((b) => done(b!)));
    }
    const red = await solid("red"),
      blue = await solid("blue"),
      assets = { "assets/front.png": red, "assets/back.png": blue };
    const source = animated
      ? {
          type: "sequence",
          frames: Array.from({ length: 16 }, (_, i) => `assets/frame-${i}.png`),
        }
      : { type: "image", path: "assets/front.png" };
    if (animated)
      source.frames.forEach((path, i) => (assets[path] = i % 2 ? blue : red));
    const m = {
      version: "1.0",
      name: "interaction",
      canvas: { width: 64, height: 96 },
      layers: [
        {
          id: "plane",
          source,
          ...(animated
            ? { behaviors: [{ type: "animation", fps: 12, loop: true }] }
            : {}),
        },
      ],
      ...(animated
        ? {}
        : {
            camera: { type: "perspective" },
            presentation: {
              type: "card",
              back: "assets/back.png",
              maxRotation: 32,
            },
          }),
    };
    window["mounted"] = await window["InteractiveRenderHost"].mountScene(
      document.querySelector("#host"),
      m,
      async (path) => assets[path],
    );
    window["stats"] = { draws: 0, raf: 0, inputs: [] };
    const renderer = window["mounted"].renderer,
      draw = renderer.render.bind(renderer),
      set = renderer.setInput.bind(renderer),
      request = window.requestAnimationFrame.bind(window);
    renderer.render = () => {
      window["stats"].draws++;
      draw();
    };
    renderer.setInput = (input) => {
      window["stats"].inputs.push({ ...input });
      set(input);
    };
    window.requestAnimationFrame = (callback) => {
      window["stats"].raf++;
      return request(callback);
    };
  }, animated);
}

test("FIX-06 smooth flip and return pass through intermediate poses, settle exactly, then stop RAF", async ({
  page,
}) => {
  await boot(page);
  const box = (await page.locator("canvas").boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.5);
  await page.clock.runFor(2500);
  let stats = await page.evaluate(() => window["stats"]);
  expect(stats.inputs.at(-1).yaw).toBeCloseTo(16, 10);
  expect(stats.inputs.at(-1).pitch).toBe(0);
  const idle = { draws: stats.draws, raf: stats.raf };
  await page.clock.runFor(3000);
  stats = await page.evaluate(() => window["stats"]);
  expect({ draws: stats.draws, raf: stats.raf }).toEqual(idle);
  await page.locator("canvas").focus();
  await page.keyboard.press("Enter");
  await page.clock.runFor(16);
  stats = await page.evaluate(() => window["stats"]);
  expect(stats.inputs.at(-1).yaw).toBeGreaterThan(16);
  expect(stats.inputs.at(-1).yaw).toBeLessThan(180);
  await page.clock.runFor(2500);
  stats = await page.evaluate(() => window["stats"]);
  expect(stats.inputs.at(-1).yaw).toBe(180);
  expect(stats.inputs.some((p) => p.yaw > 80 && p.yaw < 100)).toBe(true);
  await page.mouse.move(800, 600);
  await page.clock.runFor(16);
  stats = await page.evaluate(() => window["stats"]);
  expect(stats.inputs.at(-1).yaw).toBeGreaterThan(160);
  expect(stats.inputs.at(-1).yaw).toBeLessThan(180);
  await page.clock.runFor(2500);
  stats = await page.evaluate(() => window["stats"]);
  expect(stats.inputs.at(-1).yaw).toBe(160);
  expect(stats.inputs.at(-1).pitch).toBe(10);
  await page.locator("button[data-action=recenter]").click();
  await page.clock.runFor(2500);
  expect((await page.evaluate(() => window["stats"])).inputs.at(-1).yaw).toBe(
    180,
  );
  const count = await page.evaluate(() => window["stats"].draws);
  await page.evaluate(() => window["mounted"].dispose());
  await page.clock.runFor(3000);
  expect(await page.evaluate(() => window["stats"].draws)).toBe(count);
});

test("FIX-06 full drag rotation survives pointer capture and cancellation without a tap flip", async ({
  page,
}) => {
  await boot(page);
  const box = (await page.locator("canvas").boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.clock.runFor(2500);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + 600, box.y + box.height / 2, {
    steps: 12,
  });
  await page.mouse.up();
  await page.clock.runFor(2500);
  const yaw = await page.evaluate(() => window["stats"].inputs.at(-1).yaw);
  expect(yaw).toBeGreaterThan(300);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.clock.runFor(2500);
  const beforeCancel = await page.evaluate(
    () => window["stats"].inputs.at(-1).yaw,
  );
  await page.evaluate(() =>
    document
      .querySelector("canvas")
      .parentElement.parentElement.addEventListener(
        "pointerdown",
        (e) => (window["activePointer"] = e.pointerId),
        { once: true },
      ),
  );
  await page.mouse.down();
  await page.evaluate(() =>
    document
      .querySelector("canvas")
      .parentElement.parentElement.dispatchEvent(
        new PointerEvent("pointercancel", {
          pointerId: window["activePointer"],
          pointerType: "mouse",
          bubbles: true,
        }),
      ),
  );
  await page.mouse.up();
  await page.clock.runFor(2500);
  expect(await page.evaluate(() => window["stats"].inputs.at(-1).yaw)).toBe(
    beforeCancel,
  );
});

test("FIX-06 animation draws changed source frames instead of rendering duplicates on every RAF", async ({
  page,
}) => {
  await boot(page, true);
  await page.clock.runFor(1000);
  const stats = await page.evaluate(() => window["stats"]);
  expect(stats.draws).toBeGreaterThan(8);
  expect(stats.draws).toBeLessThan(14);
  const indices = stats.inputs.map((p) =>
    Math.floor((p.time % (16 / 12)) * 12),
  );
  expect(indices.every((value, i) => i === 0 || value !== indices[i - 1])).toBe(
    true,
  );
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      get: () => window["hiddenForTest"],
    });
    window["hiddenForTest"] = true;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  const count = stats.draws;
  await page.clock.runFor(2000);
  expect(await page.evaluate(() => window["stats"].draws)).toBe(count);
  await page.evaluate(() => {
    window["hiddenForTest"] = false;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.clock.runFor(100);
  expect(await page.evaluate(() => window["stats"].draws)).toBeGreaterThan(
    count,
  );
});

test("FIX-06 sensor permission is not confused with data readiness and calibrates without a jump", async ({
  page,
}) => {
  await boot(page);
  await page.evaluate(() =>
    Object.defineProperty(window, "DeviceOrientationEvent", {
      configurable: true,
      value: class {
        static requestPermission() {
          window["activation"] = navigator.userActivation.isActive;
          return Promise.resolve("granted");
        }
      },
    }),
  );
  await page.locator("button[data-action=recenter]").click();
  await page.clock.runFor(2500);
  const motion = page.locator("button[data-action=motion]");
  await motion.click();
  await expect(motion).toHaveText("等待倾斜数据");
  await expect(motion).toHaveAttribute("aria-pressed", "false");
  expect(await page.evaluate(() => window["activation"])).toBe(true);
  await page.evaluate(() => {
    const send = (beta, gamma) => {
      const event = new Event("deviceorientation");
      Object.defineProperties(event, {
        beta: { value: beta },
        gamma: { value: gamma },
      });
      window.dispatchEvent(event);
    };
    window["orient"] = send;
    send(10, 20);
  });
  await expect(motion).toHaveText("关闭倾斜");
  await page.clock.runFor(100);
  expect((await page.evaluate(() => window["stats"])).inputs.at(-1).yaw).toBe(
    0,
  );
  await page.evaluate(() => window["orient"](15, 30));
  await page.clock.runFor(2500);
  const last = (await page.evaluate(() => window["stats"])).inputs.at(-1),
    angle = await page.evaluate(
      () => (screen.orientation.angle * Math.PI) / 180,
    );
  expect(last.yaw).toBeCloseTo(
    (10 * Math.cos(angle) - 5 * Math.sin(angle)) * 0.85,
    10,
  );
  expect(last.pitch).toBeCloseTo(
    (5 * Math.cos(angle) + 10 * Math.sin(angle)) * 0.85,
    10,
  );
});

test("FIX-06 pending previews abort without leaking GPU objects or overwriting a newer surface", async ({
  page,
}) => {
  await page.goto("http://127.0.0.1:8799");
  await page.addScriptTag({ path: resolve("web/lib/host.global.js") });
  const result = await page.evaluate(async () => {
    const source = document.createElement("canvas");
    source.width = source.height = 1;
    const blob = await new Promise<Blob>((done) =>
      source.toBlob((b) => done(b!)),
    );
    const getContext = HTMLCanvasElement.prototype.getContext;
    let created = 0,
      deleted = 0;
    HTMLCanvasElement.prototype.getContext = function (type, options) {
      const gl = getContext.call(this, type, options);
      if (type === "webgl2" && gl && !gl["counted"]) {
        gl["counted"] = true;
        for (const name of [
          "Texture",
          "Framebuffer",
          "Program",
          "Shader",
          "VertexArray",
        ]) {
          const create = gl["create" + name].bind(gl),
            remove = gl["delete" + name].bind(gl);
          gl["create" + name] = (...args) => {
            const value = create(...args);
            if (value) created++;
            return value;
          };
          gl["delete" + name] = (value) => {
            if (value) deleted++;
            remove(value);
          };
        }
      }
      return gl;
    };
    const root = document.createElement("div");
    root.style.cssText = "width:64px;height:64px";
    document.body.replaceChildren(root);
    const controller = new AbortController();
    let release;
    const pending = window["InteractiveRenderHost"].mountScene(
      root,
      {
        version: "1.0",
        name: "pending",
        canvas: { width: 1, height: 1 },
        layers: [{ id: "a", source: { type: "image", path: "assets/a.png" } }],
      },
      () => new Promise((done) => (release = done)),
      { signal: controller.signal },
    );
    controller.abort();
    root.textContent = "new preview";
    release(blob);
    let name = "";
    try {
      await pending;
    } catch (error) {
      name = error.name;
    }
    return { created, deleted, name, text: root.textContent };
  });
  expect(result.created).toBeGreaterThan(0);
  expect(result.deleted).toBe(result.created);
  expect(result.name).toBe("AbortError");
  expect(result.text).toBe("new preview");
});
