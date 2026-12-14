import { test, expect } from "@playwright/test";
import { seedAppState, navigateTo } from "./fixtures/helpers";

test.describe("Dashboard / Tracker", () => {
  test("should show empty state when no applications tracked", async ({ page }) => {
    await navigateTo(page, "/dashboard");
    await expect(page.getByRole("heading", { level: 1, name: "Noch keine Bewerbungen" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Erste Bewerbung starten", exact: true })).toBeVisible();
  });

  test("should show tracker entries when seeded", async ({ page }) => {
    await seedAppState(page, {
      trackerEntries: [
        {
          id: "test-1",
          companyName: "TechCorp GmbH",
          jobTitle: "Frontend-Entwickler",
          appliedAt: new Date().toISOString(),
          status: "gesendet",
          exportFormat: "pdf",
        },
      ],
    });
    await navigateTo(page, "/dashboard");
    await expect(page.getByRole("heading", { level: 1, name: "Bewerbungsübersicht" })).toBeVisible();
    await expect(page.getByText("TechCorp GmbH", { exact: true })).toBeVisible();
    await expect(page.getByText("Frontend-Entwickler", { exact: true })).toBeVisible();
  });
});
