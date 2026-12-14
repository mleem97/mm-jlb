import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { PDFDocument } from "pdf-lib";
import { seedAppState, navigateTo } from "./fixtures/helpers";
import { testJobPosting, testPersonalData } from "./fixtures/test-data";

test.describe("Export", () => {
  test.beforeEach(async ({ page }) => {
    await seedAppState(page);
  });

  test("should show export format options", async ({ page }) => {
    await navigateTo(page, "/phases/export");

    await expect(page.getByRole("button", { name: "PDF Bewerbungsmappe als PDF", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "ZIP-Paket Komplettpaket als ZIP", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "JSON Daten als JSON sichern", exact: true })).toBeVisible();
  });

  test("should download a valid PDF application", async ({ page }) => {
    await navigateTo(page, "/phases/export");
    await page.getByRole("button", { name: "PDF Bewerbungsmappe als PDF", exact: true }).click();

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "PDF herunterladen", exact: true }).click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toMatch(/\.pdf$/);
    const filePath = await download.path();
    if (!filePath) throw new Error("The PDF download did not produce a file");
    const document = await PDFDocument.load(await readFile(filePath));

    // The fixture contains one compact CV without a cover letter, cover page or attachments.
    expect(document.getPageCount()).toBe(1);
  });

  test("should select JSON format and download", async ({ page }) => {
    await navigateTo(page, "/phases/export");

    await page.getByRole("button", { name: "JSON Daten als JSON sichern", exact: true }).click();

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "JSON herunterladen", exact: true }).click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toMatch(/\.json$/);
    const filePath = await download.path();
    if (!filePath) throw new Error("The JSON download did not produce a file");
    const exported: unknown = JSON.parse(await readFile(filePath, "utf8"));
    expect(exported).toMatchObject({
      personalData: testPersonalData,
      jobPosting: testJobPosting,
    });
  });

  test("should expand email section", async ({ page }) => {
    await navigateTo(page, "/phases/export");

    await page.getByRole("button", { name: "Per E-Mail senden", exact: true }).click();

    await expect(page.getByPlaceholder("bewerbung@firma.de", { exact: true })).toBeVisible();
    await expect(page.getByPlaceholder("Bewerbung als...", { exact: true })).toHaveValue(
      `Bewerbung als ${testJobPosting.jobTitle} – ${testPersonalData.firstName} ${testPersonalData.lastName}`,
    );
  });
});
