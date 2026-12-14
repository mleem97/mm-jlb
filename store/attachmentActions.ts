import type { ApplicationStore, StoreGet, StoreSet } from "./types";
import { triggerAutosave } from "./persistence";
import { reorder } from "./reorder";

export function createAttachmentActions(set: StoreSet, get: StoreGet): Pick<ApplicationStore, "addAttachment" | "updateAttachment" | "removeAttachment" | "reorderAttachments"> {
  return {
    addAttachment: (att) => {
      set((s) => ({ attachments: [...s.attachments, att], lastSaved: new Date() }));
      triggerAutosave(get);
    },
    updateAttachment: (id, data) => {
      set((s) => ({
        attachments: s.attachments.map((a) => (a.id === id ? { ...a, ...data } : a)),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
    removeAttachment: (id) => {
      set((s) => ({
        attachments: s.attachments.filter((a) => a.id !== id),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
    reorderAttachments: (from, to) => {
      set((s) => ({
        attachments: reorder(s.attachments, from, to),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
  };
}
