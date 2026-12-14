import { describe, expect, it } from "vitest";
import { getPersonalFieldHelp, getPersonalProgress, toPersonalData, optionalPersonalValue } from "@/app/(builder)/phases/steps/personal-data/model";
import { updateYearMonth } from "@/app/(builder)/phases/steps/form-controls/date-model";
import { currentYear } from "@/app/(builder)/phases/steps/form-controls/date-options";
import { explainGaps, getGapKey, toWorkExperience } from "@/app/(builder)/phases/steps/work-experience/model";
import { getEducationBadgeVariant } from "@/app/(builder)/phases/steps/education/constants";
import { totalWorkYears } from "@/app/(builder)/phases/steps/education/model";
import { getSkillCategoryPresentation, isLanguageLevel } from "@/app/(builder)/phases/steps/skills/constants";
import { filterSkillSuggestions, highlightedSuggestion } from "@/app/(builder)/phases/steps/skills/autocomplete-model";
import { availableLanguageNames } from "@/app/(builder)/phases/steps/skills/use-language-editor";
import { certificateSuggestions, getCategoryDisplayName, searchCertificates } from "@/lib/data/certificateSuggestions";
import type { GapInfo } from "@/lib/utils/gapDetection";

describe("wizard input and lookup boundaries", () => {
  it.each(["__proto__", "constructor", "toString"])("does not resolve inherited lookup keys: %s", (key) => {
    expect(getPersonalFieldHelp(key)).toEqual(getPersonalFieldHelp("default"));
    expect(getEducationBadgeVariant(key)).toBe("outline");
    expect(getSkillCategoryPresentation(key).label).toBe("Skills");
    expect(isLanguageLevel(key)).toBe(false);
    expect(Reflect.apply(getCategoryDisplayName, undefined, [key])).toBe(key);
  });

  it("counts only completed required personal fields and explicitly omits empty optional values", () => {
    expect(getPersonalProgress({ firstName: "Max", email: " ", birthPlace: "Berlin" })).toEqual({ filled: 1, total: 8 });
    expect(optionalPersonalValue("")).toBeUndefined();
    expect(optionalPersonalValue(" ")).toBe(" ");
    expect(toPersonalData({ firstName: "Max", lastName: "Muster", email: "max@example.com", phone: "123456789",
      street: "Weg 12", zip: "10115", city: "Berlin", country: "Deutschland", portfolioUrl: "" }).portfolioUrl).toBeUndefined();
  });

  it("validates date selections and treats clearing either select as a cleared date", () => {
    expect(updateYearMonth(undefined, "month", "03")).toBe(`${currentYear}-03`);
    expect(updateYearMonth("2020-12", "year", "2022")).toBe("2022-12");
    expect(updateYearMonth("2020-12", "month", "")).toBe("");
    expect(updateYearMonth("2020-12", "year", "")).toBe("");
    expect(updateYearMonth("2020-12", "month", "13")).toBe("2020-12");
    expect(updateYearMonth("2020-12", "year", "__proto__")).toBe("2020-12");
  });

  it("keeps gap identifiers unambiguous and leaves unexplained gaps intact", () => {
    const gap: GapInfo = { afterPositionId: "a-b", beforePositionId: "c", startDate: "2020-01", endDate: "2020-12", months: 12 };
    expect(getGapKey(gap)).not.toBe(getGapKey({ ...gap, afterPositionId: "a", beforePositionId: "b-c" }));
    expect(explainGaps([gap], new Map())).toEqual([gap]);
    const explanations = new Map([[getGapKey(gap), { type: "Weiterbildung" as const, text: "Studium" }]]);
    expect(explainGaps([gap], explanations)[0]).toMatchObject({ explanationType: "Weiterbildung", explanation: "Studium" });
  });

  it("preserves every work field while splitting task lines and clearing an end date for a current job", () => {
    expect(toWorkExperience({ company: "Acme", jobTitle: "Engineer", startDate: "2024-01", endDate: "2025-02", isCurrentJob: true,
      location: "Berlin", tasks: " Build\n\nReview ", achievements: " +20% ", description: "Details" })).toEqual({
      company: "Acme", jobTitle: "Engineer", startDate: "2024-01", endDate: undefined, isCurrentJob: true,
      location: "Berlin", tasks: ["Build", "Review"], achievements: ["+20%"], description: "Details",
    });
  });

  it("bounds-checks highlighted suggestions and excludes existing names case-insensitively", () => {
    expect(highlightedSuggestion(["React"], -1)).toBeUndefined();
    expect(highlightedSuggestion(["React"], 10)).toBeUndefined();
    expect(highlightedSuggestion(["React"], 0.5)).toBeUndefined();
    expect(filterSkillSuggestions(["React", "React Native", "Java"], ["REACT"], " react ")).toEqual(["React Native"]);
  });

  it("retains an imported language during editing and excludes other already selected languages", () => {
    expect(availableLanguageNames([{ id: "custom", name: "Friesisch", level: "B2" }, { id: "de", name: "Deutsch", level: "C2" }], "custom"))
      .toContain("Friesisch");
    expect(availableLanguageNames([{ id: "de", name: "Deutsch", level: "C2" }])).not.toContain("Deutsch");
  });

  it("does not let malformed or reverse work dates poison the education hint calculation", () => {
    const base = { id: "work", company: "Acme", jobTitle: "Engineer", isCurrentJob: false, tasks: [], achievements: [] };
    expect(totalWorkYears([{ ...base, startDate: "bad", endDate: "2024-01" }, { ...base, startDate: "2025-01", endDate: "2020-01" },
      { ...base, startDate: "2015-01", endDate: "2021-01" }], new Date("2026-01-01"))).toBe(6);
  });

  it("retains the certificate catalog and optional renewal metadata after switching to named options", () => {
    expect(certificateSuggestions).toHaveLength(280);
    expect(searchCertificates("CISSP")).toEqual([expect.objectContaining({ name: "CISSP", issuer: "ISC²", validityYears: 3,
      renewalRequired: true, renewalInfo: "120 CPE credits", industries: ["IT", "Security"] })]);
  });
});
