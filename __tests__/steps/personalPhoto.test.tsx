import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, renderHook } from "@testing-library/react";
import { readPhotoDataUrl, usePersonalPhoto } from "@/app/(builder)/phases/steps/personal-data/use-personal-photo";

const { photoStore, toast, compressImage } = vi.hoisted(() => ({
  photoStore: { personalData: { photo: "existing-photo" }, setPersonalData: vi.fn() },
  toast: { success: vi.fn(), error: vi.fn(), info: vi.fn() },
  compressImage: vi.fn(),
}));
vi.mock("@/store/applicationStore", () => ({ useApplicationStore: () => photoStore }));
vi.mock("@/i18n/client", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("sonner", () => ({ toast }));
vi.mock("@/lib/utils/imageCompression", () => ({ compressImage }));

function installReader(outcome: "success" | "error" | "abort" | "invalid") {
  vi.stubGlobal("FileReader", class {
    result: string | ArrayBuffer = outcome === "invalid" ? new ArrayBuffer(1) : "data:image/png;base64,photo";
    error = new DOMException("read failed");
    onload: (() => void) | null = null;
    onerror: (() => void) | null = null;
    onabort: (() => void) | null = null;
    readAsDataURL() {
      if (outcome === "error") this.onerror?.();
      else if (outcome === "abort") this.onabort?.();
      else this.onload?.();
    }
  });
}

beforeEach(() => { vi.clearAllMocks(); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("photo read and crop errors", () => {
  it.each(["error", "abort", "invalid"] as const)("rejects the %s FileReader result instead of leaving a pending operation", async (outcome) => {
    installReader(outcome);
    await expect(readPhotoDataUrl(new File(["photo"], "photo.png"))).rejects.toMatchObject({ message: expect.any(String) });
  });

  it("opens the crop dialog only after a successful photo read", async () => {
    installReader("error");
    const { result } = renderHook(usePersonalPhoto);
    await act(async () => { await result.current.upload(new File(["photo"], "photo.png")); });
    expect(result.current.cropOpen).toBe(false);
    expect(toast.error).toHaveBeenCalledWith("error");
    installReader("success");
    await act(async () => { await result.current.upload(new File(["photo"], "photo.png")); });
    expect(result.current.cropOpen).toBe(true);
    expect(result.current.rawPhoto).toBe("data:image/png;base64,photo");
  });

  it("checks a failed crop response before compression and preserves the existing photo", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("unavailable", { status: 500 })));
    const { result } = renderHook(usePersonalPhoto);
    await act(async () => { await result.current.crop("blob:cropped-photo"); });
    expect(compressImage).not.toHaveBeenCalled();
    expect(photoStore.setPersonalData).not.toHaveBeenCalled();
    expect(toast.error).toHaveBeenCalledWith("error");
    expect(toast.success).not.toHaveBeenCalled();
  });
});
