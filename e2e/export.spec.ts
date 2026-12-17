import { test, expect, type Download } from "@playwright/test";
import { buffer } from "node:stream/consumers";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import { seedAppState, navigateTo } from "./fixtures/helpers";
import { testJobPosting, testPersonalData } from "./fixtures/test-data";

async function downloadBytes(download: Download): Promise<Buffer> {
  const stream = await download.createReadStream();
  if (!stream) throw new Error("The download did not produce a readable file");
  return buffer(stream);
}

test.describe("Export", () => {
  test.beforeEach(async ({ page }) => {
    await seedAppState(page);
  });

  test("should show export format options", async ({ page }) => {
    await navigateTo(page, "/phases/export");

    await expect(page.getByRole("button", { name: "PDF Bewerbungsmappe als PDF", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "ZIP-Backup Privates Backup mit Dateien", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "JSON Daten als JSON sichern", exact: true })).toBeVisible();
  });

  test("should download a valid PDF application", async ({ page }) => {
    await navigateTo(page, "/phases/export");
    await page.getByRole("button", { name: "PDF Bewerbungsmappe als PDF", exact: true }).click();

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "PDF herunterladen", exact: true }).click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toMatch(/\.pdf$/);
    const document = await PDFDocument.load(await downloadBytes(download));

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
    const exported: unknown = JSON.parse((await downloadBytes(download)).toString("utf8"));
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

test("describes ZIP as private and PDF as generated documents only", async ({ page }, testInfo) => {
  await seedAppState(page);
  await navigateTo(page, "/phases/export");
  await page.getByRole("button", { name: "ZIP-Backup Privates Backup mit Dateien", exact: true }).click();
  const backupNotice = page.getByText(/Nicht an Arbeitgeber senden\./);
  await expect(backupNotice).toBeVisible();
  await expect(page.getByRole("checkbox", { name: "Anlagen einschließen" })).toHaveCount(0);
  await backupNotice.evaluate((element) => { element.scrollIntoView({ block: "center" }); });
  await expect.poll(() => backupNotice.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const onTop = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2);
    return onTop !== null && element.contains(onTop);
  })).toBe(true);
  await testInfo.attach("private-zip-backup-preview", {
    body: await page.screenshot({ animations: "disabled" }),
    contentType: "image/png",
  });
  await page.getByRole("button", { name: "PDF Bewerbungsmappe als PDF", exact: true }).click();
  await expect(page.getByText(/Dateien bitte separat anhängen\./)).toBeVisible();
});

test("keeps ZIP private and complete while the PDF contains only generated documents", async ({ page }) => {
  const attachmentId = "fixture-backup";
  const fileName = "Synthetic_Certificate.pdf";
  const note = "synthetic note for a different employer";
  const attachment = await PDFDocument.create();
  attachment.addPage();
  const bytes = await attachment.save();
  const addedAt = "2026-01-02T00:00:00.000Z";
  const metadata = { id: attachmentId, fileName, fileType: "pdf", fileSize: bytes.length, category: "zertifikat", addedAt } as const;

  await seedAppState(page, {
    attachments: [metadata],
    exportConfig: { format: "pdf", pdfMode: "bundle", includeAttachments: false },
    trackerEntries: [{ id: "fixture-tracker", companyName: "Unrelated Example", jobTitle: "Fixture", appliedAt: addedAt, status: "entwurf", notes: note }],
  });
  await navigateTo(page, "/phases/export");
  await page.evaluate(({ metadata: file, bytes: raw }) => new Promise<void>((resolve, reject) => {
    const open = indexedDB.open("jlb-applications", 20);
    open.onerror = () => { reject(new Error("Could not open the fixture database", { cause: open.error })); };
    open.onupgradeneeded = () => {
      const connection = open.result;
      if (!connection.objectStoreNames.contains("applications")) {
        connection.createObjectStore("applications", { keyPath: "id" }).createIndex("updatedAt", "updatedAt");
      }
      if (!connection.objectStoreNames.contains("attachments")) {
        const attachments = connection.createObjectStore("attachments", { keyPath: "id" });
        for (const index of ["fileName", "category", "addedAt"]) attachments.createIndex(index, index);
      }
    };
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction("attachments", "readwrite");
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onabort = () => { db.close(); reject(new Error("Fixture attachment write aborted", { cause: tx.error })); };
      tx.objectStore("attachments").put({ ...file, addedAt: new Date(file.addedAt), blob: new Blob([Uint8Array.from(raw)], { type: "application/pdf" }) });
    };
  }), { metadata, bytes: [...bytes] });

  const checkbox = page.getByRole("checkbox", { name: "Anlagen einschließen" });
  await expect(checkbox).toHaveCount(0);
  await page.getByRole("button", { name: "ZIP-Backup Privates Backup mit Dateien", exact: true }).click();
  await expect(checkbox).toHaveCount(0);
  await expect(page.getByText(/Nicht an Arbeitgeber senden\./)).toBeVisible();

  const backupEvent = page.waitForEvent("download");
  await page.getByRole("button", { name: "ZIP-Backup herunterladen", exact: true }).click();
  const backup = await JSZip.loadAsync(await downloadBytes(await backupEvent));
  const savedFile = backup.file(`Anlagen/${attachmentId}/${fileName}`);
  const manifest = backup.file("bewerbung.json");
  if (!savedFile || !manifest) throw new Error("Backup manifest or attachment missing");
  expect(await savedFile.async("uint8array")).toEqual(bytes);
  expect(await manifest.async("string")).toContain(note);
  expect(Object.keys(backup.files)).toHaveLength(2);

  await page.getByRole("button", { name: "PDF Bewerbungsmappe als PDF", exact: true }).click();
  await expect(checkbox).toHaveCount(0);
  await expect(page.getByText(/Dateien bitte separat anhängen\./)).toBeVisible();
  const pdfEvent = page.waitForEvent("download");
  await page.getByRole("button", { name: "PDF herunterladen", exact: true }).click();
  const pdf = await PDFDocument.load(await downloadBytes(await pdfEvent));
  expect(pdf.getPageCount()).toBe(1);
});
