import type JSZip from "jszip";
import { ZIP_LIMITS } from "./zipLimits";

// JSZip documents this public API, but its bundled 3.x types omit the method:
// https://stuk.github.io/jszip/documentation/api_zipobject/internal_stream.html
declare module "jszip" {
  interface JSZipObject {
    internalStream(type: "uint8array"): JSZipStreamHelper<Uint8Array>;
  }
}

export interface ExtractionBudget { bytes: number }

function joinChunks(chunks: Uint8Array[], length: number): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return bytes;
}

/** Stop inflation as soon as the real output exceeds either budget. */
export function readZipEntry(entry: JSZip.JSZipObject, maximum: number, budget: ExtractionBudget): Promise<Uint8Array<ArrayBuffer>> {
  return new Promise((resolve, reject) => {
    const stream = entry.internalStream("uint8array");
    const chunks: Uint8Array[] = [];
    let length = 0;
    let failed = false;
    stream.on("data", (chunk) => {
      if (failed) return;
      length += chunk.byteLength;
      budget.bytes += chunk.byteLength;
      if (length > maximum || budget.bytes > ZIP_LIMITS.expandedBytes) {
        failed = true;
        stream.pause();
        chunks.length = 0;
        reject(new Error(`Die entpackte Datei ${entry.name} überschreitet die zulässige Größe.`));
        return;
      }
      chunks.push(chunk);
    });
    stream.on("error", (error) => { if (!failed) { failed = true; reject(error); } });
    stream.on("end", () => { if (!failed) resolve(joinChunks(chunks, length)); });
    stream.resume();
  });
}

export async function readZipText(entry: JSZip.JSZipObject, budget: ExtractionBudget): Promise<string> {
  const bytes = await readZipEntry(entry, ZIP_LIMITS.textBytes, budget);
  try { return new TextDecoder("utf-8", { fatal: true }).decode(bytes); }
  catch { throw new Error(`Die Datei ${entry.name} enthält keinen gültigen UTF-8-Text.`); }
}
