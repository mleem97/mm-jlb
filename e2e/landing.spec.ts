import { test, expect } from "@playwright/test";
import { navigateTo } from "./fixtures/helpers";

test.describe("Landing Page", () => {
  test("should load the landing page", async ({ page }) => {
    await navigateTo(page, "/");
    await expect(page).toHaveTitle(/Job Letter Builder/i);
    await expect(page.getByRole("heading", { level: 1, name: "Professionelle Bewerbungen in Minuten" })).toBeVisible();
  });

  test("should have a CTA button", async ({ page }) => {
    await navigateTo(page, "/");
    const cta = page.getByRole("link", { name: "Kostenlos starten", exact: true });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute("href", "/builder");
  });

  test("should navigate to builder intro", async ({ page }) => {
    await navigateTo(page, "/");
    const cta = page.getByRole("link", { name: "Kostenlos starten", exact: true });
    await cta.click();
    await expect(page).toHaveURL(/\/intro$/);
    await expect(page.getByRole("heading", { level: 1, name: "Willkommen & Auswahl" })).toBeVisible();
  });
});
