import { describe, it, expect } from "vitest";
import { runATSCheck } from "@/lib/utils/atsCheck";
import { createFullState } from "@/__tests__/fixtures/atsState";


describe("runATSCheck", () => {
  it("passes all checks for a complete state", () => {
    const result = runATSCheck(createFullState());
    expect(result.score).toBeGreaterThanOrEqual(80);
    expect(result.checks.every((c) => c.passed)).toBe(true);
  });

  it("fails when email is missing", () => {
    const state = createFullState({
      personalData: {
        firstName: "Max",
        lastName: "Mustermann",
        email: "",
        phone: "+49 123 456789",
        address: {
          street: "Musterstraße 1",
          zip: "12345",
          city: "Berlin",
          country: "Deutschland",
        },
      },
    });
    const result = runATSCheck(state);
    const contactCheck = result.checks.find((c) => c.name === "Kontaktdaten");
    expect(contactCheck?.passed).toBe(false);
    expect(result.score).toBeLessThan(100);
  });

  it("warns when skills section is empty", () => {
    const state = createFullState({ skills: [] });
    const result = runATSCheck(state);
    const skillsCheck = result.checks.find((c) => c.name === "Skills-Bereich");
    expect(skillsCheck?.passed).toBe(false);
    expect(skillsCheck?.severity).toBe("error");
  });

  it("warns when work experience is empty", () => {
    const state = createFullState({ workExperience: [] });
    const result = runATSCheck(state);
    const expCheck = result.checks.find((c) => c.name === "Berufserfahrung");
    expect(expCheck?.passed).toBe(false);
    expect(expCheck?.severity).toBe("warning");
  });

  it("fails for small font size", () => {
    const state = createFullState({
      layoutConfig: {
        templateId: "modern",
        primaryColor: "#1a1a2e",
        secondaryColor: "#e94560",
        fontFamily: "Inter",
        fontSize: 9,
        headerStyle: "centered",
        photoPosition: "top-right",
        showPhoto: true,
      },
    });
    const result = runATSCheck(state);
    const fontCheck = result.checks.find((c) => c.name === "Schriftgröße");
    expect(fontCheck?.passed).toBe(false);
  });

  it("calculates score as percentage of passed checks", () => {
    const result = runATSCheck(createFullState());
    const passed = result.checks.filter((c) => c.passed).length;
    const expected = Math.round((passed / result.checks.length) * 100);
    expect(result.score).toBe(expected);
  });
});
