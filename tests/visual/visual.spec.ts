import { test, expect } from "@playwright/test";
import { readFileSync, mkdirSync, existsSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve, dirname } from "node:path";

const root = resolve("tests/visual");
const hash = (data: Buffer) => createHash("sha256").update(data).digest("hex");
const angles = [
  ["front", 0, 0],
  ["left", -15, 0],
  ["right", 15, 0],
  ["top", 0, -15],
  ["bottom", 0, 15],
  ["diagonal", 25, 15],
  ["back", 180, 0],
] as const;

function freeze(path: string, bytes: Buffer) {
  if (existsSync(path)) {
    expect(hash(bytes), `Frozen capture changed: ${path}`).toBe(
      hash(readFileSync(path)),
    );
  } else {
    if (process.env.IR_CAPTURE_BASELINE !== "1")
      throw Error(
        `Missing frozen capture ${path}; explicitly set IR_CAPTURE_BASELINE=1 for first capture`,
      );
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, bytes, { flag: "wx" });
  }
}

test("frozen source and fixture integrity", async () => {
  const lock = JSON.parse(
    readFileSync(resolve(root, "baseline/lock.json"), "utf8"),
  );
  const identity = JSON.parse(
    readFileSync(resolve(root, "reference/identity.json"), "utf8"),
  );
  const interaction = JSON.parse(readFileSync(resolve(root, "reference/local-holo/interaction-identity.json"), "utf8"));
  for (const [path, expected] of Object.entries(interaction))
    expect(hash(readFileSync(resolve(root, "reference/local-holo", path)))).toBe(expected);
  expect(lock.sources).toEqual(identity.sources);
  expect(lock.beforeBundle).toBe(identity.beforeBundle);
  expect(lock.interactiveCommit).toBe(identity.interactiveCommit);
  for (const [path, expected] of Object.entries(lock.sources))
    expect(hash(readFileSync(resolve(root, "reference", path)))).toBe(expected);
  expect(
    hash(readFileSync(resolve(root, "baseline/interactive-render/before.js"))),
  ).toBe(lock.beforeBundle);
  const config = JSON.parse(
    readFileSync(resolve(root, "fixtures/local-qwen.json"), "utf8"),
  );
  for (const configured of config.fixtures) {
    const fixture = JSON.parse(
      readFileSync(
        resolve(root, "baseline/fixture-locks", configured.id + ".json"),
        "utf8",
      ),
    );
    expect(
      readFileSync(
        resolve(root, "fixtures", configured.id, "fixture.json"),
        "utf8",
      ),
    ).toBe(JSON.stringify(fixture, null, 2) + "\n");
    for (const [role, asset] of Object.entries(fixture.assets) as [
      string,
      { sha256: string },
    ][])
      expect(
        hash(
          readFileSync(
            resolve(root, "fixtures", fixture.id, "assets", role + ".png"),
          ),
        ),
      ).toBe(asset.sha256);
  }
});

for (const fixture of JSON.parse(
  readFileSync(resolve(root, "fixtures/local-qwen.json"), "utf8"),
).fixtures) {
  for (const engine of ["local", "upstream", "before", "actual"]) {
    test(`${fixture.id}: ${engine} fixed angles and repeatability`, async ({
      page,
    }, testInfo) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(
        `http://127.0.0.1:8800/tests/visual/harness.html?fixture=${fixture.id}&engine=${engine}`,
      );
      await page.waitForFunction(() => window["ready"]);
      for (const [name, yaw, pitch] of angles) {
        const raw = await page.evaluate(
          ([yaw, pitch]) => window["capture"](yaw, pitch),
          [yaw, pitch],
        );
        expect(raw.error).toBe(0);
        expect(raw.coverage).toBeGreaterThan(0);
        expect(raw.width).toBe(1280);
        const surface = page.locator("#surface");
        const first = await surface.screenshot({ animations: "disabled" });
        await page.evaluate(
          ([yaw, pitch]) => window["draw"](yaw, pitch),
          [yaw, pitch],
        );
        expect(
          hash(await surface.screenshot({ animations: "disabled" })),
          "Fixed-angle redraw must be deterministic",
        ).toBe(hash(first));
        const relative = `${testInfo.project.name}/${fixture.id}/${name}.png`;
        const path = resolve(
          root,
          engine === "actual"
            ? "actual"
            : engine === "before"
              ? "baseline/interactive-render/captures"
              : `reference/captures/${engine}`,
          relative,
        );
        if (engine === "actual") {
          mkdirSync(dirname(path), { recursive: true });
          writeFileSync(path, first);
        } else freeze(path, first);
        const rawPath = path.replace(/\.png$/, ".canvas.png");
        const rawBytes = Buffer.from(raw.png.split(",")[1], "base64");
        if (engine === "actual") writeFileSync(rawPath, rawBytes);
        else freeze(rawPath, rawBytes);
      }
      expect(errors).toEqual([]);
      await page.evaluate(() => window["dispose"]());
    });
  }
}

test("FIX-03 optical components on the same real artwork", async ({
  page,
}, testInfo) => {
  await page.goto(
    "http://127.0.0.1:8800/tests/visual/harness.html?fixture=qwen-anime-card&engine=actual",
  );
  await page.waitForFunction(() => window["ready"]);
  const hashes = new Set<string>();
  for (const component of [
    "base",
    "foil",
    "glitter",
    "stars",
    "glare",
    "combined",
  ]) {
    await page.evaluate(async (component) => {
      const m = structuredClone(window["scene"]);
      m.postEffects = [];
      m.layers.forEach((layer) => {
        if (layer.effects?.some((e) => e.type === "shadow")) return;
        const artwork = layer.id === "background" || layer.id === "subject",
          plate = layer.id === "background";
        const selected = (name: string, value: number) =>
          component === name || component === "combined" ? value : 0;
        layer.effects = [
          {
            type: "holographic",
            intensity: component === "base" ? 0 : 1,
            foil: artwork ? selected("foil", 1) : 0,
            glitter: plate ? selected("glitter", 0.12) : 0,
            stars: plate ? selected("stars", 0.65) : 0,
            glare: selected("glare", artwork ? 0.12 : 0.035),
          },
        ];
      });
      await window["loadVariant"](m);
    }, component);
    const capture = await page.evaluate(() => window["capture"](25, 15));
    expect(capture.error).toBe(0);
    const bytes = Buffer.from(capture.png.split(",")[1], "base64");
    hashes.add(hash(bytes));
    const file = resolve(root, "actual/fix03-components", component + ".png");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, bytes);
    await testInfo.attach(component, { body: bytes, contentType: "image/png" });
  }
  expect(hashes.size).toBe(6);
  await page.evaluate(() => window["dispose"]());
});
