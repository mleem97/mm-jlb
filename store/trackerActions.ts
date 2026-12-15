import type { ApplicationStore, StoreGet, StoreSet } from "./types";
import { triggerAutosave } from "./persistence";

export function createTrackerActions(set: StoreSet, get: StoreGet): Pick<ApplicationStore, "setExportConfig" | "addTrackerEntry" | "updateTrackerEntry" | "removeTrackerEntry"> {
  return {
    setExportConfig: (data) => {
      set((state) => ({
        exportConfig: { ...state.exportConfig, ...data },
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
    addTrackerEntry: (entry) => {
      set((s) => ({ trackerEntries: [...s.trackerEntries, entry], lastSaved: new Date() }));
      triggerAutosave(get);
    },
    updateTrackerEntry: (id, data) => {
      set((s) => ({
        trackerEntries: s.trackerEntries.map((e) => (e.id === id ? { ...e, ...data } : e)),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
    removeTrackerEntry: (id) => {
      set((s) => ({
        trackerEntries: s.trackerEntries.filter((e) => e.id !== id),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
  };
}
