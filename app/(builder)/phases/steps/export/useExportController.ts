"use client";

import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";

import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import type { ExportFormat } from "@/types/exportConfig";
import { downloadApplication, PdfExportUnavailableError } from "./downloadApplication";

function valueOrFallback(value: string | undefined, fallback: string): string {
  const text = value ?? "";
  return text.length > 0 ? text : fallback;
}

function buildExportFileName(
  lastName: string,
  companyName: string | undefined,
  format: ExportFormat,
): string {
  const safeLast = valueOrFallback(lastName, "Bewerbung").replace(/[^a-zA-Z0-9äöüÄÖÜß_-]/g, "_");
  const safeCompany = valueOrFallback(companyName, "Firma").replace(/[^a-zA-Z0-9äöüÄÖÜß_-]/g, "_");
  const ext = format === "zip" ? "zip" : format === "json" ? "json" : "pdf";
  return `Bewerbung_${safeLast}_${safeCompany}.${ext}`;
}

export function useExportController() {
  const store = useApplicationStore();
  const t = useTranslations("step9");
  const {
    personalData,
    jobPosting,
    exportConfig,
    addTrackerEntry,
  } = store;

  const [isExporting, setIsExporting] = useState(false);

  const fileName = useMemo(
    () => buildExportFileName(personalData.lastName, jobPosting?.companyName, exportConfig.format),
    [personalData.lastName, jobPosting?.companyName, exportConfig.format],
  );

  // ── Export handler ────────────────────────────────────────
  const handleExport = useCallback(async () => {
    setIsExporting(true);

    try {
      await downloadApplication(exportConfig.format, useApplicationStore.getState());

      // Auto-create tracker entry
      const entry = {
        id: crypto.randomUUID(),
        companyName: valueOrFallback(jobPosting?.companyName, "Unbekannt"),
        jobTitle: valueOrFallback(jobPosting?.jobTitle, "Unbekannt"),
        appliedAt: new Date().toISOString(),
        // Downloading prepares a draft; delivery is a separate action.
        status: "entwurf" as const,
        exportFormat: exportConfig.format,
      };
      addTrackerEntry(entry);

      toast.success(t("exportSuccess"));
    } catch (error) {
      const message = error instanceof PdfExportUnavailableError
        ? t("pdfNotAvailable")
        : error instanceof Error ? error.message : t("exportFailed");
      toast.error(message);
    } finally {
      setIsExporting(false);
    }
  }, [exportConfig.format, jobPosting, addTrackerEntry, t]);

  return { fileName, isExporting, handleExport, exportConfig };
}
