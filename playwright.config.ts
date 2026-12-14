import { defineConfig, devices } from "@playwright/test";

const production = !!process.env.CI || process.env.PLAYWRIGHT_PRODUCTION === "1";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [["html", { open: "never" }]],
  use: {
    baseURL: "http://127.0.0.1:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: production ? "pnpm start" : "pnpm dev --hostname 127.0.0.1",
    url: "http://127.0.0.1:3000",
    env: { HOSTNAME: "127.0.0.1", PORT: "3000", NEXT_TELEMETRY_DISABLED: "1" },
    reuseExistingServer: !production,
    timeout: 120_000,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"] },
    },
  ],
});
