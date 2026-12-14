import type { ApplicationStore, StoreGet, StoreSet } from "./types";
import { triggerAutosave } from "./persistence";

export function createPersonalActions(set: StoreSet, get: StoreGet): Pick<ApplicationStore, "setApplicationName" | "setPersonalData"> {
  return {
    setApplicationName: (name) => {
      set({ applicationName: name, lastSaved: new Date() });
      triggerAutosave(get);
    },

    // ─── Personal Data ─────────────────────────────
    setPersonalData: (data) => {
      set((state) => {
        const nextAddress = data.address
          ? { ...state.personalData.address, ...data.address }
          : state.personalData.address;
        return {
          personalData: {
            ...state.personalData,
            ...data,
            address: nextAddress,
          },
          lastSaved: new Date(),
        };
      });
      triggerAutosave(get);
    },
  };
}
