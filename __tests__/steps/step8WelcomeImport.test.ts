import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ApplicationImportData } from "@/types/import";
import { prepareAttachmentImport, persistImportedAttachments } from "@/app/(builder)/phases/welcome/attachmentImport";

const database = vi.hoisted(() => ({
  bulkPut: vi.fn(),
  transaction: vi.fn(async (_mode: string, _table: unknown, callback: () => Promise<void>) => { await callback(); }),
}));

vi.mock("@/lib/db/applicationDb", () => ({
  applicationDb: { attachments: { bulkPut: database.bulkPut }, transaction: database.transaction },
}));

function application(attachments: NonNullable<ApplicationImportData["attachments"]> = []): ApplicationImportData {
  return {
    version: "1.0.0",
    personalData: { firstName: "Test", lastName: "Person", email: "test@example.test", phone: "+49 12345678", address: { street: "Weg 1", zip: "12345", city: "Berlin", country: "Deutschland" } },
    attachments,
    certificates: [{ id: "certificate", name: "Zertifikat", issuingOrganization: "Test", issueDate: "2026-01-01", attachmentId: "saved-id" }],
  };
}

function attachment(id: string, fileName: string) {
  return { id, fileName, fileType: "pdf" as const, fileSize: 1, category: "zertifikat" as const, addedAt: "2026-01-01T00:00:00.000Z" };
}

beforeEach(() => { vi.clearAllMocks(); database.bulkPut.mockResolvedValue(undefined); });

describe("welcome attachment restoration", () => {
  it("restores legacy ZIP blobs under the metadata ID so certificate references stay valid", () => {
    const data = application([attachment("saved-id", "Zertifikat.pdf")]);
    const blob = new Blob(["%PDF-1.7"], { type: "application/pdf" });
    const result = prepareAttachmentImport(data, [{ name: "Zertifikat.pdf", originalPath: "Anlagen/Zertifikat.pdf", blob, type: "pdf" }]);
    expect(result.records[0]).toMatchObject({ id: "saved-id", category: "zertifikat", fileSize: blob.size, blob });
    expect(result.data.certificates?.[0]?.attachmentId).toBe("saved-id");
    expect(result.warnings).toEqual([]);
    expect(data.attachments?.[0]?.fileSize).toBe(1);
  });

  it("uses declared archive paths to restore duplicate filenames without losing either file", () => {
    const first = { ...attachment("one", "Zeugnis.pdf"), archivePath: "Anlagen/one/Zeugnis.pdf" };
    const second = { ...attachment("two", "Zeugnis.pdf"), archivePath: "Anlagen/two/Zeugnis.pdf" };
    const result = prepareAttachmentImport(application([first, second]), [
      { name: "Zeugnis.pdf", originalPath: second.archivePath, blob: new Blob(["second"]), type: "pdf" },
      { name: "Zeugnis.pdf", originalPath: first.archivePath, blob: new Blob(["first"]), type: "pdf" },
    ]);
    expect(result.records.map((record) => record.id)).toEqual(["two", "one"]);
    expect(result.data.attachments).toHaveLength(2);
  });

  it("rejects ambiguous legacy names and duplicate IDs before writing any file", async () => {
    const result = { data: application([attachment("one", "same.pdf"), attachment("two", "same.pdf")]), attachmentFiles: [{ name: "same.pdf", blob: new Blob(["file"]), type: "pdf" }], warnings: [] };
    await expect(persistImportedAttachments(result)).rejects.toThrow("nicht eindeutig");
    expect(database.transaction).not.toHaveBeenCalled();
    expect(() => prepareAttachmentImport(application([attachment("one", "a.pdf"), attachment("one", "b.pdf")]), [])).toThrow("doppelte Anhang-IDs");
  });

  it("retains metadata for missing files and registers extra archive attachments", () => {
    const result = prepareAttachmentImport(application([attachment("saved-id", "missing.pdf")]), [{ name: "extra.pdf", blob: new Blob(["extra"]), type: "pdf" }]);
    expect(result.data.attachments).toHaveLength(2);
    expect(result.data.attachments?.[0]?.id).toBe("saved-id");
    expect(result.records[0]?.id).not.toBe("extra.pdf");
    expect(result.warnings[0]).toContain("missing.pdf");
  });

  it("propagates transaction failures before providing data to the application store", async () => {
    database.bulkPut.mockRejectedValueOnce(new Error("quota exceeded"));
    const result = { data: application([attachment("saved-id", "file.pdf")]), attachmentFiles: [{ name: "file.pdf", blob: new Blob(["file"]), type: "pdf" }], warnings: [] };
    await expect(persistImportedAttachments(result)).rejects.toThrow("quota exceeded");
    expect(database.transaction).toHaveBeenCalledTimes(1);
    expect(database.bulkPut).toHaveBeenCalledWith([expect.objectContaining({ id: "saved-id" })]);
  });
});
