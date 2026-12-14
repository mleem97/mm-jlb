import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useTheme, parseTheme } from "@/hooks/useTheme";
import { useReducedMotion } from "@/hooks/useReducedMotion";

let dark = false;
let reduce = false;
const colorListeners = new Set<() => void>();
const motionListeners = new Set<() => void>();
beforeEach(() => {
  localStorage.clear();
  dark = false; reduce = false;
  vi.stubGlobal("matchMedia", vi.fn((query: string) => {
    const motion = query.includes("reduced-motion");
    const listeners = motion ? motionListeners : colorListeners;
    return { get matches() { return motion ? reduce : dark; }, media: query,
      addEventListener: (_event: string, listener: () => void) => { listeners.add(listener); },
      removeEventListener: (_event: string, listener: () => void) => { listeners.delete(listener); } };
  }));
});
afterEach(() => { cleanup(); colorListeners.clear(); motionListeners.clear(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("browser preferences", () => {
  it.each([null, "invalid", "__proto__", {}, "system"])("normalizes unsupported theme %s", (value) => {
    expect(parseTheme(value)).toBe("system");
  });
  it("follows live system changes until the user chooses an explicit theme", () => {
    const { result } = renderHook(useTheme);
    expect(result.current.resolvedTheme).toBe("light");
    act(() => { dark = true; colorListeners.forEach((listener) => { listener(); }); });
    expect(result.current.resolvedTheme).toBe("dark");
    act(() => { result.current.setTheme("light"); });
    expect(document.documentElement).toHaveClass("light");
    act(() => { dark = true; colorListeners.forEach((listener) => { listener(); }); });
    expect(result.current.resolvedTheme).toBe("light");
  });
  it("applies another tab's changes and handles denied browser storage", () => {
    const { result } = renderHook(useTheme);
    act(() => { localStorage.setItem("jlb-theme", "dark"); window.dispatchEvent(new StorageEvent("storage", { key: "jlb-theme" })); });
    expect(result.current.theme).toBe("dark");
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("denied"); });
    act(() => { result.current.setTheme("light"); });
    expect(result.current.theme).toBe("light");
  });
  it("reacts to reduced-motion preference changes and removes its subscription", () => {
    const { result, unmount } = renderHook(useReducedMotion);
    expect(result.current).toBe(false);
    act(() => { reduce = true; motionListeners.forEach((listener) => { listener(); }); });
    expect(result.current).toBe(true);
    unmount();
    expect(motionListeners.size).toBe(0);
  });
});
