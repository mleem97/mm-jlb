import { test, expect } from "@playwright/test";
import { navigateTo } from "./fixtures/helpers";

test.describe("Navigation & Info Pages", () => {
  const infoPages = [
    { path: "/about", heading: "Über Job Letter Builder" },
    { path: "/faq", heading: "FAQ & Hilfe" },
    { path: "/datenschutz", heading: "Datenschutzerklärung" },
    { path: "/impressum", heading: "Impressum" },
    { path: "/agb", heading: "Allgemeine Geschäftsbedingungen" },
  ];

  for (const { path, heading } of infoPages) {
    test(`should load ${path}`, async ({ page }) => {
      await navigateTo(page, path);
      await expect(page.getByRole("heading", { level: 1, name: heading, exact: true })).toBeVisible();
    });
  }

  test("should have working keyboard navigation", async ({ page }) => {
    await navigateTo(page, "/");
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("navigation").getByRole("link", { name: "Job Letter Builder", exact: true }),
    ).toBeFocused();
  });
});
