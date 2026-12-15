import type { ApplicationStore, StoreGet, StoreSet } from "./types";
import { triggerAutosave } from "./persistence";
import { reorder } from "./reorder";

export function createWorkActions(set: StoreSet, get: StoreGet): Pick<ApplicationStore, "addWorkExperience" | "updateWorkExperience" | "removeWorkExperience" | "reorderWorkExperience"> {
  return {
    addWorkExperience: (exp) => {
      set((s) => ({ workExperience: [...s.workExperience, exp], lastSaved: new Date() }));
      triggerAutosave(get);
    },
    updateWorkExperience: (id, data) => {
      set((s) => ({
        workExperience: s.workExperience.map((e) => (e.id === id ? { ...e, ...data } : e)),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
    removeWorkExperience: (id) => {
      set((s) => ({
        workExperience: s.workExperience.filter((e) => e.id !== id),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
    reorderWorkExperience: (from, to) => {
      set((s) => ({
        workExperience: reorder(s.workExperience, from, to),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
  };
}
