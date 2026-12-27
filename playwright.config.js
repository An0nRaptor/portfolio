import { defineConfig, devices } from "@playwright/test";

// Tests run against the built site (npm run build first). Locally they use the
// installed Edge, so there is no browser to download; CI installs Chromium.
const channel = process.env.CI ? undefined : "msedge";

export default defineConfig({
    testDir: "tests",
    forbidOnly: !!process.env.CI,
    workers: 2,
    reporter: "list",
    use: { baseURL: "http://localhost:4173", channel },
    projects: [
        { name: "desktop", use: { ...devices["Desktop Chrome"], channel } },
        { name: "phone", use: { ...devices["Pixel 7"], channel } }
    ],
    webServer: {
        command: "npm run preview -- --port 4173 --strictPort",
        url: "http://localhost:4173",
        reuseExistingServer: false
    }
});
