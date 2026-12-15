import { beforeEach, describe, expect, it, vi } from "vitest";
import { readImportFile } from "@/app/(builder)/phases/welcome/readImportFile";
import { savePdfAttachment } from "@/app/(builder)/phases/welcome/savePdfAttachment";

const database = vi.hoisted(() => ({ put: vi.fn() }));
vi.mock("@/lib/db/applicationDb", () => ({ applicationDb: { attachments: { put: database.put } } }));

beforeEach(() => { vi.clearAllMocks(); database.put.mockResolvedValue(undefined); });

describe("bounded welcome imports", () => {
  it("rejects oversized JSON before reading or parsing its content", async () => {
    const text = vi.fn();
    const file = Object.assign(new File(["{}"], "application.json"), { text });
    Object.defineProperty(file, "size", { value: 2 * 1024 * 1024 + 1 });
    await expect(readImportFile("application", file, vi.fn())).rejects.toThrow("höchstens 2 MB");
    expect(text).not.toHaveBeenCalled();
  });

  it("rejects oversized PDFs before reading their content or touching storage", async () => {
    const file = new File(["%PDF-1.7"], "cv.pdf", { type: "application/pdf" });
    Object.defineProperty(file, "size", { value: 10 * 1024 * 1024 + 1 });
    const slice = vi.spyOn(file, "slice");
    await expect(savePdfAttachment(file, [])).rejects.toThrow("10 MB");
    expect(slice).not.toHaveBeenCalled();
    expect(database.put).not.toHaveBeenCalled();
  });

  it("verifies PDF content and saves the real file under the returned attachment ID", async () => {
    const file = new File(["%PDF-1.7\nCV"], "cv.pdf", { type: "application/pdf" });
    vi.spyOn(file, "slice").mockReturnValue(Object.assign(new Blob(), { text: () => Promise.resolve("%PDF-") }));
    const metadata = await savePdfAttachment(file, []);
    expect(database.put).toHaveBeenCalledWith(expect.objectContaining({ id: metadata.id, blob: file, fileType: "pdf" }));
    expect(metadata.fileSize).toBe(file.size);
    expect(localStorage.getItem("jlb:builder:payload")).toBeNull();
  });

  it("does not accept an unrelated file with a PDF extension", async () => {
    const file = new File(["plain text"], "fake.pdf", { type: "application/pdf" });
    vi.spyOn(file, "slice").mockReturnValue(Object.assign(new Blob(), { text: () => Promise.resolve("plain") }));
    await expect(savePdfAttachment(file, [])).rejects.toThrow("kein gültiges PDF");
    expect(database.put).not.toHaveBeenCalled();
  });
});
