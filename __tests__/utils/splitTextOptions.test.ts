import { describe, expect, it, vi } from "vitest";
vi.mock("gsap", () => ({ gsap: { registerPlugin: vi.fn() } }));
vi.mock("gsap/ScrollTrigger", () => ({ ScrollTrigger: {} }));
vi.mock("gsap/SplitText", () => ({ SplitText: {} }));
import { getScrollStart } from "@/lib/animation/splitText";

describe("bounded split-text scroll options", () => {
  it("preserves supported signed margins", () => {
    expect(getScrollStart(0.1, "-100px")).toBe("top 90%-=100px");
    expect(getScrollStart(0.5, "1.5rem")).toBe("top 50%+=1.5rem");
    expect(getScrollStart(0, "0px")).toBe("top 100%");
  });
  it("bounds malformed and very large margins without executing a backtracking search", () => {
    expect(getScrollStart(0.1, "1".repeat(100_000) + "!")).toBe("top 90%");
    expect(getScrollStart(Number.NaN, "bad margin")).toBe("top 90%");
    expect(getScrollStart(5, "0px")).toBe("top 0%");
    expect(getScrollStart(-1, "0px")).toBe("top 100%");
  });
});
