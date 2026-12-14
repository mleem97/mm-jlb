import type { ApplicationStore, StoreGet, StoreSet } from "./types";
import { triggerAutosave } from "./persistence";

export function createSkillActions(set: StoreSet, get: StoreGet): Pick<ApplicationStore, "addSkill" | "updateSkill" | "removeSkill"> {
  return {
    addSkill: (skill) => {
      set((s) => ({ skills: [...s.skills, skill], lastSaved: new Date() }));
      triggerAutosave(get);
    },
    updateSkill: (id, data) => {
      set((s) => ({
        skills: s.skills.map((sk) => (sk.id === id ? { ...sk, ...data } : sk)),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
    removeSkill: (id) => {
      set((s) => ({ skills: s.skills.filter((sk) => sk.id !== id), lastSaved: new Date() }));
      triggerAutosave(get);
    },
  };
}
