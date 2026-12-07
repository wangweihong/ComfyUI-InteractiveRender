import { createHash } from "node:crypto";
import { build } from "vite";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
process.chdir(fileURLToPath(new URL("..", import.meta.url)));
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from "node:fs";
import Ajv from "ajv";
import standaloneCode from "ajv/dist/standalone/index.js";
const schema = JSON.parse(readFileSync("spec/scene.schema.json", "utf8"));
const ajv = new Ajv({
  allErrors: true,
  strict: true,
  code: { source: true, esm: true },
});
const validate = ajv.compile(schema);
writeFileSync(
  "sdk/src/generated-validator.js",
  standaloneCode(ajv, validate).replaceAll(
    'require("ajv/dist/runtime/ucs2length").default',
    "((value)=>{let count=0;for(const character of value)count++;return count})",
  ),
);
// One deterministic source identity across SDK, preview and every offline host.
const sourceFiles = [];
function collectSources(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = dir + "/" + entry.name;
    if (entry.isDirectory()) collectSources(path);
    else if (
      /\.(ts|js)$/.test(path) &&
      !path.endsWith("/build-id.ts") &&
      !path.endsWith(".test.ts")
    )
      sourceFiles.push(path);
  }
}
collectSources("sdk/src");
collectSources("frontend");
const identity = createHash("sha256");
for (const path of sourceFiles.sort())
  identity.update(path + "\0").update(readFileSync(path));
writeFileSync(
  "sdk/src/build-id.ts",
  `export const BUILD_ID = "${identity.digest("hex")}";\n`,
);
await build({
  configFile: false,
  build: {
    lib: {
      entry: "sdk/src/index.ts",
      name: "InteractiveRender",
      formats: ["es", "iife"],
      fileName: (f) =>
        f === "es" ? "interactive-render.js" : "interactive-render.global.js",
    },
    outDir: "sdk/dist",
    emptyOutDir: true,
  },
});
execFileSync(
  "node",
  ["node_modules/typescript/bin/tsc", "-p", "sdk/tsconfig.json"],
  { stdio: "inherit" },
);
const notice =
  "/*!\nInteractive Render, MIT.\nCopyright (c) 2026 Interactive Render contributors.\nAdapted algorithms: Holo Card\n" +
  readFileSync("third_party/holo-card-LICENSE", "utf8") +
  "*/\n";
const fflateNotice =
  "/*! fflate, MIT.\n" +
  readFileSync("third_party/fflate-LICENSE", "utf8") +
  "*/\n";
function license(dir) {
  for (const f of readdirSync(dir, { withFileTypes: true })) {
    const path = dir + "/" + f.name;
    if (f.isDirectory()) license(path);
    else if (path.endsWith(".js"))
      writeFileSync(
        path,
        notice +
          (path.includes("/viewer/") ? fflateNotice : "") +
          readFileSync(path, "utf8"),
      );
  }
}
license("sdk/dist");
if (process.argv.includes("--sdk-only")) process.exit(0);
await build({
  configFile: false,
  build: {
    lib: {
      entry: "frontend/comfyui/preview.ts",
      formats: ["es"],
      fileName: () => "preview.js",
    },
    outDir: "web/comfyui",
    emptyOutDir: true,
    rollupOptions: { external: ["/scripts/app.js"] },
  },
});

await build({
  configFile: false,
  build: {
    lib: {
      entry: "frontend/viewer/viewer.ts",
      name: "InteractiveRenderViewer",
      formats: ["es", "iife"],
      fileName: (f) => (f === "es" ? "viewer.js" : "viewer.global.js"),
    },
    outDir: "web/viewer",
    emptyOutDir: true,
  },
});
const viewer = readFileSync("web/viewer/viewer.global.js", "utf8");
const viewerHtml = readFileSync("frontend/viewer/index.html", "utf8").replace(
  /<script type="module">import \{openPackage\} from '\.\/viewer.js';/,
  () =>
    "<script>" +
    viewer.replaceAll("</script", "<\\/script") +
    "</script><script>const {openPackage}=InteractiveRenderViewer;",
);
writeFileSync(
  "web/viewer/index.html",
  viewerHtml.replace("<script>", () => "<script>" + notice + fflateNotice),
);
unlinkSync("web/viewer/viewer.global.js");
await build({
  configFile: false,
  build: {
    lib: {
      entry: "frontend/viewer/embedded.ts",
      name: "InteractiveRenderHost",
      formats: ["iife"],
      fileName: () => "host.global.js",
    },
    outDir: "web/lib",
    emptyOutDir: true,
  },
});

license("web");
