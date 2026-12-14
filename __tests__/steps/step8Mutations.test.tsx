import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  delete: vi.fn(), update: vi.fn(), removeAttachment: vi.fn(), updateAttachment: vi.fn(),
  error: vi.fn(), translate: (key: string) => key,
}));
vi.mock("@/lib/db/applicationDb", () => ({ applicationDb: { attachments: { delete: mocks.delete, update: mocks.update } } }));
vi.mock("@/store/applicationStore", () => ({ useApplicationStore: () => ({
  attachments: [], lastSaved: null, addAttachment: vi.fn(), reorderAttachments: vi.fn(),
  removeAttachment: mocks.removeAttachment, updateAttachment: mocks.updateAttachment,
}) }));
vi.mock("@/i18n/client", () => ({ useTranslations: () => mocks.translate }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: mocks.error } }));

import { useAttachmentManager } from "@/app/(builder)/phases/steps/attachments/useAttachmentManager";

beforeEach(() => { vi.clearAllMocks(); });
afterEach(cleanup);

describe("attachment database failures", () => {
  it("keeps metadata and the confirmation dialog when deleting the stored file fails", async () => {
    mocks.delete.mockRejectedValueOnce(new Error("Disk unavailable"));
    const { result } = renderHook(useAttachmentManager);
    act(() => { result.current.setDeleteId("attachment-id"); });
    await act(async () => { await result.current.handleDelete("attachment-id"); });
    expect(mocks.removeAttachment).not.toHaveBeenCalled();
    expect(result.current.deleteId).toBe("attachment-id");
    expect(mocks.error).toHaveBeenCalledWith("deleteFailed");
  });

  it("does not persist a category change when the attachment blob is missing", async () => {
    mocks.update.mockResolvedValueOnce(0);
    const { result } = renderHook(useAttachmentManager);
    await act(async () => { await result.current.handleCategoryChange("missing-id", "zeugnis"); });
    expect(mocks.updateAttachment).not.toHaveBeenCalled();
    expect(mocks.error).toHaveBeenCalledWith("categoryUpdateFailed");
  });
});
