import { defineConfig } from "vitest/config";
export default defineConfig({
  test: { include: ["sdk/tests/**/*.test.ts", "frontend/**/*.test.ts"] },
});
