import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ApplicationState } from "@/types/application";
import type { ApplicationStore } from "./types";
import { createInitialState } from "./initialState";
import { createPersistenceActions, serializeApplicationState } from "./persistence";
import { createPersonalActions } from "./personalActions";
import { createWorkActions } from "./experienceActions";
import { createEducationActions } from "./educationActions";
import { createSkillActions } from "./skillActions";
import { createLanguageActions } from "./languageActions";
import { createCertificateActions } from "./certificateActions";
import { createProjectActions } from "./projectActions";
import { createContentActions } from "./contentActions";
import { createAttachmentActions } from "./attachmentActions";
import { createTrackerActions } from "./trackerActions";

function restoredDate(value: unknown): Date | null {
  const date = value instanceof Date ? value : typeof value === "string" ? new Date(value) : null;
  return date && Number.isFinite(date.getTime()) ? date : null;
}

export const useApplicationStore = create<ApplicationStore>()(
  persist<ApplicationStore, [], [], ApplicationState>(
    (set, get) => ({
      ...createInitialState(),
      ...createPersonalActions(set, get),
      ...createWorkActions(set, get),
      ...createEducationActions(set, get),
      ...createSkillActions(set, get),
      ...createLanguageActions(set, get),
      ...createCertificateActions(set, get),
      ...createProjectActions(set, get),
      ...createContentActions(set, get),
      ...createAttachmentActions(set, get),
      ...createTrackerActions(set, get),
      ...createPersistenceActions(set, get),
      nextStep: () => { set((state) => ({ currentStep: Math.min(state.currentStep + 1, state.totalSteps) })); },
      prevStep: () => { set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })); },
    }),
    {
      name: "application-storage",
      version: 2,
      partialize: serializeApplicationState,
      onRehydrateStorage: () => (state) => {
        if (state) state.lastSaved = restoredDate(state.lastSaved);
      },
    },
  ),
);
