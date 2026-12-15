// @vitest-environment node
import JSZip from "jszip";
import { describe, expect, it } from "vitest";
import { importFromZip } from "@/lib/importers/zipImporter";
import { ZIP_LIMITS, validateZipDirectory } from "@/lib/importers/zipLimits";
import { readZipEntry } from "@/lib/importers/zipStream";
import { createInitialState } from "@/store/initialState";

const draft = { version: "1.0.0", personalData: createInitialState().personalData, jobPosting: null, coverLetter: null, coverLetterMeta: null };

async function zipFile(zip: JSZip): Promise<File> {
  const bytes = await zip.generateAsync({ type: "uint8array", compression: "DEFLATE" });
  return new File([new Uint8Array(bytes)], "test.zip", { type: "application/zip" });
}

describe("bounded ZIP imports", () => {
  it("imports a draft and preserves full attachment paths, IDs and categories", async () => {
    const metadata = { id: "a1", fileName: "Zertifikat.pdf", fileType: "pdf", fileSize: 3, category: "zertifikat", addedAt: "2026-12-14", archivePath: "Anlagen/a1/Zertifikat.pdf" };
    const zip = new JSZip().file("bewerbung.json", JSON.stringify({ ...draft, attachments: [metadata] }));
    zip.file(metadata.archivePath, "PDF");
    const result = await importFromZip(await zipFile(zip));
    expect(result.data.attachments).toEqual([metadata]);
    expect(result.attachmentFiles).toHaveLength(1);
    expect(result.attachmentFiles[0]).toMatchObject({ name: "Zertifikat.pdf", originalPath: metadata.archivePath, type: "pdf" });
    expect(await result.attachmentFiles[0].blob.text()).toBe("PDF");
  });

  it("imports CSV profile data and does not mistake prototype-named files for dispatch", async () => {
    const zip = new JSZip().file("Profile.csv", "First Name,Last Name\nMax,Muster").file("__proto__.csv", "Value\nignored");
    const result = await importFromZip(await zipFile(zip));
    expect(result.data.personalData).toMatchObject({ firstName: "Max", lastName: "Muster" });
    expect(result.attachmentFiles).toEqual([]);
  });

  it.each(["../file.pdf", "/absolute.pdf", "a\\file.pdf"])("rejects unsafe archive names: %s", async (path) => {
    const zip = new JSZip().file("bewerbung.json", JSON.stringify(draft)).file(path, "PDF", { createFolders: false });
    await expect(importFromZip(await zipFile(zip))).rejects.toThrow("unsicheren Dateipfad");
  });

  it("rejects an oversized compressed input before parsing", async () => {
    const file = new File([], "large.zip");
    Object.defineProperty(file, "size", { value: ZIP_LIMITS.archiveBytes + 1 });
    await expect(importFromZip(file)).rejects.toThrow("53 MiB");
  });

  it("rejects too many entries before constructing JSZip objects", async () => {
    const zip = new JSZip();
    for (let index = 0; index <= ZIP_LIMITS.entries; index += 1) zip.file(`${index}.txt`, "");
    await expect(importFromZip(await zipFile(zip))).rejects.toThrow("200 Einträge");
  });

  it("stops a highly compressed JSON entry at the text budget", async () => {
    const zip = new JSZip().file("bewerbung.json", JSON.stringify({ ...draft, padding: "a".repeat(ZIP_LIMITS.textBytes) }));
    await expect(importFromZip(await zipFile(zip))).rejects.toThrow("zulässige Größe");
  });

  it("bounds real streaming output even when directory sizes are false", async () => {
    const zip = new JSZip().file("bewerbung.json", JSON.stringify(draft)).file("large.pdf", new Uint8Array(ZIP_LIMITS.attachmentBytes + 1));
    const bytes = new Uint8Array(await (await zipFile(zip)).arrayBuffer());
    const view = new DataView(bytes.buffer);
    const end = bytes.length - 22;
    let offset = view.getUint32(end + 16, true);
    while (offset < end) {
      view.setUint32(offset + 24, 1, true);
      offset += 46 + view.getUint16(offset + 28, true) + view.getUint16(offset + 30, true) + view.getUint16(offset + 32, true);
    }
    // Keep the JSON size correct, so the forged size applies only to the large attachment.
    const first = view.getUint32(end + 16, true);
    view.setUint32(first + 24, new TextEncoder().encode(JSON.stringify(draft)).length, true);
    await expect(importFromZip(new File([bytes], "forged.zip"))).rejects.toThrow("zulässige Größe");
  });

  it("enforces the shared expanded-byte budget between entries", async () => {
    const entry = new JSZip().file("file.txt", "12345").file("file.txt");
    if (!entry) throw new Error("Fixture entry missing");
    await expect(readZipEntry(entry, 100, { bytes: ZIP_LIMITS.expandedBytes - 4 })).rejects.toThrow("zulässige Größe");
  });

  it("rejects inconsistent directory counts and advertised expansion above 52 MiB", async () => {
    const bytes = new Uint8Array(await (await zipFile(new JSZip().file("a", "x"))).arrayBuffer());
    const view = new DataView(bytes.buffer);
    const end = bytes.length - 22;
    const start = view.getUint32(end + 16, true);
    view.setUint32(start + 24, ZIP_LIMITS.expandedBytes + 1, true);
    expect(() => { validateZipDirectory(bytes); }).toThrow("52 MiB");
    view.setUint32(start + 24, 1, true);
    view.setUint16(end + 8, 0, true); view.setUint16(end + 10, 0, true);
    expect(() => { validateZipDirectory(bytes); }).toThrow("unvollständig");
  });

  it("reports malformed JSON and ambiguous CSV names", async () => {
    await expect(importFromZip(await zipFile(new JSZip().file("bewerbung.json", "{")))).rejects.toThrow("gültiges JSON");
    const zip = new JSZip().file("a/Profile.csv", "First Name\nA").file("b/Profile.csv", "First Name\nB");
    await expect(importFromZip(await zipFile(zip))).rejects.toThrow("Mehrdeutige CSV-Datei");
  });

  it("rejects empty attachment files instead of importing invalid metadata", async () => {
    const zip = new JSZip().file("bewerbung.json", JSON.stringify(draft)).file("empty.pdf", "");
    await expect(importFromZip(await zipFile(zip))).rejects.toThrow("ist leer");
  });

  it("rejects more than 50 MiB of attachments even within the expanded archive budget", async () => {
    const zip = new JSZip().file("bewerbung.json", JSON.stringify(draft));
    const content = new Uint8Array(ZIP_LIMITS.attachmentBytes);
    for (let index = 0; index < 5; index += 1) zip.file(`${index}.pdf`, content);
    zip.file("overflow.pdf", new Uint8Array([1]));
    await expect(importFromZip(await zipFile(zip))).rejects.toThrow("zulässige Größe");
  });
});
