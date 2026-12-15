import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { applicationDb, type AttachmentRecord } from "@/lib/db/applicationDb";
import { useApplicationStore } from "@/store/applicationStore";
import { certificateFileType } from "@/app/(builder)/phases/steps/certificates-projects/attachment-storage";
import { saveCertificateEntry, deleteCertificateEntry } from "@/app/(builder)/phases/steps/certificates-projects/certificate-actions";
import { useCertificateAttachment } from "@/app/(builder)/phases/steps/certificates-projects/use-certificate-attachment";
import { useCertificateEntries } from "@/app/(builder)/phases/steps/certificates-projects/use-certificate-entries";

const { storage, toast } = vi.hoisted(() => ({
  storage: { get: vi.fn(), put: vi.fn(), delete: vi.fn() },
  toast: { success: vi.fn(), error: vi.fn() },
}));
vi.mock("sonner", () => ({ toast }));
vi.mock("@/i18n/client", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/lib/db/applicationDb", () => ({ applicationDb: {
  applications: { put: vi.fn().mockResolvedValue("current") }, attachments: storage,
  transaction: vi.fn(async (_mode: unknown, _table: unknown, operation: () => Promise<unknown>) => operation()),
} }));
vi.mock("zustand/middleware", async (importOriginal) => {
  const actual = await importOriginal<typeof import("zustand/middleware")>();
  return { ...actual, persist: (config: Parameters<typeof actual.persist>[0]) => config };
});

const data = { name: "Cloud", issuingOrganization: "Acme", issueDate: "2024-01", expiryDate: "", credentialId: "", credentialUrl: "" };
const existingRecord: AttachmentRecord = { id: "old-file", fileName: "proof.pdf", fileType: "pdf", fileSize: 5, category: "zertifikat",
  blob: new Blob(["proof"], { type: "application/pdf" }), addedAt: new Date("2024-01-01T12:00:00Z") };

function existingCertificate() {
  useApplicationStore.setState({ certificates: [{ id: "cert", ...data, attachmentId: "old-file" }], attachments: [{
    id: "old-file", fileName: "proof.pdf", fileType: "pdf", fileSize: 5, category: "zertifikat", addedAt: "2024-01-01T12:00:00.000Z",
  }] });
}

beforeEach(() => {
  vi.clearAllMocks();
  storage.get.mockReset().mockResolvedValue(existingRecord);
  storage.put.mockReset().mockResolvedValue("new-file");
  storage.delete.mockReset().mockResolvedValue(undefined);
  useApplicationStore.getState().resetApplication();
});
afterEach(() => { cleanup(); useApplicationStore.getState().resetApplication(); });

describe("certificate attachment consistency", () => {
  it("rejects unsupported MIME types and files above the limit before a write", () => {
    expect(() => certificateFileType(new File(["x"], "code.txt", { type: "text/plain" }))).toThrow("PDF");
    expect(() => certificateFileType(new File(["x"], "prototype", { type: "__proto__" }))).toThrow("PDF");
    const oversized = new File([new Uint8Array(10 * 1024 * 1024 + 1)], "big.pdf", { type: "application/pdf" });
    expect(() => certificateFileType(oversized)).toThrow("10 MB");
    expect(storage.put).not.toHaveBeenCalled();
  });

  it("does not write or delete a file when a form draft is selected, removed, or cancelled", async () => {
    const { result, unmount } = renderHook(() => useCertificateAttachment("old-file"));
    await waitFor(() => { expect(result.current.draft).toMatchObject({ kind: "existing", name: "proof.pdf" }); });
    act(() => { result.current.choose(new File(["new"], "new.pdf", { type: "application/pdf" })); });
    expect(result.current.draft).toMatchObject({ kind: "file" });
    act(() => { result.current.remove(); });
    expect(result.current.draft).toEqual({ kind: "none" });
    unmount();
    expect(storage.put).not.toHaveBeenCalled();
    expect(storage.delete).not.toHaveBeenCalled();
  });

  it("reports a failed attachment read instead of silently ignoring it", async () => {
    storage.get.mockRejectedValueOnce(new Error("IndexedDB unavailable"));
    const { result } = renderHook(() => useCertificateAttachment("old-file"));
    await waitFor(() => { expect(result.current.loadError).toBe(true); });
    expect(toast.error).toHaveBeenCalledWith("Der gespeicherte Anhang konnte nicht geladen werden.");
    expect(result.current.draft).toMatchObject({ kind: "existing", id: "old-file" });
  });

  it("does not let a late attachment-name load overwrite a selected replacement", async () => {
    let resolveRead: ((record: AttachmentRecord) => void) | undefined;
    const pending = new Promise<AttachmentRecord>((resolve) => { resolveRead = resolve; });
    storage.get.mockReturnValueOnce(pending);
    const { result } = renderHook(() => useCertificateAttachment("old-file"));
    const replacement = new File(["new"], "new.pdf", { type: "application/pdf" });
    act(() => { result.current.choose(replacement); });
    await act(async () => {
      resolveRead?.(existingRecord);
      await pending;
    });
    expect(result.current.draft).toEqual({ kind: "file", file: replacement });
  });

  it("rejects an empty replacement before writing or deleting data", async () => {
    existingCertificate();
    const previous = useApplicationStore.getState();
    await expect(saveCertificateEntry({ ...data, name: "Changed" }, "cert", {
      kind: "file", file: new File([], "empty.pdf", { type: "application/pdf" }),
    })).rejects.toThrow("Die Datei ist leer. Bitte wähle eine Datei mit Inhalt.");
    expect(storage.put).not.toHaveBeenCalled();
    expect(storage.delete).not.toHaveBeenCalled();
    expect(applicationDb.applications.put).not.toHaveBeenCalled();
    expect(useApplicationStore.getState().certificates).toBe(previous.certificates);
    expect(useApplicationStore.getState().attachments).toBe(previous.attachments);
  });

  it("keeps the previous certificate and attachment metadata if saving a replacement fails", async () => {
    existingCertificate();
    storage.put.mockRejectedValueOnce(new Error("quota exceeded"));
    const previous = useApplicationStore.getState();
    await expect(saveCertificateEntry({ ...data, name: "Changed" }, "cert", {
      kind: "file", file: new File(["new"], "new.pdf", { type: "application/pdf" }),
    })).rejects.toThrow("quota exceeded");
    expect(useApplicationStore.getState().certificates).toEqual(previous.certificates);
    expect(useApplicationStore.getState().attachments).toEqual(previous.attachments);
    expect(storage.delete).not.toHaveBeenCalled();
  });

  it("only registers a replacement after the transaction completes and removes the old metadata", async () => {
    existingCertificate();
    await saveCertificateEntry({ ...data, name: "Changed" }, "cert", {
      kind: "file", file: new File(["new"], "new.pdf", { type: "application/pdf" }),
    });
    const record = storage.put.mock.calls.at(0)?.at(0);
    expect(applicationDb.transaction).toHaveBeenCalledWith("rw", applicationDb.attachments, expect.any(Function));
    expect(storage.delete).toHaveBeenCalledWith("old-file");
    expect(useApplicationStore.getState().attachments).toEqual([expect.objectContaining({ id: record.id, fileName: "new.pdf", fileType: "pdf" })]);
    expect(useApplicationStore.getState().certificates).toEqual([expect.objectContaining({ id: "cert", name: "Changed", attachmentId: record.id })]);
  });

  it("registers an existing unregistered file when editing and preserves its original timestamp", async () => {
    existingCertificate();
    useApplicationStore.setState({ attachments: [] });
    await saveCertificateEntry(data, "cert", { kind: "existing", id: "old-file", name: "proof.pdf" });
    expect(useApplicationStore.getState().attachments).toEqual([expect.objectContaining({ id: "old-file", addedAt: "2024-01-01T12:00:00.000Z" })]);
    expect(storage.put).not.toHaveBeenCalled();
  });

  it.each([undefined, { ...existingRecord, fileType: "__proto__" }])("rejects missing or invalid saved attachment metadata", async (record) => {
    existingCertificate();
    storage.get.mockResolvedValueOnce(record);
    const previous = useApplicationStore.getState().certificates;
    await expect(saveCertificateEntry({ ...data, name: "Changed" }, "cert", { kind: "existing", id: "old-file", name: "proof.pdf" })).rejects.toThrow();
    expect(useApplicationStore.getState().certificates).toEqual(previous);
  });

  it("keeps the delete dialog and data intact after an IndexedDB deletion failure", async () => {
    existingCertificate();
    storage.delete.mockRejectedValueOnce(new Error("delete blocked"));
    const { result } = renderHook(useCertificateEntries);
    act(() => { result.current.setDeleteId("cert"); });
    await act(async () => { await result.current.remove(); });
    expect(result.current.deleteId).toBe("cert");
    expect(useApplicationStore.getState().certificates).toHaveLength(1);
    expect(useApplicationStore.getState().attachments).toHaveLength(1);
    expect(toast.error).toHaveBeenCalledWith("delete blocked");
    expect(toast.success).not.toHaveBeenCalled();
  });

  it("retains an attachment referenced by another certificate", async () => {
    existingCertificate();
    useApplicationStore.setState({ certificates: [{ id: "cert", ...data, attachmentId: "old-file" }, { id: "second", ...data, attachmentId: "old-file" }] });
    await deleteCertificateEntry("cert");
    expect(storage.delete).not.toHaveBeenCalled();
    expect(useApplicationStore.getState().attachments).toHaveLength(1);
    expect(useApplicationStore.getState().certificates).toEqual([expect.objectContaining({ id: "second" })]);
  });
});
