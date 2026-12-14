import { test, expect } from "@playwright/test";
import { seedAppState, fillPersonalDataForm, navigateTo } from "./fixtures/helpers";
import { testJobPosting, testWorkExperience } from "./fixtures/test-data";

test.describe("Wizard Flow", () => {
  test("should fill personal data and navigate to next step", async ({ page }) => {
    await navigateTo(page, "/intro");
    await page.getByRole("button", { name: "Neu starten", exact: true }).click();
    await expect(page).toHaveURL(/\/phases\/persoenliche-daten$/);

    await fillPersonalDataForm(page);

    const nextButton = page.getByRole("button", { name: "Weiter", exact: true });
    await expect(nextButton).toBeEnabled();
    await nextButton.click();

    await expect(page).toHaveURL(/\/phases\/berufserfahrung$/);
    await expect(page.getByText("Schritt 2 von 9: Berufserfahrung", { exact: true })).toBeVisible();
  });

  test("should load step 2 with seeded data", async ({ page }) => {
    await seedAppState(page);
    await navigateTo(page, "/phases/berufserfahrung");

    await expect(page.getByRole("heading", { name: testWorkExperience.jobTitle, exact: true })).toBeVisible();
    await expect(page.getByText(testWorkExperience.company, { exact: true })).toBeVisible();
  });

  test("should load cover letter step with seeded data", async ({ page }) => {
    await seedAppState(page);
    await navigateTo(page, "/phases/anschreiben");

    await expect(page.getByLabel(/^Firmenname\b/)).toHaveValue(testJobPosting.companyName);
    await expect(page.getByLabel(/^Stellentitel\b/)).toHaveValue(testJobPosting.jobTitle);
  });

  test("should load export step with seeded data", async ({ page }) => {
    await seedAppState(page);
    await navigateTo(page, "/phases/export");

    await expect(page.getByRole("heading", { name: "Export-Format wählen", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "PDF herunterladen", exact: true })).toBeVisible();
  });
});
