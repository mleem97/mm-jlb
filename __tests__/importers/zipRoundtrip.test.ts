import { describe, expect, it, vi } from "vitest";
import { exportAsZip } from "@/lib/export/zipExport";
import { importFromZip } from "@/lib/importers/zipImporter";
import { ZIP_LIMITS } from "@/lib/importers/zipLimits";
import { createInitialState } from "@/store/initialState";
import type { AttachmentRecord } from "@/lib/db/applicationDb";
import type { Attachment } from "@/types/attachment";

vi.mock("@/lib/db/applicationDb", () => ({ applicationDb: { attachments: {} } }));

async function fileFromBlob(blob: Blob): Promise<File> {
  const buffer = await new Promise<ArrayBuffer>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => { reject(new Error("Could not read the exported ZIP archive", { cause: reader.error })); };
    reader.onload = () => {
      if (reader.result instanceof ArrayBuffer) resolve(reader.result);
      else reject(new Error("Missing binary file content"));
    };
    reader.readAsArrayBuffer(blob);
  });
  const file = new File([buffer], "backup.zip", { type: "application/zip" });
  // jsdom omits Blob.arrayBuffer; the browser method returns these same bytes.
  file.arrayBuffer = () => Promise.resolve(buffer);
  return file;
}

function metadata(id: string, fileName: string, blob: Blob): Attachment {
  return { id, fileName, fileType: fileName.endsWith(".webp") ? "image" : "pdf", fileSize: blob.size, category: "zertifikat", addedAt: "2026-12-14T12:00:00Z" };
}

function record(attachment: Attachment, blob: Blob): AttachmentRecord {
  return { ...attachment, blob, addedAt: new Date(attachment.addedAt) };
}

describe("ZIP export/import compatibility", () => {
  it("round-trips WebP and its certificate reference", async () => {
    const blob = new Blob(["WEBP fixture"], { type: "image/webp" });
    const attachment = metadata("webp-id", "Zertifikat.webp", blob);
    const state = { ...createInitialState(), attachments: [attachment], certificates: [{ id: "certificate", name: "Zertifikat", issuingOrganization: "IHK", issueDate: "2026-12", attachmentId: attachment.id }] };
    const result = await importFromZip(await fileFromBlob(await exportAsZip(state, [record(attachment, blob)])));
    expect(result.data.attachments).toEqual([expect.objectContaining(attachment)]);
    expect(result.data.certificates?.[0].attachmentId).toBe(attachment.id);
    expect(result.attachmentFiles[0]).toMatchObject({ name: attachment.fileName, type: "image", blob: expect.objectContaining({ type: "image/webp", size: blob.size }) });
  });

  it("round-trips the full 50 MiB attachment quota plus application metadata", async () => {
    const blob = new Blob([new Uint8Array(ZIP_LIMITS.attachmentBytes)], { type: "application/pdf" });
    const attachments = Array.from({ length: 5 }, (_, index) => metadata(`file-${index}`, `file-${index}.pdf`, blob));
    const state = { ...createInitialState(), attachments };
    const zip = await exportAsZip(state, attachments.map((attachment) => record(attachment, blob)));
    expect(zip.size).toBeGreaterThan(ZIP_LIMITS.attachmentsBytes);
    expect(zip.size).toBeLessThan(ZIP_LIMITS.archiveBytes);
    const result = await importFromZip(await fileFromBlob(zip));
    expect(result.attachmentFiles).toHaveLength(5);
    expect(result.attachmentFiles.reduce((sum, file) => sum + file.blob.size, 0)).toBe(ZIP_LIMITS.attachmentsBytes);
    expect(result.data.personalData).toEqual(state.personalData);
  }, 15_000);
});
