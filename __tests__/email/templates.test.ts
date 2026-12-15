import { describe, expect, it } from "vitest";
import { generateEmailContent, getEmailTemplateLabel, type EmailTemplate } from "@/lib/email/templates";

const applicant = { firstName: "Max", lastName: "Muster", jobTitle: "Entwickler", companyName: "Beispiel GmbH" };

describe("email template dispatch", () => {
  it("keeps both supported templates and contact personalization", () => {
    expect(generateEmailContent("formal", applicant)).toMatchObject({ subject: "Bewerbung als Entwickler – Max Muster", body: expect.stringContaining("Sehr geehrte Damen und Herren,") });
    expect(generateEmailContent("modern", { ...applicant, contactPerson: "Frau Beispiel" })).toMatchObject({ subject: "Bewerbung: Entwickler bei Beispiel GmbH – Max Muster", body: expect.stringContaining("Guten Tag Frau Beispiel,") });
    expect(getEmailTemplateLabel("formal")).toBe("Formell");
    expect(getEmailTemplateLabel("modern")).toBe("Modern");
  });

  it.each(["constructor", "__proto__", "toString", "", "unknown"])("rejects an unsupported runtime value: %s", (value) => {
    expect(() => generateEmailContent(value as EmailTemplate, applicant)).toThrow("Unbekannte E-Mail-Vorlage");
    expect(() => getEmailTemplateLabel(value as EmailTemplate)).toThrow("Unbekannte E-Mail-Vorlage");
  });
});
