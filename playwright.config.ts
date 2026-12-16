import { defineConfig, devices } from "playwright/test";

const baseURL = "http://localhost:4180";

// Tests the built site, so run `npm run build` first
export default defineConfig({
  testDir: "tests",
  forbidOnly: !!process.env.CI,
  use: { baseURL },
  projects: [
    { name: "Chrome", use: devices["Desktop Chrome"] },
    { name: "Safari", use: devices["Desktop Safari"] },
    { name: "iPhone", use: devices["iPhone 15"] },
  ],
  webServer: {
    command: "npx vite preview --outDir out --port 4180 --strictPort",
    url: baseURL,
  },
});
