"use client";

import { useApplicationStore } from "@/store/applicationStore";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { persistImportedAttachments } from "./attachmentImport";
import { rememberImportMode } from "./importPreferences";
import { readImportFile, type ImportKind } from "./readImportFile";
import { savePdfAttachment } from "./savePdfAttachment";

const IDLE = { busy: false, progress: 0, label: "" };

function showWarnings(warnings: string[]) {
  for (const warning of warnings.slice(0, 5)) toast.warning("Hinweis", { description: warning });
  if (warnings.length > 5) toast.warning("Weitere Hinweise", { description: `${warnings.length - 5} weitere Anhänge fehlen im Import. Bitte prüfe die Anhangsliste.` });
}

function rememberMode(mode: "new" | "import", source?: string) {
  if (!rememberImportMode(mode, source)) toast.warning("Browserspeicher nicht verfügbar", {
    description: "Die Daten sind in dieser Sitzung verfügbar. Prüfe deine Browser-Einstellungen und exportiere sie vor dem Schließen.",
  });
}

export function useWelcomeImport() {
  const router = useRouter();
  const [state, setState] = useState(IDLE);
  const busyRef = useRef(false);

  function continueDraft() { router.push("/phases/persoenliche-daten"); }

  function startNew() {
    if (busyRef.current) return;
    useApplicationStore.getState().resetApplication();
    rememberMode("new");
    toast.success("Neues Projekt angelegt", { description: "Du kannst jetzt Schritt für Schritt deine Daten erfassen." });
    continueDraft();
  }

  async function importFile(kind: ImportKind, file: File) {
    if (busyRef.current) return;
    busyRef.current = true;
    setState({ busy: true, progress: 10, label: kind === "pdf" ? "PDF wird gespeichert…" : "Export wird importiert…" });
    try {
      if (kind === "pdf") {
        const attachment = await savePdfAttachment(file, useApplicationStore.getState().attachments);
        useApplicationStore.getState().addAttachment(attachment);
        toast.success("PDF lokal gespeichert", { description: "Der Lebenslauf ist als Anhang verfügbar. Übernimm und prüfe deine Lebenslaufdaten in den nächsten Schritten." });
      } else {
        const result = await readImportFile(kind, file, (progress) => { setState((previous) => ({ ...previous, progress })); });
        const prepared = await persistImportedAttachments(result);
        useApplicationStore.getState().importApplicationData(prepared.data);
        showWarnings(prepared.warnings);
        toast.success("Import erfolgreich", { description: `${file.name} wurde importiert. Bitte prüfe die übernommenen Daten.` });
      }
      rememberMode("import", kind === "application" ? (file.name.toLowerCase().endsWith(".zip") ? "zip" : "json") : kind);
      continueDraft();
    } catch (error) {
      toast.error("Import fehlgeschlagen", { description: error instanceof Error ? error.message : "Die Datei konnte nicht importiert werden. Bitte versuche es erneut." });
    } finally {
      busyRef.current = false;
      setState(IDLE);
    }
  }

  return { state, startNew, continueDraft, importFile };
}
