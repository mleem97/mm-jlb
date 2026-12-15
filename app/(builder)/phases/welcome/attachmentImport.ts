import type { AttachmentRecord } from "@/lib/db/applicationDb";
import type { ZipImportResult } from "@/lib/importers/zipImporter";
import type { Attachment, AttachmentFileType } from "@/types/attachment";
import type { ApplicationImportData } from "@/types/import";

type ImportedFile = ZipImportResult["attachmentFiles"][number];
type Metadata = NonNullable<ApplicationImportData["attachments"]>[number];

function baseName(path: string): string {
  return path.replaceAll("\\", "/").split("/").at(-1) ?? path;
}

function matchingMetadata(file: ImportedFile, attachments: Metadata[]): Metadata | undefined {
  const declared = attachments.filter((item) => item.archivePath && item.archivePath === file.originalPath);
  const legacy = attachments.filter((item) => !item.archivePath);
  const exact = legacy.filter((item) => file.originalPath === item.fileName || file.originalPath === `Anlagen/${item.fileName}`);
  const candidates = declared.length > 0 ? declared : exact.length > 0 ? exact : legacy.filter((item) => baseName(item.fileName) === file.name);
  if (candidates.length > 1) {
    throw new Error(`Der Anhang ${file.name} ist nicht eindeutig zuordenbar. Bitte verwende eindeutige Dateinamen.`);
  }
  return candidates.at(0);
}

function fileType(value: string): AttachmentFileType {
  if (value === "pdf" || value === "doc") return value;
  return "image";
}

function createMetadata(file: ImportedFile, timestamp: Date): Metadata {
  return { id: crypto.randomUUID(), fileName: file.name, fileType: fileType(file.type), fileSize: file.blob.size, category: "sonstiges", addedAt: timestamp.toISOString() };
}

/** Resolve all IDs before writing; ambiguous files must never overwrite another attachment. */
export function prepareAttachmentImport(data: ApplicationImportData, files: ImportedFile[], timestamp = new Date()) {
  const originals = data.attachments ?? [];
  const ids = new Set(originals.map((item) => item.id));
  if (ids.size !== originals.length) throw new Error("Die Importdatei enthält doppelte Anhang-IDs.");
  const usedIds = new Set<string>();
  const replacements = new Map<string, Attachment>();
  const records = files.map((file): AttachmentRecord => {
    const previous = matchingMetadata(file, originals) ?? createMetadata(file, timestamp);
    if (usedIds.has(previous.id)) throw new Error(`Mehrere Dateien passen zum Anhang ${previous.fileName}. Der Import wurde abgebrochen.`);
    usedIds.add(previous.id);
    const metadata = { ...previous, fileType: fileType(file.type), fileSize: file.blob.size };
    replacements.set(metadata.id, metadata);
    const addedAt = new Date(metadata.addedAt);
    return { ...metadata, blob: file.blob, addedAt: Number.isNaN(addedAt.getTime()) ? timestamp : addedAt };
  });
  const attachments = originals.map((item) => replacements.get(item.id) ?? item);
  for (const metadata of replacements.values()) if (!ids.has(metadata.id)) attachments.push(metadata);
  const missing = originals.filter((item) => !usedIds.has(item.id));
  const warnings = missing.map((item) => `Für ${item.fileName} enthält das Archiv keine Datei. Die gespeicherten Angaben bleiben erhalten; lade den Anhang bei Bedarf erneut hoch.`);
  return { data: { ...data, attachments }, records, warnings };
}

export async function persistImportedAttachments(result: ZipImportResult): Promise<{ data: ApplicationImportData; warnings: string[]; }> {
  const prepared = prepareAttachmentImport(result.data, result.attachmentFiles);
  if (prepared.records.length > 0) {
    const { applicationDb } = await import("@/lib/db/applicationDb");
    // Metadata is applied only after this all-or-nothing transaction succeeds.
    await applicationDb.transaction("rw", applicationDb.attachments, async () => {
      await applicationDb.attachments.bulkPut(prepared.records);
    });
  }
  return { data: prepared.data, warnings: [...result.warnings, ...prepared.warnings] };
}
