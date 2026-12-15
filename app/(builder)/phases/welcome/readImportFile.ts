import type { ZipImportResult } from "@/lib/importers/zipImporter";
import { applicationImportSchema } from "@/lib/schemas/importSchema";

export type ImportKind = "application" | "linkedin" | "xing" | "pdf";
const MAX_TEXT_BYTES = 2 * 1024 * 1024;

function assertTextSize(file: File) {
  if (file.size > MAX_TEXT_BYTES) throw new Error("JSON- und CSV-Dateien dürfen höchstens 2 MB groß sein.");
}

async function readJson(file: File): Promise<ZipImportResult> {
  assertTextSize(file);
  let parsed: unknown;
  try { parsed = JSON.parse(await file.text()); } catch {
    throw new Error("Die Datei enthält kein gültiges JSON.");
  }
  const validated = applicationImportSchema.safeParse(parsed);
  if (!validated.success) {
    const error = validated.error.issues.at(0);
    throw new Error(error ? `${error.path.join(".")}: ${error.message}` : "Die Importdatei entspricht nicht dem erwarteten Format.");
  }
  return { data: validated.data, attachmentFiles: [], warnings: [] };
}

async function readXingCsv(file: File): Promise<ZipImportResult> {
  assertTextSize(file);
  const [{ parseXingExport }, text] = await Promise.all([import("@/lib/importers/xingParser"), file.text()]);
  const name = file.name.replace(/\.csv$/i, "") || "Profil";
  // fromEntries creates own data keys; names such as __proto__ cannot change the prototype.
  const result = parseXingExport(Object.fromEntries([[name, text]]));
  return { ...result, attachmentFiles: [] };
}

export async function readImportFile(kind: Exclude<ImportKind, "pdf">, file: File, onProgress: (progress: number) => void): Promise<ZipImportResult> {
  const extension = file.name.toLowerCase();
  if (kind === "application" && extension.endsWith(".json")) return readJson(file);
  if (kind === "xing" && extension.endsWith(".csv")) return readXingCsv(file);
  if (!extension.endsWith(".zip")) throw new Error("Bitte eine Datei im angegebenen JSON-, ZIP- oder CSV-Format auswählen.");
  const { importFromZip } = await import("@/lib/importers/zipImporter");
  return importFromZip(file, onProgress);
}
