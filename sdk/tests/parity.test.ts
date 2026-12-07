import { it, expect } from "vitest";
import { spawnSync } from "node:child_process";
import { validateScene } from "../src/scene";
import base from "../../examples/scenes/parallax-scene.json";
it("Python and TypeScript accept identical public-contract corpus", () => {
  const cases: unknown[] = [structuredClone(base)];
  const change = (fn: (m: any) => void) => {
    const m = structuredClone(base);
    fn(m);
    cases.push(m);
  };
  change((m) => (m.version = "9.0"));
  change(
    (m) =>
      (m.layers[0].material = {
        emissionMask: "assets/line.png",
        emissionChannel: "alpha",
        holographicChannel: "luminance",
      }),
  );
  change(
    (m) =>
      (m.layers[0].material = { emissionChannel: "assets/not-a-channel.png" }),
  );
  change((m) => (m.canvas.width = true));
  change((m) => (m.canvas.height = 0));
  change((m) => (m.canvas.background = "red"));
  change((m) => (m.layers = []));
  change((m) => (m.layers[0].id = m.layers[1].id));
  change((m) => (m.layers[0].source.path = "../x.png"));
  change((m) => (m.layers[0].source.type = "video"));
  change((m) => (m.layers[0].effects = [{ type: "unknown" }]));
  change((m) => (m.layers[0].opacity = -0.1));
  change((m) => (m.layers[0].transform = { anchor: [1.1, 0] }));
  change((m) => (m.layers[0].transform = { rotation: 90 }));
  change((m) => {
    m.camera = { type: "perspective", distance: 6, framing: 1.12 };
    m.clipMask = "assets/aperture.png";
    m.layers[0].transform = { z: -40 };
    m.layers[0].overflow = "clamp";
    m.layers[1].clipToCard = false;
  });
  change((m) => (m.clipMask = "../private.png"));
  change((m) => (m.camera = { type: "perspective", distance: 0 }));
  change((m) => (m.layers[0].clipToCard = "false"));
  change(
    (m) =>
      (m.layers[0].effects = [
        {
          type: "holographic",
          intensity: 1,
          foil: 1,
          glitter: 0.12,
          stars: 0.65,
          glare: 0.12,
        },
      ]),
  );
  change(
    (m) =>
      (m.layers[0].effects = [
        { type: "holographic", intensity: 1, stars: -1 },
      ]),
  );
  change((m) => (m.name = "🌙".repeat(200)));
  change((m) => (m.name = "🌙".repeat(201)));
  const js = cases.map((m) => {
    try {
      validateScene(m);
      return true;
    } catch {
      return false;
    }
  });
  const python = spawnSync(
    process.env.IR_PYTHON || "python3",
    [
      "-c",
      `import json,sys\nfrom scene.validator import validate_scene\nresults=[]\nfor m in json.load(sys.stdin):\n try: validate_scene(m); results.append(True)\n except (ValueError,TypeError): results.append(False)\njson.dump(results,sys.stdout)`,
    ],
    { input: JSON.stringify(cases), encoding: "utf8" },
  );
  expect(python.status, python.stderr).toBe(0);
  expect(JSON.parse(python.stdout)).toEqual(js);
});
