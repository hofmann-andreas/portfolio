import { defineConfig, devices } from "@playwright/test";

const PORT = 3200;
const baseURL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    {
      name: "phone",
      use: {
        ...devices["iPhone 15"],
        // WebKit needs 140 MB of system packages on GitHub's Linux machines, and that download
        // can stall. There, the phone size is tested in Chromium.
        ...(process.env.CI ? { browserName: "chromium" as const } : {}),
      },
    },
  ],
  webServer: {
    command: `pnpm build && pnpm start --port ${PORT}`,
    url: baseURL,
    timeout: 120_000,
    // An already running server could have the real password, see below.
    reuseExistingServer: false,
    // Overrides .env.local, so no test can ever send a real email.
    env: { SMTP_PASSWORD: "" },
  },
});
