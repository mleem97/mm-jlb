import type { ApplicationState } from "@/types/application";
import type { ApplicationImportData } from "@/types/import";
import { createInitialState } from "./initialState";

function resumeSections(data: ApplicationImportData): Pick<ApplicationState, "personalData" | "workExperience" | "education" | "skills" | "languages" | "certificates" | "projects"> {
  return {
    personalData: data.personalData,
    workExperience: data.workExperience ?? [],
    education: data.education ?? [],
    skills: data.skills ?? [],
    languages: data.languages ?? [],
    certificates: data.certificates ?? [],
    projects: data.projects ?? [],
  };
}

function documentContent(data: ApplicationImportData): Pick<ApplicationState, "jobPosting" | "coverLetter" | "coverLetterMeta" | "attachments"> {
  return {
    jobPosting: data.jobPosting ?? null,
    coverLetter: data.coverLetter ?? null,
    coverLetterMeta: data.coverLetterMeta ?? null,
    attachments: (data.attachments ?? []).map((attachment) => ({ ...attachment, blob: undefined })),
  };
}

function documentSettings(data: ApplicationImportData, defaults: ApplicationState): Pick<ApplicationState, "documentSelection" | "layoutConfig" | "exportConfig"> {
  return {
    documentSelection: data.documentSelection ?? defaults.documentSelection,
    layoutConfig: data.layoutConfig ?? defaults.layoutConfig,
    exportConfig: data.exportConfig ?? defaults.exportConfig,
  };
}

/** Build a complete draft snapshot; older exports receive the current defaults. */
export function createImportedState(data: ApplicationImportData): ApplicationState & { saveError: null } {
  const defaults = createInitialState();
  const totalSteps = data.totalSteps ?? defaults.totalSteps;
  return {
    ...defaults,
    ...resumeSections(data),
    ...documentContent(data),
    ...documentSettings(data, defaults),
    applicationName: data.applicationName ?? "",
    trackerEntries: data.trackerEntries ?? [],
    currentStep: Math.min(data.currentStep ?? 1, totalSteps),
    totalSteps,
    lastSaved: data.lastSaved ? new Date(data.lastSaved) : null,
    isValid: data.isValid ?? false,
    saveError: null,
  };
}
