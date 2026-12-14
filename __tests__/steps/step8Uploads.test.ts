import { describe, expect, it, vi } from "vitest";
import type { Attachment } from "@/types/attachment";
import { MAX_FILE_SIZE, MAX_TOTAL_SIZE } from "@/lib/schemas/attachmentSchema";
import { uploadAttachmentFiles } from "@/app/(builder)/phases/steps/attachments/uploadAttachments";
import { withMapValue, withoutMapKey } from "@/app/(builder)/phases/steps/attachments/immutableMap";

function fileWithSize(name: string, size: number, type = "application/pdf") {
  const file = new File(["%PDF-1.7"], name, { type });
  Object.defineProperty(file, "size", { value: size });
  return file;
}

function uploadHarness() {
  const attachments: Attachment[] = [];
  const dependencies = {
    storage: { put: vi.fn().mockResolvedValue(undefined) },
    getAttachments: () => attachments,
    addAttachment: (attachment: Attachment) => { attachments.push(attachment); },
    progress: vi.fn(), reportError: vi.fn(), reportSuccess: vi.fn(),
  };
  return { attachments, dependencies };
}

describe("attachment uploads", () => {
  it("includes every accepted file in the next cumulative quota check", async () => {
    const { attachments, dependencies } = uploadHarness();
    const files = Array.from({ length: 6 }, (_, index) => fileWithSize(`${index}.pdf`, MAX_FILE_SIZE));
    await uploadAttachmentFiles(files, dependencies);
    expect(attachments).toHaveLength(5);
    expect(attachments.reduce((sum, item) => sum + item.fileSize, 0)).toBe(MAX_TOTAL_SIZE);
    expect(dependencies.storage.put).toHaveBeenCalledTimes(5);
    expect(dependencies.reportError).toHaveBeenCalledWith(files[5], expect.stringContaining("50 MB"));
  });

  it("retains no metadata for a failed database write and continues with subsequent files", async () => {
    const { attachments, dependencies } = uploadHarness();
    dependencies.storage.put.mockRejectedValueOnce(new Error("Disk unavailable"));
    await uploadAttachmentFiles([fileWithSize("failed.pdf", 100), fileWithSize("kept.pdf", 100)], dependencies);
    expect(attachments.map((item) => item.fileName)).toEqual(["kept.pdf"]);
    expect(dependencies.reportError).toHaveBeenCalledTimes(1);
    expect(dependencies.progress.mock.calls.filter(([, value]) => value === null)).toHaveLength(2);
    expect(dependencies.reportSuccess).toHaveBeenCalledTimes(1);
  });

  it("rejects unsupported files before touching persistent storage", async () => {
    const { dependencies } = uploadHarness();
    await uploadAttachmentFiles([fileWithSize("payload.html", 100, "text/html")], dependencies);
    expect(dependencies.storage.put).not.toHaveBeenCalled();
    expect(dependencies.reportError).toHaveBeenCalledTimes(1);
  });
});

describe("attachment draft maps", () => {
  it("treats prototype-looking IDs as data and leaves earlier state intact", () => {
    const original = new Map([["keep", "Visible title"]]);
    const edited = withMapValue(withMapValue(original, "__proto__", ""), "constructor", "Title");
    expect(original.has("__proto__")).toBe(false);
    expect(edited.get("__proto__")).toBe("");
    const removed = withoutMapKey(edited, "constructor");
    expect(edited.get("constructor")).toBe("Title");
    expect(removed.has("constructor")).toBe(false);
    expect(removed.get("keep")).toBe("Visible title");
  });
});
