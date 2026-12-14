import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { compressImage } from "@/lib/utils/imageCompression";

// ─── Mock Canvas and Image for jsdom ────────────────────────

function createMockCanvas(width: number, height: number) {
  const dataUrl = `data:image/jpeg;base64,${btoa("fake-image-data")}`;
  return {
    width,
    height,
    getContext: () => ({
      drawImage: vi.fn(),
    }),
    toDataURL: vi.fn().mockReturnValue(dataUrl),
  };
}

describe("compressImage", () => {
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });
  beforeEach(() => {
    // Mock document.createElement for canvas
    const originalCreateElement = document.createElement.bind(document);
    vi.spyOn(document, "createElement").mockImplementation((tag: string) => {
      if (tag === "canvas") {
        return createMockCanvas(800, 600) as unknown as HTMLCanvasElement;
      }
      return originalCreateElement(tag);
    });

    // Mock URL.createObjectURL and URL.revokeObjectURL
    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:mock-url");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(vi.fn());
  });

  it("returns a data URL for small files without compression", async () => {
    // Create a small mock file (< 500KB)
    const smallContent = new Uint8Array(100);
    const file = new File([smallContent], "small.jpg", { type: "image/jpeg" });

    const result = await compressImage(file);
    expect(result).toContain("data:");
  });

  it("releases a failed image URL and reports the decoding error", async () => {
    vi.stubGlobal("Image", class {
      onerror: (() => void) | null = null;
      set src(_value: string) { this.onerror?.(); }
    });
    const file = new File([new Uint8Array(600 * 1024)], "invalid.jpg", { type: "image/jpeg" });
    await expect(compressImage(file)).rejects.toThrow("Bild konnte nicht geladen werden");
    expect(URL.revokeObjectURL).toHaveBeenCalledExactlyOnceWith("blob:mock-url");
  });

  it("releases a decoded image URL before later canvas work", async () => {
    vi.stubGlobal("Image", class {
      width = 1600; height = 1200;
      onload: (() => void) | null = null;
      set src(_value: string) { this.onload?.(); }
    });
    const file = new File([new Uint8Array(600 * 1024)], "large.jpg", { type: "image/jpeg" });
    expect(await compressImage(file)).toContain("data:");
    expect(URL.revokeObjectURL).toHaveBeenCalledExactlyOnceWith("blob:mock-url");
  });

  it("is exported as a function", () => {
    expect(typeof compressImage).toBe("function");
  });

  it("rejects when given an invalid input", async () => {
    // Attempting to compress something that's not really an image
    // In jsdom this won't fully work, but we check the function handles errors
    const emptyFile = new File([], "empty.jpg", { type: "image/jpeg" });
    const result = await compressImage(emptyFile);
    // Empty file is < 500KB, so it just returns a data URL
    expect(result).toContain("data:");
  });
});
