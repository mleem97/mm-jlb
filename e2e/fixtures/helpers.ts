import { expect, type Page } from "@playwright/test";
import type { ApplicationState } from "@/types/application";
import { buildStorageState, testPersonalData } from "./test-data";

/**
 * Seed localStorage once per test tab, preserving changes across page reloads.
 */
export async function seedAppState(page: Page, overrides?: Partial<ApplicationState>) {
  await page.addInitScript((data: string) => {
    if (window.top !== window || sessionStorage.getItem("jlb:e2e:seeded")) return;
    localStorage.setItem("application-storage", data);
    sessionStorage.setItem("jlb:e2e:seeded", "true");
  }, buildStorageState(overrides));
}

/**
 * Use deterministic preferences and wait for hydrated application controls.
 * These flows do not exercise first-visit privacy consent.
 */
export async function navigateTo(page: Page, path: string) {
  await page.addInitScript(() => {
    if (window.top !== window) return;
    localStorage.setItem("jlb:locale", "de");
    localStorage.setItem("jlb-privacy-accepted", "true");
    localStorage.setItem("jlb-theme", "light");
  });
  await page.goto(path);

  const navigation = page.getByRole("navigation");
  // The server renders the system theme; the stored light theme is read by the client.
  await expect(navigation.getByRole("button", { name: "Helles Design", exact: true })).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Jetzt starten", exact: true })).toBeVisible();
}

/**
 * Fill the personal data form (Step 1).
 */
export async function fillPersonalDataForm(page: Page) {
  await page.getByLabel(/^Vorname\b/).fill(testPersonalData.firstName);
  await page.getByLabel(/^Nachname\b/).fill(testPersonalData.lastName);
  await page.getByLabel(/^E-Mail-Adresse\b/).fill(testPersonalData.email);
  await page.getByLabel(/^Telefonnummer\b/).fill(testPersonalData.phone);
  await page.getByLabel(/^Straße\b/).fill(testPersonalData.address.street);
  await page.getByLabel(/^PLZ\b/).fill(testPersonalData.address.zip);
  await page.getByLabel(/^Stadt\b/).fill(testPersonalData.address.city);
  await page.getByLabel(/^Land\b/).selectOption(testPersonalData.address.country);
}
