"use client";

import { useRef } from "react";
import { Paperclip, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { useCertificateAttachment } from "./use-certificate-attachment";

export function CertificateAttachmentField({ attachment, disabled }: {
  attachment: ReturnType<typeof useCertificateAttachment>;
  disabled: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { draft } = attachment;
  const name = draft.kind === "file" ? draft.file.name : draft.kind === "existing" ? draft.name : "";
  return (
    <div>
      <Label htmlFor="certificate-file">Zertifikat-Datei anhängen (optional)</Label>
      <input id="certificate-file" ref={inputRef} type="file" accept=".pdf,.jpg,.png,.jpeg"
        className="hidden" disabled={disabled}
        onChange={(event) => { attachment.choose(event.target.files?.item(0) ?? undefined); event.target.value = ""; }} />
      {draft.kind !== "none" ? (
        <div className="flex items-center gap-2 mt-2 p-2 border rounded-md bg-muted/50">
          <Paperclip className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="text-sm truncate flex-1">{name === "" ? (attachment.loadError ? "Anhang nicht verfügbar" : "Anhang wird geladen…") : name}</span>
          <Button type="button" variant="ghost" size="icon" className="h-6 w-6"
            onClick={attachment.remove} disabled={disabled} aria-label="Anhang entfernen">
            <X className="w-3 h-3" />
          </Button>
        </div>
      ) : (
        <Button type="button" variant="outline" className="mt-2 gap-2" disabled={disabled}
          onClick={() => { inputRef.current?.click(); }}>
          <Paperclip className="w-4 h-4" />Datei auswählen
        </Button>
      )}
      <p className="text-xs text-muted-foreground mt-1">PDF, JPG oder PNG (max. 10 MB). Änderungen werden mit dem Zertifikat gespeichert.</p>
    </div>
  );
}
