import { downloadJson } from "@/lib/export/jsonExport";
import { downloadZip } from "@/lib/export/zipExport";
import type { ApplicationState } from "@/types/application";
import type { ExportFormat } from "@/types/exportConfig";

export class PdfExportUnavailableError extends Error {}

/** Perform the selected download; UI state and tracker changes belong to the caller. */
export async function downloadApplication(format: ExportFormat, state: ApplicationState): Promise<void> {
  switch (format) {
    case "json":
      downloadJson(state);
      return;
    case "zip":
      await downloadZip(state);
      return;
    case "pdf":
      try {
        const { downloadPdf } = await import("@/lib/export/pdfExport");
        await downloadPdf(state);
      } catch {
        throw new PdfExportUnavailableError("PDF generation failed.");
      }
  }
}
