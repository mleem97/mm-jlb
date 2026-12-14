"use client";

import {
  Archive,
  CheckCircle2,
  Database,
  FileText
} from "lucide-react";
import { AnimatePresence, m as motion } from "motion/react";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import type { ExportFormat } from "@/types/exportConfig";

export function ExportFormatSection() {
  const t = useTranslations("step9");
  const exportConfig = useApplicationStore((state) => state.exportConfig);
  const setExportConfig = useApplicationStore((state) => state.setExportConfig);
  // ── Format selection helper ────────────────────────────
  const formatOptions: {
    value: ExportFormat;
    label: string;
    description: string;
    icon: typeof FileText;
  }[] = [
      {
        value: "pdf",
        label: t("pdf"),
        description: t("pdfDescription"),
        icon: FileText,
      },
      {
        value: "zip",
        label: t("zip"),
        description: t("zipDescription"),
        icon: Archive,
      },
      {
        value: "json",
        label: t("json"),
        description: t("jsonDescription"),
        icon: Database,
      },
    ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="text-lg font-semibold mb-4">{t("selectFormat")}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {formatOptions.map(({ value, label, description, icon: Icon }) => (
          <button
            key={value}
            type="button"
            onClick={() => { setExportConfig({ format: value }); }}
            className={`
                  relative flex flex-col items-center gap-3 rounded-xl border-2 p-6
                  transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-200 cursor-pointer text-center
                  ${exportConfig.format === value
                ? "border-primary bg-primary/5 shadow-md"
                : "border-muted hover:border-primary/40 hover:bg-muted/50"
              }
                `}
          >
            <Icon
              className={`h-8 w-8 ${exportConfig.format === value ? "text-primary" : "text-muted-foreground"}`}
            />
            <div>
              <p className="font-medium">{label}</p>
              <p className="text-xs text-muted-foreground mt-1">{description}</p>
            </div>
            {exportConfig.format === value && (
              <motion.div
                layoutId="format-indicator"
                className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary flex items-center justify-center"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              >
                <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
              </motion.div>
            )}
          </button>
        ))}
      </div>

      {/* PDF sub-options */}
      <AnimatePresence>
        {exportConfig.format === "pdf" && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="mt-4 space-y-3"
          >
            <Label className="text-sm font-medium">{t("pdfMode")}</Label>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => { setExportConfig({ pdfMode: "single" }); }}
                className={`flex-1 rounded-lg border p-3 text-sm text-left transition-colors ${exportConfig.pdfMode === "single"
                  ? "border-primary bg-primary/5"
                  : "border-muted hover:border-primary/40"
                  }`}
              >
                <span className="font-medium">{t("singleDocument")}</span>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {t("singleDocumentDesc")}
                </p>
              </button>
              <button
                type="button"
                onClick={() => { setExportConfig({ pdfMode: "bundle" }); }}
                className={`flex-1 rounded-lg border p-3 text-sm text-left transition-colors ${exportConfig.pdfMode === "bundle"
                  ? "border-primary bg-primary/5"
                  : "border-muted hover:border-primary/40"
                  }`}
              >
                <span className="font-medium">{t("applicationBundle")}</span>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {t("applicationBundleDesc")}
                </p>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Include attachments checkbox */}
      <AnimatePresence>
        {(exportConfig.format === "zip" ||
          (exportConfig.format === "pdf" && exportConfig.pdfMode === "bundle")) && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="mt-4"
            >
              <div className="flex items-center gap-2">
                <Checkbox
                  id="includeAttachments"
                  checked={exportConfig.includeAttachments}
                  onCheckedChange={(checked) => { setExportConfig({ includeAttachments: checked === true }); }
                  }
                />
                <Label htmlFor="includeAttachments" className="text-sm cursor-pointer">
                  {t("includeAttachments")}
                </Label>
              </div>
            </motion.div>
          )}
      </AnimatePresence>
    </motion.section>

  );
}
