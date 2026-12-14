import { describe, expect, it } from "vitest";
import { contactHref, decodeContact } from "@/lib/utils/contactLinks";

describe("contact links", () => {
  it("opens a single validated email or normalized phone number", () => {
    expect(contactHref("mailto", "person+jobs@example.org")).toBe("mailto:person%2Bjobs@example.org");
    expect(contactHref("tel", "+49 (511) 123-456")).toBe("tel:+49511123456");
  });
  it.each(["person@example.org?bcc=other@example.org", "person@example.org\r\nBcc: other@example.org", "javascript:alert(1)", "person@example.org%0d%0aBcc:other@example.org"])("rejects headers and schemes: %s", (value) => {
    expect(contactHref("mailto", value)).toBeUndefined();
    expect(contactHref("tel", value)).toBeUndefined();
  });
  it("handles malformed and oversized encoded contact data without crashing", () => {
    expect(decodeContact("%%%bad base64")).toBe("");
    expect(decodeContact("a".repeat(4097))).toBe("");
    expect(decodeContact(btoa("person@example.org"))).toBe("person@example.org");
  });
});
