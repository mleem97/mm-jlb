import type { AttachmentRecord } from "@/lib/db/applicationDb";
import { getFileTypeCategory, validateAttachmentFile, validateTotalSize } from "@/lib/schemas/attachmentSchema";
import type { Attachment } from "@/types/attachment";

interface UploadDependencies {
  storage: { put: (record: AttachmentRecord) => Promise<unknown>; };
  getAttachments: () => Attachment[];
  addAttachment: (attachment: Attachment) => void;
  progress: (id: string, value: number | null) => void;
  reportError: (file: File, message: string) => void;
  reportSuccess: (file: File) => void;
}

async function uploadAttachment(file: File, dependencies: UploadDependencies) {
  const validation = validateAttachmentFile(file);
  const sizeValidation = validateTotalSize(dependencies.getAttachments(), file.size);
  if (!validation.valid || !sizeValidation.valid) {
    const error = !validation.valid ? validation.error : sizeValidation.error;
    dependencies.reportError(file, error ?? "Die Datei kann nicht hochgeladen werden.");
    return;
  }
  const id = crypto.randomUUID();
  dependencies.progress(id, 0);
  try {
    const addedAt = new Date();
    const fileType = getFileTypeCategory(file.type);
    await dependencies.storage.put({ id, fileName: file.name, fileType, fileSize: file.size, category: "sonstiges", blob: file, addedAt });
    dependencies.progress(id, 100);
    dependencies.addAttachment({ id, fileName: file.name, fileType, fileSize: file.size, category: "sonstiges", addedAt: addedAt.toISOString() });
    dependencies.reportSuccess(file);
  } catch {
    dependencies.reportError(file, "Die Datei konnte nicht gespeichert werden.");
  } finally {
    dependencies.progress(id, null);
  }
}

/**
 * Reports validation/storage failures per file and continues the batch.
 * Unexpected failures reject the batch for the calling UI boundary to report.
 */
export async function uploadAttachmentFiles(files: File[], dependencies: UploadDependencies): Promise<void> {
  // Each persisted file changes the quota used by the next validation.
  for (const file of files) {
    await uploadAttachment(file, dependencies);
  }
}
