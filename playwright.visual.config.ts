import { defineConfig } from "@playwright/test";
import base from "./playwright.config";

export default defineConfig({
  ...base,
  testDir: "tests/visual",
  testMatch: "visual.spec.ts",
  timeout: 180000,
  use: {
    headless: true,
    viewport: { width: 1400, height: 2100 },
    deviceScaleFactor: 1,
  },
  webServer: {
    command: "python3 -m http.server 8800 --bind 127.0.0.1",
    url: "http://127.0.0.1:8800",
    reuseExistingServer: false,
  },
});
