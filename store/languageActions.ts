import type { ApplicationStore, StoreGet, StoreSet } from "./types";
import { triggerAutosave } from "./persistence";

export function createLanguageActions(set: StoreSet, get: StoreGet): Pick<ApplicationStore, "addLanguage" | "updateLanguage" | "removeLanguage"> {
  return {
    addLanguage: (lang) => {
      set((s) => ({ languages: [...s.languages, lang], lastSaved: new Date() }));
      triggerAutosave(get);
    },
    updateLanguage: (id, data) => {
      set((s) => ({
        languages: s.languages.map((l) => (l.id === id ? { ...l, ...data } : l)),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
    removeLanguage: (id) => {
      set((s) => ({ languages: s.languages.filter((l) => l.id !== id), lastSaved: new Date() }));
      triggerAutosave(get);
    },
  };
}
