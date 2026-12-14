import { describe, expect, it, vi } from "vitest";
import { getNestedValue, interpolate } from "@/i18n/messages";

describe("translation lookup boundary", () => {
  it("reads own nested text, including an empty translation", () => {
    expect(getNestedValue({ common: { next: "Weiter", empty: "" } }, "common.next")).toBe("Weiter");
    expect(getNestedValue({ common: { empty: "" } }, "common.empty")).toBe("");
    expect(getNestedValue({ common: { count: 0 } }, "common.count")).toBeUndefined();
  });

  it("does not traverse inherited properties or invoke getters", () => {
    const getter = vi.fn(() => "untrusted");
    const messages = Object.create({ inherited: { secret: "untrusted" } });
    Object.defineProperty(messages, "getter", { get: getter });
    expect(getNestedValue(messages, "inherited.secret")).toBeUndefined();
    expect(getNestedValue(messages, "getter")).toBeUndefined();
    expect(getter).not.toHaveBeenCalled();
  });

  it.each(["__proto__.polluted", "constructor.name", "prototype.value", "a..b", "", "a.".repeat(40)])(
    "rejects reserved and malformed paths: %s", (path) => {
      const messages: unknown = JSON.parse('{"__proto__":{"polluted":"bad"},"constructor":{"name":"bad"},"prototype":{"value":"bad"}}');
      expect(getNestedValue(messages, path)).toBeUndefined();
      expect(Object.getOwnPropertyDescriptor(Object.prototype, "polluted")).toBeUndefined();
    },
  );

  it("preserves missing placeholders and substitutes zero or empty text", () => {
    expect(interpolate("{zero}|{empty}|{missing}|{undefined}", { zero: 0, empty: "", undefined: undefined })).toBe("0||{missing}|{undefined}");
    expect(interpolate("{missing}")).toBe("{missing}");
  });

  it("interpolates only own data values without exposing prototype keys", () => {
    const values = Object.create({ inherited: "secret" });
    const getter = vi.fn(() => "secret");
    Object.defineProperty(values, "getter", { get: getter });
    Object.defineProperty(values, "constructor", { value: "secret" });
    expect(interpolate("{inherited} {getter} {constructor} {toString}", values)).toBe("{inherited} {getter} {constructor} {toString}");
    expect(getter).not.toHaveBeenCalled();
  });
});
