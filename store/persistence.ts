import type { ApplicationState } from "@/types/application";
import type { ApplicationImportData } from "@/types/import";
import { applicationDb } from "@/lib/db/applicationDb";
import { createInitialState } from "./initialState";
import type { ApplicationStore, StoreGet, StoreSet } from "./types";

const SAVE_ERROR = "Die Bewerbung konnte nicht in der lokalen Datenbank gespeichert werden. Bitte exportiere eine Sicherung und versuche es erneut.";
let autosaveTimer: ReturnType<typeof setTimeout> | null = null;

export function serializeApplicationState(state: ApplicationState): ApplicationState {
  return {
    currentStep: state.currentStep, totalSteps: state.totalSteps, applicationName: state.applicationName,
    personalData: state.personalData, workExperience: state.workExperience, education: state.education,
    skills: state.skills, languages: state.languages, certificates: state.certificates, projects: state.projects,
    jobPosting: state.jobPosting, coverLetter: state.coverLetter, coverLetterMeta: state.coverLetterMeta,
    attachments: state.attachments.map(({ blob, ...metadata }) => { void blob; return metadata; }),
    documentSelection: state.documentSelection, layoutConfig: state.layoutConfig, exportConfig: state.exportConfig,
    trackerEntries: state.trackerEntries, lastSaved: state.lastSaved, isValid: state.isValid,
  };
}

function cancelAutosave(): void {
  if (autosaveTimer) clearTimeout(autosaveTimer);
  autosaveTimer = null;
}

async function saveInBackground(get: StoreGet): Promise<void> {
  try { await get().saveToIndexedDB(); }
  catch { /* saveToDatabase records saveError before rejecting; background callers must consume the rejection. */ }
}

export function triggerAutosave(get: StoreGet): void {
  cancelAutosave();
  autosaveTimer = setTimeout(() => {
    autosaveTimer = null;
    void saveInBackground(get);
  }, 2000);
}

async function saveToDatabase(set: StoreSet, get: StoreGet): Promise<void> {
  try {
    await applicationDb.applications.put({ id: "current", data: serializeApplicationState(get()), updatedAt: new Date() });
    set({ saveError: null });
  } catch (error) {
    set({ saveError: SAVE_ERROR });
    throw error;
  }
}

function importData(set: StoreSet, data: ApplicationImportData): void {
  const defaults = createInitialState();
  const totalSteps = data.totalSteps ?? defaults.totalSteps;
  set({
    ...defaults,
    applicationName: data.applicationName ?? "",
    personalData: data.personalData, workExperience: data.workExperience ?? [], education: data.education ?? [],
    skills: data.skills ?? [], languages: data.languages ?? [], certificates: data.certificates ?? [], projects: data.projects ?? [],
    jobPosting: data.jobPosting ?? null, coverLetter: data.coverLetter ?? null, coverLetterMeta: data.coverLetterMeta ?? null,
    attachments: (data.attachments ?? []).map((attachment) => ({ ...attachment, blob: undefined })),
    documentSelection: data.documentSelection ?? defaults.documentSelection,
    layoutConfig: data.layoutConfig ?? defaults.layoutConfig,
    exportConfig: data.exportConfig ?? defaults.exportConfig,
    trackerEntries: data.trackerEntries ?? [],
    currentStep: Math.min(data.currentStep ?? 1, totalSteps), totalSteps,
    lastSaved: data.lastSaved ? new Date(data.lastSaved) : null,
    isValid: data.isValid ?? false, saveError: null,
  });
}

export function createPersistenceActions(set: StoreSet, get: StoreGet): Pick<ApplicationStore, "importApplicationData" | "resetApplication" | "saveToIndexedDB"> {
  return {
    importApplicationData: (data) => {
      cancelAutosave();
      importData(set, data);
      void saveInBackground(get);
    },
    resetApplication: () => { cancelAutosave(); set(createInitialState()); },
    saveToIndexedDB: () => saveToDatabase(set, get),
  };
}
