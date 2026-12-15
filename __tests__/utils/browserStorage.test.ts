import { beforeEach, describe, expect, it } from "vitest";
import { clearApplicationLocalStorage } from "@/lib/utils/browserStorage";

beforeEach(() => { window.localStorage.clear(); });

describe("delete all application data", () => {
  it("also removes AI/SMTP credentials and import payloads without deleting unrelated origin data", () => {
    const ownKeys = [
      "application-storage", "jlb:ai:provider", "jlb:ai:model", "jlb:ai:apiKey", "jlb:ai:baseURL",
      "jlb:smtp:config", "jlb:builder:payload", "jlb-theme", "jlb-privacy-accepted", "jlb-builder-feedback",
    ];
    for (const key of ownKeys) window.localStorage.setItem(key, "private-value");
    window.localStorage.setItem("unrelated-app", "keep-me");
    clearApplicationLocalStorage(window.localStorage);
    for (const key of ownKeys) expect(window.localStorage.getItem(key)).toBeNull();
    expect(window.localStorage.getItem("unrelated-app")).toBe("keep-me");
    expect(window.localStorage.length).toBe(1);
  });
});
