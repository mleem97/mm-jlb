import { describe, expect, it, vi } from "vitest";
import JSZip from "jszip";
import { createMockState } from "@/__tests__/fixtures/applicationState";
import { exportAsZip, attachmentArchivePath } from "@/lib/export/zipExport";
import type { AttachmentRecord } from "@/lib/db/applicationDb";

vi.mock("@/lib/db/applicationDb", () => ({ applicationDb: { attachments: {} } }));

function fileRecord(id: string, value: string): AttachmentRecord {
  return { id, fileName: "Zeugnis.pdf", fileType: "pdf", fileSize: value.length,
    category: "zeugnis", addedAt: new Date("2026-01-01"), blob: new Blob([value]) };
}
function readBlob(blob: Blob): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => { reject(new Error("Could not read the exported ZIP archive", { cause: reader.error })); };
    reader.onload = () => { if (reader.result instanceof ArrayBuffer) resolve(reader.result); else reject(new Error("No binary result")); };
    reader.readAsArrayBuffer(blob);
  });
}

describe("ZIP backup", () => {
  it("preserves equal filenames in separate ID paths and includes certificate-only files", async () => {
    const first = fileRecord("first", "first file");
    const second = fileRecord("second", "second file");
    const state = createMockState({
      attachments: [{ id: first.id, fileName: first.fileName, fileType: "pdf", fileSize: first.fileSize, category: "zeugnis", addedAt: first.addedAt.toISOString() }],
      certificates: [{ id: "certificate", name: "Zertifikat", issuingOrganization: "IHK", issueDate: "2026-01", attachmentId: second.id }],
    });
    const archive = await JSZip.loadAsync(await readBlob(await exportAsZip(state, [first, second])));
    const jsonFile = archive.file("bewerbung.json");
    expect(jsonFile).not.toBeNull();
    const metadata = JSON.parse(await jsonFile?.async("string") ?? "{}");
    expect(metadata.attachments).toHaveLength(2);
    expect(metadata.certificates[0].attachmentId).toBe("second");
    expect(metadata.attachments.map((item: { archivePath: string }) => item.archivePath)).toEqual([
      "Anlagen/first/Zeugnis.pdf", "Anlagen/second/Zeugnis.pdf",
    ]);
    expect(await archive.file("Anlagen/first/Zeugnis.pdf")?.async("string")).toBe("first file");
    expect(await archive.file("Anlagen/second/Zeugnis.pdf")?.async("string")).toBe("second file");
  });
  it("reports missing files instead of producing an incomplete backup", async () => {
    const state = createMockState({ attachments: [{ id: "missing", fileName: "missing.pdf", fileType: "pdf", fileSize: 1, category: "zeugnis", addedAt: new Date().toISOString() }] });
    await expect(exportAsZip(state, [])).rejects.toThrow("fehlt");
  });
  it("does not export unreferenced files from an earlier application", async () => {
    const archive = await JSZip.loadAsync(await readBlob(await exportAsZip(createMockState(), [fileRecord("old", "private")])));
    expect(archive.file(/\.pdf$/)).toHaveLength(0);
  });
  it("normalizes separators and dot IDs inside the archive", () => {
    expect(attachmentArchivePath("..", "../../secret.pdf")).toBe("Anlagen/%2E%2E/secret.pdf");
    expect(attachmentArchivePath("a/b", "C:\\folder\\secret.pdf")).toBe("Anlagen/a%2Fb/secret.pdf");
  });
  it("keeps directory entries out of the 200-entry import budget", async () => {
    const records = Array.from({ length: 199 }, (_, index) => fileRecord(`file-${index}`, "data"));
    const attachments = records.map((record) => ({ id: record.id, fileName: record.fileName,
      fileType: "pdf" as const, fileSize: record.fileSize, category: "zeugnis" as const, addedAt: record.addedAt.toISOString() }));
    const state = createMockState({ attachments });
    const archive = await JSZip.loadAsync(await readBlob(await exportAsZip(state, records)));
    expect(Object.keys(archive.files)).toHaveLength(200);
    const extra = fileRecord("extra", "data");
    state.attachments.push({ ...attachments[0], id: extra.id });
    await expect(exportAsZip(state, [...records, extra])).rejects.toThrow("199 Anhänge");
  });
  it("rejects unsafe metadata before producing an unreadable backup", async () => {
    expect(() => attachmentArchivePath("", "file.pdf")).toThrow("ID");
    expect(() => attachmentArchivePath("x".repeat(1024), "file.pdf")).toThrow("Dateipfad");
    const state = createMockState({ applicationName: "x".repeat(2 * 1024 * 1024) });
    await expect(exportAsZip(state, [])).rejects.toThrow("2 MiB");
  });

});
