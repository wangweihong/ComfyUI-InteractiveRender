import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";
export default defineConfig({
  root: fileURLToPath(new URL("..", import.meta.url)),
  test: { include: ["sdk/tests/scene.test.ts", "sdk/tests/sequence.test.ts"] },
});
