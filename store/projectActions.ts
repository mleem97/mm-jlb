import type { ApplicationStore, StoreGet, StoreSet } from "./types";
import { triggerAutosave } from "./persistence";

export function createProjectActions(set: StoreSet, get: StoreGet): Pick<ApplicationStore, "addProject" | "updateProject" | "removeProject"> {
  return {
    addProject: (proj) => {
      set((s) => ({ projects: [...s.projects, proj], lastSaved: new Date() }));
      triggerAutosave(get);
    },
    updateProject: (id, data) => {
      set((s) => ({
        projects: s.projects.map((p) => (p.id === id ? { ...p, ...data } : p)),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
    removeProject: (id) => {
      set((s) => ({
        projects: s.projects.filter((p) => p.id !== id),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
  };
}
