import { test, expect } from "@playwright/test";
import { profile, projects } from "../src/data.js";

const wakeUrl = projects[0].links.wake;
// The HTML is pre-rendered, so it shows before React is listening for clicks
// and keys. useReveal adds this class once every component has mounted.
const ready = page => page.waitForSelector("html.js");

let errors;
let external;

// Nothing leaves the machine: outside requests (Pulse, the FlowSpace ping) get
// an empty answer and are recorded.
test.beforeEach(async ({ page }) => {
    errors = [];
    external = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => m.type() === "error" && errors.push(m.text()));
    await page.route(url => url.hostname !== "localhost", route => {
        external.push(route.request().url());
        return route.fulfill({ status: 200, body: "" });
    });
    await page.goto("/");
    await ready(page);
});

test.afterEach(() => expect(errors).toEqual([]));

test("shows the name and every project, without sideways scroll", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toContainText(profile.name);
    for (const p of projects) {
        await expect(page.locator("#projects").getByRole("heading", { name: p.title })).toBeAttached();
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
});

test("wakes the FlowSpace server once, only near Projects", async ({ page }) => {
    const pings = () => external.filter(u => u === wakeUrl).length;
    await page.waitForTimeout(500);
    expect(pings()).toBe(0);
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await expect.poll(pings).toBe(1);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    expect(pings()).toBe(1);
});

test("theme choice survives a reload", async ({ page }) => {
    const html = page.locator("html");
    await expect(html).not.toHaveClass(/dark/);
    await page.getByRole("button", { name: "Switch to dark theme" }).click();
    await expect(html).toHaveClass(/dark/);
    await page.reload();
    await expect(html).toHaveClass(/dark/);
});

test("project details open and close with Escape", async ({ page }) => {
    const details = page.locator("#projects").getByRole("button", { name: /details/i }).first();
    await details.click();
    const drawer = page.getByRole("dialog");
    await expect(drawer.getByRole("heading", { name: projects[0].title })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(drawer).toHaveCount(0);
});

test("closing details mid-animation logs no error", async ({ page }) => {
    const details = page.locator("#projects").getByRole("button", { name: /details/i }).first();
    await details.scrollIntoViewIfNeeded();
    // Press Escape in the same moment the drawer appears.
    await page.evaluate(() => {
        new MutationObserver((_, observer) => {
            if (!document.querySelector("[aria-labelledby='drawer-title']")) return;
            observer.disconnect();
            setTimeout(() => document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })));
        }).observe(document.body, { childList: true, subtree: true });
    });
    await details.click();
    await page.waitForTimeout(1200);
    await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("command palette opens with Ctrl+K and filters", async ({ page }) => {
    await page.keyboard.press("Control+k");
    const palette = page.getByRole("dialog", { name: "Command palette" });
    await expect(palette).toBeVisible();
    await page.keyboard.type("github");
    await expect(palette.getByRole("option")).toHaveCount(1);
});

test("résumé downloads as a PDF", async ({ request }) => {
    const res = await request.get(profile.resume);
    expect(res.status()).toBe(200);
    expect((await res.body()).subarray(0, 4).toString()).toBe("%PDF");
});

test("the FlowSpace case study opens from its card and leads back", async ({ page }) => {
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.goto("/");
    await page.locator("#projects").getByRole("link", { name: /Case study.*FlowSpace/ }).click();
    await expect(page).toHaveURL(/\/flowspace\/$/);
    await expect(page.getByRole("heading", { level: 1, name: "FlowSpace" })).toBeVisible();
    await expect(page.getByRole("table", { name: "What each role can do" })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    await page.getByRole("link", { name: "All projects" }).first().click();
    await expect(page).toHaveURL(/\/#projects$/);
    expect(errors).toEqual([]);
});
