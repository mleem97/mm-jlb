import JSZip from "jszip";
import { applicationImportSchema } from "@/lib/schemas/importSchema";
import type { ApplicationImportData } from "@/types/import";
import { isSafeArchivePath } from "./archivePath";
import { parseLinkedInExport } from "./linkedinParser";
import { parseXingExport } from "./xingParser";
import { ZIP_LIMITS, validateZipDirectory } from "./zipLimits";
import { readZipEntry, readZipText, type ExtractionBudget } from "./zipStream";

export interface ZipImportResult {
  data: ApplicationImportData;
  attachmentFiles: Array<{ name: string; originalPath?: string; blob: Blob; type: string }>;
  warnings: string[];
}

function archiveEntries(zip: JSZip): JSZip.JSZipObject[] {
  const entries = zip.filter(() => true);
  if (entries.length > ZIP_LIMITS.entries) throw new Error("Das ZIP-Archiv enthält mehr als 200 Einträge.");
  for (const entry of entries) {
    const path = entry.unsafeOriginalName ?? entry.name;
    if (!isSafeArchivePath(entry.dir ? path.replace(/\/$/, "") : path)) throw new Error("Das ZIP-Archiv enthält einen unsicheren Dateipfad.");
  }
  return entries.filter((entry) => !entry.dir && !entry.name.startsWith("__MACOSX/"));
}

/** Import bounded JLB, LinkedIn or XING archives without filesystem extraction. */
export async function importFromZip(file: File, onProgress?: (progress: number) => void): Promise<ZipImportResult> {
  if (file.size > ZIP_LIMITS.archiveBytes) throw new Error("Das ZIP-Archiv darf höchstens 53 MiB groß sein.");
  onProgress?.(10);
  const bytes = new Uint8Array(await file.arrayBuffer());
  validateZipDirectory(bytes);
  const zip = await JSZip.loadAsync(bytes);
  const entries = archiveEntries(zip);
  const budget: ExtractionBudget = { bytes: 0 };
  onProgress?.(30);
  const jsonEntries = entries.filter((entry) => entry.name.toLowerCase().endsWith(".json"));
  const json = jsonEntries.find((entry) => entry.name.split("/").pop()?.toLowerCase() === "bewerbung.json") ?? jsonEntries[0];
  if (json) return importJlbZip(json, entries, budget, onProgress);
  const csvEntries = entries.filter((entry) => entry.name.toLowerCase().endsWith(".csv"));
  if (csvEntries.length) return importCsvZip(csvEntries, budget, onProgress);
  throw new Error("Keine JSON- oder CSV-Dateien im ZIP-Archiv gefunden. Bitte ein gültiges Export-Archiv verwenden.");
}

async function importJlbZip(json: JSZip.JSZipObject, entries: JSZip.JSZipObject[], budget: ExtractionBudget, onProgress?: (progress: number) => void): Promise<ZipImportResult> {
  const content = await readZipText(json, budget);
  let parsed: unknown;
  try { parsed = JSON.parse(content); }
  catch { throw new Error(`Die Datei ${json.name} enthält kein gültiges JSON.`); }
  const result = applicationImportSchema.safeParse(parsed);
  if (!result.success) {
    const first = result.error.issues[0];
    throw new Error(first ? `Validierung: ${first.path.join(".")}: ${first.message}` : "Die JSON-Datei entspricht nicht dem erwarteten Format.");
  }
  onProgress?.(70);
  const attachmentFiles: ZipImportResult["attachmentFiles"] = [];
  let attachmentBytes = 0;
  for (const entry of entries) {
    const format = attachmentFormat(entry.name);
    if (!format) continue;
    const remaining = ZIP_LIMITS.attachmentsBytes - attachmentBytes;
    const bytes = await readZipEntry(entry, Math.min(ZIP_LIMITS.attachmentBytes, remaining), budget);
    if (!bytes.byteLength) throw new Error(`Der Anhang ${entry.name} ist leer.`);
    attachmentBytes += bytes.byteLength;
    attachmentFiles.push({ name: entry.name.split("/").pop() ?? entry.name, originalPath: entry.name, blob: new Blob([bytes], { type: format.mime }), type: format.type });
  }
  onProgress?.(90);
  return { data: result.data, attachmentFiles, warnings: [] };
}

function attachmentFormat(name: string): { mime: string; type: string } | null {
  switch (name.split(".").pop()?.toLowerCase()) {
    case "pdf": return { mime: "application/pdf", type: "pdf" };
    case "docx": return { mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", type: "doc" };
    case "png": return { mime: "image/png", type: "image" };
    case "webp": return { mime: "image/webp", type: "image" };
    case "jpg": case "jpeg": return { mime: "image/jpeg", type: "image" };
    default: return null;
  }
}

async function importCsvZip(entries: JSZip.JSZipObject[], budget: ExtractionBudget, onProgress?: (progress: number) => void): Promise<ZipImportResult> {
  const contents = new Map<string, string>();
  for (const entry of entries) {
    const name = (entry.name.split("/").pop() ?? entry.name).replace(/\.csv$/i, "");
    if (contents.has(name)) throw new Error(`Mehrdeutige CSV-Datei im ZIP-Archiv: ${name}.`);
    contents.set(name, await readZipText(entry, budget));
  }
  onProgress?.(60);
  const names = entries.map((entry) => entry.name.toLowerCase());
  const linkedIn = names.some((name) => /positions|profile|connections/.test(name));
  const xing = names.some((name) => /berufserfahrung|profil|xing/.test(name));
  const csvContents = Object.fromEntries(contents);
  const result = !linkedIn && xing ? parseXingExport(csvContents) : parseLinkedInExport(csvContents);
  if (!linkedIn && !xing) result.warnings.push("CSV-Format konnte nicht eindeutig als LinkedIn oder XING erkannt werden. LinkedIn-Format wurde versucht.");
  onProgress?.(90);
  return { data: result.data, attachmentFiles: [], warnings: result.warnings };
}
