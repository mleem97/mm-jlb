import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useAIConfig } from "@/lib/ai/config";

beforeEach(() => {
  window.localStorage.clear();
  window.dispatchEvent(new StorageEvent("storage", { key: null }));
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("shared AI settings", () => {
  it("keeps existing stored credentials and settings across the upgrade", () => {
    window.localStorage.setItem("jlb:ai:provider", "ollama");
    window.localStorage.setItem("jlb:ai:model", "llama3.1");
    window.localStorage.setItem("jlb:ai:apiKey", "saved-key");
    window.localStorage.setItem("jlb:ai:baseURL", "http://ollama:11434/v1");
    const { result } = renderHook(() => useAIConfig());
    expect(result.current.config).toEqual({
      provider: "ollama", model: "llama3.1", apiKey: "saved-key", baseURL: "http://ollama:11434/v1",
    });
  });

  it("updates independently mounted settings and generation consumers without a reload", () => {
    const settings = renderHook(() => useAIConfig());
    const generation = renderHook(() => useAIConfig());
    act(() => { settings.result.current.updateConfig({ provider: "ollama", baseURL: "http://ollama:11434/v1" }); });
    expect(generation.result.current.config).toEqual(settings.result.current.config);
    expect(generation.result.current.config.provider).toBe("ollama");
    expect(generation.result.current.config.model).toBe("llama3.3");
    act(() => { settings.result.current.updateConfig({ apiKey: "new-key" }); });
    expect(generation.result.current.config.apiKey).toBe("new-key");
  });

  it("observes changes and deletion from another tab", () => {
    const { result } = renderHook(() => useAIConfig());
    act(() => {
      window.localStorage.setItem("jlb:ai:apiKey", "other-tab-key");
      window.dispatchEvent(new StorageEvent("storage", { key: "jlb:ai:apiKey" }));
    });
    expect(result.current.config.apiKey).toBe("other-tab-key");
    act(() => {
      window.localStorage.clear();
      window.dispatchEvent(new StorageEvent("storage", { key: null }));
    });
    expect(result.current.config.apiKey).toBe("");
  });

  it("recovers invalid stored providers instead of crashing the settings dialog", () => {
    window.localStorage.setItem("jlb:ai:provider", "invalid-provider");
    const { result } = renderHook(() => useAIConfig());
    expect(result.current.config.provider).toBe("openai");
    expect(result.current.config.model).toBe("gpt-4o-mini");
  });

  it("shares settings in memory when the browser refuses persistence", () => {
    const first = renderHook(() => useAIConfig());
    const second = renderHook(() => useAIConfig());
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Storage full", "QuotaExceededError");
    });
    act(() => { first.result.current.updateConfig({ apiKey: "session-only-key" }); });
    expect(second.result.current.config.apiKey).toBe("session-only-key");
  });
});
