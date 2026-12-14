import { MAX_FILE_SIZE, MAX_TOTAL_SIZE } from "@/lib/schemas/attachmentSchema";

const MAX_JSON_BYTES = 2 * 1024 * 1024;

export const ZIP_LIMITS = {
  archiveBytes: MAX_TOTAL_SIZE + MAX_JSON_BYTES + 1024 * 1024,
  entries: 200,
  textBytes: MAX_JSON_BYTES,
  attachmentBytes: MAX_FILE_SIZE,
  attachmentsBytes: MAX_TOTAL_SIZE,
  expandedBytes: MAX_TOTAL_SIZE + MAX_JSON_BYTES,
} as const;

function endRecordOffset(view: DataView): number {
  for (let offset = view.byteLength - 22; offset >= Math.max(0, view.byteLength - 65_557); offset -= 1) {
    if (view.getUint32(offset, true) === 0x06054b50 && offset + 22 + view.getUint16(offset + 20, true) === view.byteLength) return offset;
  }
  throw new Error("Das ZIP-Archiv besitzt kein gültiges Inhaltsverzeichnis.");
}

/** Bound the central directory before JSZip allocates one object per entry. */
export function validateZipDirectory(bytes: Uint8Array): void {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const end = endRecordOffset(view);
  const entries = view.getUint16(end + 10, true);
  const size = view.getUint32(end + 12, true);
  const start = view.getUint32(end + 16, true);
  if (view.getUint16(end + 4, true) || view.getUint16(end + 6, true) || view.getUint16(end + 8, true) !== entries) {
    throw new Error("Mehrteilige ZIP-Archive werden nicht unterstützt.");
  }
  if (entries > ZIP_LIMITS.entries) throw new Error("Das ZIP-Archiv enthält mehr als 200 Einträge.");
  if (start + size !== end) throw new Error("Das ZIP-Inhaltsverzeichnis ist ungültig oder verwendet das nicht unterstützte ZIP64-Format.");
  validateDirectoryEntries(view, start, end, entries);
}

function validateDirectoryEntries(view: DataView, start: number, end: number, expected: number): void {
  let offset = start;
  let count = 0;
  let expanded = 0;
  while (offset < end) {
    if (offset + 46 > end || view.getUint32(offset, true) !== 0x02014b50) throw new Error("Ungültiger ZIP-Eintrag.");
    count += 1;
    if (count > ZIP_LIMITS.entries) throw new Error("Das ZIP-Archiv enthält mehr als 200 Einträge.");
    expanded += view.getUint32(offset + 24, true);
    if (expanded > ZIP_LIMITS.expandedBytes) throw new Error("Das entpackte ZIP-Archiv überschreitet 52 MiB.");
    offset += 46 + view.getUint16(offset + 28, true) + view.getUint16(offset + 30, true) + view.getUint16(offset + 32, true);
  }
  if (offset !== end || count !== expected) throw new Error("Das ZIP-Inhaltsverzeichnis ist unvollständig.");
}
