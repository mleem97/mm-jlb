"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { applicationDb } from "@/lib/db/applicationDb";
import { certificateFileType, type CertificateAttachmentDraft } from "./attachment-storage";

export function useCertificateAttachment(initialId?: string) {
  const [draft, setDraft] = useState<CertificateAttachmentDraft>(() =>
    initialId ? { kind: "existing", id: initialId, name: "" } : { kind: "none" },
  );
  const [loadError, setLoadError] = useState(false);
  useEffect(() => {
    if (!initialId) return;
    let active = true;
    async function loadName(id: string) {
      try {
        const record = await applicationDb.attachments.get(id);
        if (!record) throw new Error("Anhang fehlt");
        if (active) setDraft((current) => current.kind === "existing" && current.id === id
          ? { ...current, name: record.fileName } : current);
      } catch {
        if (active) {
          setLoadError(true);
          toast.error("Der gespeicherte Anhang konnte nicht geladen werden.");
        }
      }
    }
    void loadName(initialId);
    return () => { active = false; };
  }, [initialId]);

  function choose(file?: File) {
    if (!file) return;
    try {
      certificateFileType(file);
      setDraft({ kind: "file", file });
      setLoadError(false);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Die Datei konnte nicht ausgewählt werden.");
    }
  }
  function remove() { setDraft({ kind: "none" }); setLoadError(false); }
  return { draft, loadError, choose, remove };
}
