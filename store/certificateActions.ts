import type { ApplicationStore, StoreGet, StoreSet } from "./types";
import { triggerAutosave } from "./persistence";

export function createCertificateActions(set: StoreSet, get: StoreGet): Pick<ApplicationStore, "addCertificate" | "updateCertificate" | "removeCertificate"> {
  return {
    addCertificate: (cert) => {
      set((s) => ({ certificates: [...s.certificates, cert], lastSaved: new Date() }));
      triggerAutosave(get);
    },
    updateCertificate: (id, data) => {
      set((s) => ({
        certificates: s.certificates.map((c) => (c.id === id ? { ...c, ...data } : c)),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
    removeCertificate: (id) => {
      set((s) => ({
        certificates: s.certificates.filter((c) => c.id !== id),
        lastSaved: new Date(),
      }));
      triggerAutosave(get);
    },
  };
}
