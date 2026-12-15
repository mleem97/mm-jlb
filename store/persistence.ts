import type { ApplicationState } from "@/types/application";
import { applicationDb } from "@/lib/db/applicationDb";
import { createInitialState } from "./initialState";
import { createImportedState } from "./importState";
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

export function createPersistenceActions(set: StoreSet, get: StoreGet): Pick<ApplicationStore, "importApplicationData" | "resetApplication" | "saveToIndexedDB"> {
  return {
    importApplicationData: (data) => {
      cancelAutosave();
      set(createImportedState(data));
      void saveInBackground(get);
    },
    resetApplication: () => { cancelAutosave(); set(createInitialState()); },
    saveToIndexedDB: () => saveToDatabase(set, get),
  };
}
