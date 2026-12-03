import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;
// Test the exact build GitHub Pages serves: the static export at the domain root.
const SITE_URL = "https://minhnguyen3001.github.io";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}/` },
  projects: [
    // Full Chromium (not the headless shell) so the built-in PDF viewer exists, as in real Chrome.
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: "chromium", viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npm run build && npx serve out -l ${PORT} --no-clipboard`,
    env: { NEXT_PUBLIC_SITE_URL: SITE_URL },
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
  },
});
