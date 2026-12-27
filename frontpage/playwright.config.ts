import { defineConfig, devices } from "@playwright/test";

/** Set BASE_URL to test a site that is already running, e.g. the published one. */
const baseURL = process.env.BASE_URL ?? "http://localhost:4340";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 4,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "line",
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    { name: "chrome", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "safari", use: { ...devices["Desktop Safari"] } },
    { name: "android", use: { ...devices["Pixel 7"] } },
    { name: "iphone", use: { ...devices["iPhone 15"] } },
  ],
  webServer: process.env.BASE_URL ? undefined : {
    command: "npm run start -- -p 4340",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
