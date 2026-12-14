import type { ApplicationStore, StoreGet, StoreSet } from "./types";
import { triggerAutosave } from "./persistence";

export function createContentActions(set: StoreSet, get: StoreGet): Pick<ApplicationStore, "setJobPosting" | "setCoverLetter" | "setCoverLetterMeta" | "setDocumentSelection" | "setLayoutConfig"> {
  return {
    setJobPosting: (data) => {
      set({ jobPosting: data, lastSaved: new Date() });
      triggerAutosave(get);
    },
    setCoverLetter: (data) => {
      set({ coverLetter: data, lastSaved: new Date() });
      triggerAutosave(get);
    },
    setCoverLetterMeta: (data) => {
      set({ coverLetterMeta: data, lastSaved: new Date() });
      triggerAutosave(get);
    },

    // ─── Document Selection & Layout ────────────────
    setDocumentSelection: (data) => {
      set((state) => ({
        documentSelection: { ...state.documentSelection, ...data },
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
    setLayoutConfig: (data) => {
      set((state) => ({
        layoutConfig: { ...state.layoutConfig, ...data },
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
  };
}
