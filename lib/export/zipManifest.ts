import { isSafeArchivePath } from "@/lib/importers/archivePath";
import type { ApplicationState } from "@/types/application";
import type { AttachmentRecord } from "@/lib/db/applicationDb";
import { ZIP_LIMITS } from "@/lib/importers/zipLimits";
import { exportAsJson } from "./jsonExport";

/** Each archive entry has a stable, encoded ID segment and an original display name. */
export function attachmentArchivePath(id: string, fileName: string): string {
  if (!id) throw new Error("Ein Anhang besitzt keine gültige ID.");
  const safeId = encodeURIComponent(id).replaceAll(".", "%2E");
  const basename = fileName.replaceAll("\\", "/").split("/").at(-1) ?? "Anhang";
  const safeName = [...basename].map((char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127 ? "_" : char).join("");
  const path = `Anlagen/${safeId}/${safeName && safeName !== "." && safeName !== ".." ? safeName : "Anhang"}`;
  if (!isSafeArchivePath(path)) throw new Error("Der Dateipfad ist für ein sicheres Backup zu lang oder ungültig.");
  return path;
}

function attachmentCatalogue(state: ApplicationState, files: ReadonlyMap<string, AttachmentRecord>) {
  const metadata = new Map(state.attachments.map((attachment) => [attachment.id, attachment]));
  if (metadata.size !== state.attachments.length) throw new Error("Doppelte Anhang-IDs im Export.");
  for (const certificate of state.certificates) {
    if (!certificate.attachmentId || metadata.has(certificate.attachmentId)) continue;
    const record = files.get(certificate.attachmentId);
    if (!record) throw new Error(`Die Datei zum Zertifikat „${certificate.name}“ fehlt.`);
    metadata.set(record.id, {
      id: record.id, fileName: record.fileName,
      fileType: record.fileType === "image" ? "image" : "pdf",
      fileSize: record.blob.size, category: "zertifikat", addedAt: record.addedAt.toISOString(),
    });
  }
  return metadata;
}

export function createZipManifest(state: ApplicationState, records: AttachmentRecord[]) {
  const files = new Map(records.map((record) => [record.id, record]));
  if (files.size !== records.length) throw new Error("Doppelte Anhang-IDs im Export.");
  const catalogue = attachmentCatalogue(state, files);
  if (catalogue.size + 1 > ZIP_LIMITS.entries) throw new Error("Das Backup darf höchstens 199 Anhänge enthalten.");
  const entries: { archivePath: string; blob: Blob }[] = [];
  let attachmentBytes = 0;
  const attachments = [...catalogue.values()].map((attachment) => {
    const record = files.get(attachment.id);
    if (!record) throw new Error(`Der Anhang „${attachment.fileName}“ fehlt. Bitte lade ihn erneut hoch.`);
    if (!record.blob.size || record.blob.size > ZIP_LIMITS.attachmentBytes) throw new Error(`Der Anhang „${attachment.fileName}“ ist leer oder größer als 10 MiB.`);
    attachmentBytes += record.blob.size;
    const archivePath = attachmentArchivePath(attachment.id, attachment.fileName);
    entries.push({ archivePath, blob: record.blob });
    return { ...attachment, fileSize: record.blob.size, archivePath };
  });
  if (attachmentBytes > ZIP_LIMITS.attachmentsBytes) throw new Error("Die Anhänge überschreiten zusammen 50 MiB.");
  const json = exportAsJson({ ...state, attachments });
  if (new Blob([json]).size > ZIP_LIMITS.textBytes) throw new Error("Die Bewerbungsdaten überschreiten die Backup-Grenze von 2 MiB.");
  return { entries, json };
}
