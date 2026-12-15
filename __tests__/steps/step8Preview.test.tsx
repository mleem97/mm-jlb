import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Attachment } from "@/types/attachment";

const mocks = vi.hoisted(() => ({ get: vi.fn(), translate: (key: string) => key }));
vi.mock("@/lib/db/applicationDb", () => ({ applicationDb: { attachments: { get: mocks.get } } }));
vi.mock("@/i18n/client", () => ({ useTranslations: () => mocks.translate }));
vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));

import { useAttachmentPreview } from "@/app/(builder)/phases/steps/attachments/useAttachmentPreview";

const attachment: Attachment = { id: "photo", fileName: "photo.png", fileType: "image", fileSize: 10, category: "sonstiges", addedAt: "2026-01-01" };
const createUrl = vi.fn();
const revokeUrl = vi.fn();
const NativeURL = globalThis.URL;

beforeEach(() => {
  vi.clearAllMocks();
  createUrl.mockReset();
  revokeUrl.mockReset();
  vi.stubGlobal("URL", class extends NativeURL {
    static createObjectURL = createUrl;
    static revokeObjectURL = revokeUrl;
  });
  createUrl.mockReturnValueOnce("blob:first").mockReturnValueOnce("blob:second");
  mocks.get.mockResolvedValue({ blob: new Blob(["image"]) });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("attachment preview URL ownership", () => {
  it("revokes the previous image when replaced and the current image when closed", async () => {
    const { result } = renderHook(useAttachmentPreview);
    await act(async () => { await result.current.handlePreview(attachment); });
    expect(result.current.previewUrl).toBe("blob:first");
    await act(async () => { await result.current.handlePreview(attachment); });
    expect(revokeUrl).toHaveBeenCalledWith("blob:first");
    act(() => { result.current.closePreview(); });
    expect(revokeUrl).toHaveBeenCalledWith("blob:second");
    expect(result.current.previewUrl).toBeNull();
  });

  it("releases image blobs on unmount", async () => {
    const { result, unmount } = renderHook(useAttachmentPreview);
    await act(async () => { await result.current.handlePreview(attachment); });
    unmount();
    expect(revokeUrl).toHaveBeenCalledWith("blob:first");
  });

  it("does not create URLs for database reads that finish after unmount", async () => {
    let finishRead: (value: { blob: Blob }) => void = () => undefined;
    mocks.get.mockReturnValueOnce(new Promise((resolve) => { finishRead = resolve; }));
    const { result, unmount } = renderHook(useAttachmentPreview);
    const operation = result.current.handlePreview(attachment);
    unmount();
    finishRead({ blob: new Blob(["late image"]) });
    await operation;
    expect(createUrl).not.toHaveBeenCalled();
  });
});
