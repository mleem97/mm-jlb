import type { ApplicationStore, StoreGet, StoreSet } from "./types";
import { triggerAutosave } from "./persistence";
import { reorder } from "./reorder";

export function createEducationActions(set: StoreSet, get: StoreGet): Pick<ApplicationStore, "addEducation" | "updateEducation" | "removeEducation" | "reorderEducation"> {
  return {
    addEducation: (edu) => {
      set((s) => ({ education: [...s.education, edu], lastSaved: new Date() }));
      triggerAutosave(get);
    },
    updateEducation: (id, data) => {
      set((s) => ({
        education: s.education.map((e) => (e.id === id ? { ...e, ...data } : e)),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
    removeEducation: (id) => {
      set((s) => ({
        education: s.education.filter((e) => e.id !== id),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
    reorderEducation: (from, to) => {
      set((s) => ({
        education: reorder(s.education, from, to),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
  };
}
