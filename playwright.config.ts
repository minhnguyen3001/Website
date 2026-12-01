import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;
// Test the exact build GitHub Pages serves: static export under the /Website/ sub-path.
const BASE = "/Website";
process.env.NEXT_PUBLIC_BASE_PATH = BASE; // so data imported by the tests resolves the same asset URLs

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}${BASE}/` },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npm run build && rm -rf .pages && mkdir .pages && cp -R out .pages${BASE} && npx serve .pages -l ${PORT} --no-clipboard`,
    env: { NEXT_PUBLIC_BASE_PATH: BASE, NEXT_PUBLIC_SITE_URL: `https://minhnguyen3001.github.io${BASE}` },
    url: `http://localhost:${PORT}${BASE}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
  },
});
