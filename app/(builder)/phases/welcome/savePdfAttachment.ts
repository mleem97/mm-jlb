import { MAX_FILE_SIZE, validateTotalSize } from "@/lib/schemas/attachmentSchema";
import type { Attachment } from "@/types/attachment";

/** Keep the source PDF locally; extracting structured CV data is a separate feature. */
export async function savePdfAttachment(file: File, currentAttachments: Attachment[]): Promise<Attachment> {
  if (file.size === 0 || file.size > MAX_FILE_SIZE) throw new Error("Die PDF-Datei muss zwischen 1 Byte und 10 MB groß sein.");
  const header = await file.slice(0, 5).text();
  if (header !== "%PDF-") throw new Error("Die ausgewählte Datei enthält kein gültiges PDF-Dokument.");
  const size = validateTotalSize(currentAttachments, file.size);
  if (!size.valid) throw new Error(size.error ?? "Die maximale Gesamtgröße für Anhänge ist erreicht.");
  const addedAt = new Date();
  const metadata: Attachment = {
    id: crypto.randomUUID(), fileName: file.name, fileType: "pdf", fileSize: file.size,
    category: "sonstiges", addedAt: addedAt.toISOString(),
  };
  const { applicationDb } = await import("@/lib/db/applicationDb");
  await applicationDb.attachments.put({ ...metadata, blob: file, addedAt });
  return metadata;
}
