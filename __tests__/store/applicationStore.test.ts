import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import type { WorkExperience } from "@/types/workExperience";
import type { Education } from "@/types/education";
import type { Skill } from "@/types/skills";

// Mock Dexie / IndexedDB so saveToIndexedDB doesn't blow up
vi.mock("@/lib/db/applicationDb", () => ({
  applicationDb: {
    applications: { put: vi.fn().mockResolvedValue(undefined), clear: vi.fn().mockResolvedValue(undefined) },
    attachments: { clear: vi.fn().mockResolvedValue(undefined) },
  },
}));

// Mock the persist middleware to be a pass-through so we don't need real localStorage
vi.mock("zustand/middleware", async (importOriginal) => {
  const actual = await importOriginal<typeof import("zustand/middleware")>();
  return {
    ...actual,
    persist: (config: Parameters<typeof actual.persist>[0]) => config,
  };
});

// Import store AFTER mocks are set up
const { useApplicationStore } = await import("@/store/applicationStore");
const { applicationDb } = await import("@/lib/db/applicationDb");
const { applicationImportSchema } = await import("@/lib/schemas/importSchema");
const { exportAsJson } = await import("@/lib/export/jsonExport");

const initialState = useApplicationStore.getState();

function resetStore() {
  useApplicationStore.setState({ ...initialState }, true);
}

describe("applicationStore", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.mocked(applicationDb.applications.put).mockReset().mockResolvedValue("current");
    resetStore();
  });

  afterEach(() => {
    useApplicationStore.getState().resetApplication();
    vi.clearAllTimers();
    vi.useRealTimers();
  });

  // ─── Personal Data ────────────────────────────────────────
  it("setPersonalData merges fields correctly", () => {
    useApplicationStore.getState().setPersonalData({ firstName: "Max", lastName: "Muster" });
    const { personalData } = useApplicationStore.getState();
    expect(personalData.firstName).toBe("Max");
    expect(personalData.lastName).toBe("Muster");
    expect(personalData.email).toBe(""); // untouched
  });

  it("setPersonalData merges nested address", () => {
    useApplicationStore.getState().setPersonalData({ address: { street: "Hauptstr. 1", zip: "10115", city: "Berlin", country: "Deutschland" } });
    useApplicationStore.getState().setPersonalData({ address: { street: "Nebenstr. 2", zip: "10115", city: "Berlin", country: "Deutschland" } });
    const { personalData } = useApplicationStore.getState();
    expect(personalData.address.street).toBe("Nebenstr. 2");
    expect(personalData.address.city).toBe("Berlin");
  });

  // ─── Work Experience ──────────────────────────────────────
  const sampleWork: WorkExperience = {
    id: "w1",
    company: "Firma A",
    jobTitle: "Entwickler",
    startDate: "2022-01",
    endDate: "2023-06",
    isCurrentJob: false,
    tasks: ["Task 1"],
    achievements: [],
  };

  it("addWorkExperience adds to array", () => {
    useApplicationStore.getState().addWorkExperience(sampleWork);
    expect(useApplicationStore.getState().workExperience).toHaveLength(1);
    expect(useApplicationStore.getState().workExperience[0].company).toBe("Firma A");
  });

  it("removeWorkExperience removes by id", () => {
    useApplicationStore.getState().addWorkExperience(sampleWork);
    useApplicationStore.getState().addWorkExperience({ ...sampleWork, id: "w2", company: "Firma B" });
    useApplicationStore.getState().removeWorkExperience("w1");
    const { workExperience } = useApplicationStore.getState();
    expect(workExperience).toHaveLength(1);
    expect(workExperience[0].id).toBe("w2");
  });

  it("reorderWorkExperience reorders correctly", () => {
    useApplicationStore.getState().addWorkExperience({ ...sampleWork, id: "w1" });
    useApplicationStore.getState().addWorkExperience({ ...sampleWork, id: "w2" });
    useApplicationStore.getState().addWorkExperience({ ...sampleWork, id: "w3" });
    useApplicationStore.getState().reorderWorkExperience(0, 2);
    const ids = useApplicationStore.getState().workExperience.map((w) => w.id);
    expect(ids).toEqual(["w2", "w3", "w1"]);
  });

  it("updateWorkExperience merges partial data", () => {
    useApplicationStore.getState().addWorkExperience(sampleWork);
    useApplicationStore.getState().updateWorkExperience("w1", { company: "Firma X" });
    expect(useApplicationStore.getState().workExperience[0].company).toBe("Firma X");
    expect(useApplicationStore.getState().workExperience[0].jobTitle).toBe("Entwickler");
  });

  // ─── Education ────────────────────────────────────────────
  const sampleEdu: Education = {
    id: "e1",
    type: "Bachelor",
    institution: "TU Berlin",
    startDate: "2018-10",
    endDate: "2022-03",
  };

  it("addEducation adds to array", () => {
    useApplicationStore.getState().addEducation(sampleEdu);
    expect(useApplicationStore.getState().education).toHaveLength(1);
  });

  it("removeEducation removes by id", () => {
    useApplicationStore.getState().addEducation(sampleEdu);
    useApplicationStore.getState().removeEducation("e1");
    expect(useApplicationStore.getState().education).toHaveLength(0);
  });

  // ─── Skills ───────────────────────────────────────────────
  const sampleSkill: Skill = {
    id: "s1",
    name: "TypeScript",
    category: "hard",
    level: 4,
  };

  it("addSkill and removeSkill work correctly", () => {
    useApplicationStore.getState().addSkill(sampleSkill);
    expect(useApplicationStore.getState().skills).toHaveLength(1);
    useApplicationStore.getState().removeSkill("s1");
    expect(useApplicationStore.getState().skills).toHaveLength(0);
  });

  // ─── Reset ────────────────────────────────────────────────
  it("resetApplication clears all state", () => {
    useApplicationStore.getState().setPersonalData({ firstName: "Max" });
    useApplicationStore.getState().addWorkExperience(sampleWork);
    useApplicationStore.getState().addSkill(sampleSkill);
    useApplicationStore.getState().setApplicationName("Meine Bewerbung");

    useApplicationStore.getState().resetApplication();

    const state = useApplicationStore.getState();
    expect(state.personalData.firstName).toBe("");
    expect(state.workExperience).toHaveLength(0);
    expect(state.skills).toHaveLength(0);
    expect(state.applicationName).toBe("");
    expect(state.currentStep).toBe(1);
    expect(state.lastSaved).toBeNull();
  });

  // ─── Import ───────────────────────────────────────────────
  it("importApplicationData sets all fields", () => {
    useApplicationStore.getState().importApplicationData({
      version: "1.0",
      personalData: {
        firstName: "Erika",
        lastName: "Mustermann",
        email: "e@m.de",
        phone: "0123",
        address: { street: "S", zip: "1", city: "B", country: "DE" },
      },
      workExperience: [sampleWork],
      education: [sampleEdu],
      skills: [sampleSkill],
    });

    const state = useApplicationStore.getState();
    expect(state.personalData.firstName).toBe("Erika");
    expect(state.workExperience).toHaveLength(1);
    expect(state.education).toHaveLength(1);
    expect(state.skills).toHaveLength(1);
    expect(state.isValid).toBe(false);
  });

  it("round-trips an exported partial draft including settings, name and tracker", async () => {
    const snapshot = {
      ...initialState, applicationName: "Entwurf", currentStep: 4, isValid: false,
      layoutConfig: { ...initialState.layoutConfig, primaryColor: "#123456" },
      documentSelection: { includeCoverLetter: false, includeCV: true, includeCoverPage: true },
      exportConfig: { format: "zip" as const, pdfMode: "single" as const, includeAttachments: false },
      trackerEntries: [{ id: "t1", companyName: "Beispiel", jobTitle: "Dev", appliedAt: "2026-12-14", status: "entwurf" as const }],
      lastSaved: new Date("2026-12-14T12:00:00Z"),
    };
    const exported: unknown = JSON.parse(exportAsJson(snapshot));
    useApplicationStore.getState().importApplicationData(applicationImportSchema.parse(exported));
    await vi.advanceTimersByTimeAsync(0);
    const restored = useApplicationStore.getState();
    expect(restored).toMatchObject({ applicationName: snapshot.applicationName, currentStep: 4, isValid: false, layoutConfig: snapshot.layoutConfig, documentSelection: snapshot.documentSelection, exportConfig: snapshot.exportConfig, trackerEntries: snapshot.trackerEntries, lastSaved: snapshot.lastSaved });
  });

  it("stores a complete cloneable snapshot without actions or attachment blobs", async () => {
    useApplicationStore.getState().setApplicationName("Snapshot");
    useApplicationStore.getState().addAttachment({ id: "a1", fileName: "file.pdf", fileSize: 3, fileType: "pdf", category: "zertifikat", addedAt: "2026-12-14", blob: new Blob(["PDF"]) });
    await useApplicationStore.getState().saveToIndexedDB();
    const record = vi.mocked(applicationDb.applications.put).mock.calls.at(-1)?.[0];
    expect(record?.data).toMatchObject({ applicationName: "Snapshot", documentSelection: initialState.documentSelection, layoutConfig: initialState.layoutConfig, exportConfig: initialState.exportConfig, trackerEntries: [], totalSteps: 9 });
    expect(record?.data).not.toHaveProperty("saveToIndexedDB");
    expect(record?.data).not.toHaveProperty("saveError");
    expect(record?.data.attachments[0]).not.toHaveProperty("blob");
    expect(() => structuredClone(record)).not.toThrow();
  });

  it("debounces autosave, consumes database rejections and clears the error after recovery", async () => {
    vi.mocked(applicationDb.applications.put).mockRejectedValueOnce(new Error("Quota exceeded"));
    useApplicationStore.getState().setApplicationName("First");
    await vi.advanceTimersByTimeAsync(1500);
    useApplicationStore.getState().setApplicationName("Latest");
    await vi.advanceTimersByTimeAsync(1500);
    expect(applicationDb.applications.put).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(500);
    expect(applicationDb.applications.put).toHaveBeenCalledTimes(1);
    expect(useApplicationStore.getState().saveError).toContain("nicht in der lokalen Datenbank gespeichert");
    expect(useApplicationStore.getState().applicationName).toBe("Latest");
    useApplicationStore.getState().setApplicationName("Recovered");
    await vi.advanceTimersByTimeAsync(2000);
    expect(useApplicationStore.getState().saveError).toBeNull();
  });

  it("consumes failed import persistence while retaining the imported draft and an error", async () => {
    vi.mocked(applicationDb.applications.put).mockRejectedValueOnce(new Error("Database unavailable"));
    useApplicationStore.getState().importApplicationData({ version: "1.0", personalData: { ...initialState.personalData, firstName: "Imported" } });
    await vi.advanceTimersByTimeAsync(0);
    expect(useApplicationStore.getState().personalData.firstName).toBe("Imported");
    expect(useApplicationStore.getState().saveError).toContain("nicht in der lokalen Datenbank gespeichert");
  });

  it("cancels a pending autosave on reset", async () => {
    useApplicationStore.getState().setApplicationName("Discarded draft");
    useApplicationStore.getState().resetApplication();
    await vi.advanceTimersByTimeAsync(2000);
    expect(applicationDb.applications.put).not.toHaveBeenCalled();
  });

  it.each([[-1, 0], [0, -1], [1, 0], [0, 1], [0.5, 0]])("ignores out-of-range reorder indices %s -> %s", (from, to) => {
    useApplicationStore.getState().addWorkExperience(sampleWork);
    useApplicationStore.getState().reorderWorkExperience(from, to);
    expect(useApplicationStore.getState().workExperience).toEqual([sampleWork]);
  });

  // ─── Navigation ───────────────────────────────────────────
  it("nextStep increments and clamps at totalSteps", () => {
    useApplicationStore.getState().nextStep();
    expect(useApplicationStore.getState().currentStep).toBe(2);

    // Go to max
    for (let i = 0; i < 20; i++) useApplicationStore.getState().nextStep();
    expect(useApplicationStore.getState().currentStep).toBe(useApplicationStore.getState().totalSteps);
  });

  it("prevStep decrements and clamps at 1", () => {
    useApplicationStore.setState({ currentStep: 3 });
    useApplicationStore.getState().prevStep();
    expect(useApplicationStore.getState().currentStep).toBe(2);

    useApplicationStore.getState().prevStep();
    useApplicationStore.getState().prevStep();
    expect(useApplicationStore.getState().currentStep).toBe(1);
  });

  // ─── Application Name ────────────────────────────────────
  it("setApplicationName updates the name", () => {
    useApplicationStore.getState().setApplicationName("Bewerbung ABC");
    expect(useApplicationStore.getState().applicationName).toBe("Bewerbung ABC");
    expect(useApplicationStore.getState().lastSaved).not.toBeNull();
  });
});
