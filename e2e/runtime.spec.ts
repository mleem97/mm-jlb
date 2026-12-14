import { test, expect } from "@playwright/test";
import { navigateTo } from "./fixtures/helpers";

const production = !!process.env.CI || process.env.PLAYWRIGHT_PRODUCTION === "1";

test.describe("Production runtime", () => {
  test.skip(!production, "Service workers are intentionally disabled during development.");

  test("serves live health and a revalidated root-scoped service worker", async ({ request }) => {
    const health = await request.get("/api/health");
    expect(health.ok()).toBe(true);
    expect(health.headers()["cache-control"]).toContain("no-store");
    expect(await health.json()).toMatchObject({ status: "ok", service: "job-letter-builder" });

    const worker = await request.get("/serwist/sw.js");
    expect(worker.ok()).toBe(true);
    expect(worker.headers()["content-type"]).toContain("javascript");
    expect(worker.headers()["service-worker-allowed"]).toBe("/");
    expect(worker.headers()["cache-control"]).toContain("max-age=0");
    expect(await worker.text()).toContain("/offline");
  });

  test("renders without runtime errors and provides the offline fallback", async ({ page, context }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await navigateTo(page, "/");
    await expect(page.getByRole("link", { name: "Kostenlos starten", exact: true })).toBeVisible();
    await testInfo.attach("production-landing", {
      body: await page.screenshot(),
      contentType: "image/png",
    });

    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
    });
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    expect(errors).toEqual([]);

    await context.setOffline(true);
    try {
      await page.goto("/never-cached-offline-check", { waitUntil: "domcontentloaded" });
      await expect(page.getByRole("heading", { name: "Du bist offline", exact: true })).toBeVisible();
    } finally {
      await context.setOffline(false);
    }
  });
});
