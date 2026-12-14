import { applicationDb, type AttachmentRecord } from "@/lib/db/applicationDb";
import { MAX_FILE_SIZE, validateTotalSize } from "@/lib/schemas/attachmentSchema";
import type { Attachment, AttachmentFileType } from "@/types/attachment";

export type CertificateAttachmentDraft =
  | { kind: "none" }
  | { kind: "existing"; id: string; name: string }
  | { kind: "file"; file: File };

export function certificateFileType(file: File): AttachmentFileType {
  if (file.size === 0) throw new Error("Die Datei ist leer. Bitte wähle eine Datei mit Inhalt.");
  if (file.size > MAX_FILE_SIZE) throw new Error("Datei ist zu groß (max. 10 MB)");
  if (file.type === "application/pdf") return "pdf";
  if (file.type === "image/jpeg" || file.type === "image/png") return "image";
  throw new Error("Bitte wählen Sie eine PDF-, JPG- oder PNG-Datei aus.");
}

function toAttachment(record: AttachmentRecord): Attachment {
  const { fileType } = record;
  if (fileType !== "pdf" && fileType !== "image" && fileType !== "doc") {
    throw new Error("Der Dateityp des gespeicherten Anhangs ist ungültig.");
  }
  return {
    id: record.id,
    fileName: record.fileName,
    fileType,
    fileSize: record.fileSize,
    category: "zertifikat",
    addedAt: record.addedAt.toISOString(),
  };
}

async function prepareAttachment(draft: CertificateAttachmentDraft, attachments: Attachment[]) {
  if (draft.kind === "none") return undefined;
  if (draft.kind === "existing") {
    const record = await applicationDb.attachments.get(draft.id);
    if (!record) throw new Error("Der gespeicherte Anhang konnte nicht gefunden werden.");
    return toAttachment(record);
  }
  const fileType = certificateFileType(draft.file);
  const total = validateTotalSize(attachments, draft.file.size);
  if (!total.valid) throw new Error(total.error ?? "Die Gesamtgröße der Anhänge ist zu hoch.");
  const record: AttachmentRecord = {
    id: crypto.randomUUID(), fileName: draft.file.name, fileType,
    fileSize: draft.file.size, category: "zertifikat", blob: draft.file, addedAt: new Date(),
  };
  await applicationDb.attachments.put(record);
  return toAttachment(record);
}

/** Commits the chosen file and replacement together; failed writes keep the previous file. */
export async function persistCertificateAttachment(
  draft: CertificateAttachmentDraft,
  previousId: string | undefined,
  attachments: Attachment[],
): Promise<Attachment | undefined> {
  return await applicationDb.transaction("rw", applicationDb.attachments, async () => {
    const remaining = attachments.filter((attachment) => attachment.id !== previousId);
    const attachment = await prepareAttachment(draft, remaining);
    if (previousId && previousId !== attachment?.id) await applicationDb.attachments.delete(previousId);
    return attachment;
  });
}

export function attachmentFailure(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}
