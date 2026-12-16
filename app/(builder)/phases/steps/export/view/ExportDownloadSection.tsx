import { Download, Loader2 } from "lucide-react";
import { m as motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { useTranslations } from "@/i18n/client";
import type { useExportController } from "../useExportController";

type Props = ReturnType<typeof useExportController> & { t: ReturnType<typeof useTranslations> };

export function ExportDownloadSection({ t, fileName, isExporting, handleExport, exportConfig }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      <h2 className="text-lg font-semibold mb-4">{t("download")}</h2>

      <Card className="p-6 space-y-4">
        <div className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{t("fileName")}: </span>
          <code className="bg-muted px-2 py-1 rounded text-xs">{fileName}</code>
        </div>

        <p id="export-contents-notice" className="text-sm text-muted-foreground">
          {t(exportConfig.format === "pdf" ? "pdfContentsNotice"
            : exportConfig.format === "zip" ? "zipPrivateNotice" : "jsonPrivateNotice")}
        </p>

        <Button
          aria-describedby="export-contents-notice"
          size="lg"
          className="w-full gap-2"
          onClick={() => { void handleExport(); }}
          disabled={isExporting}
        >
          {isExporting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              {t("creating")}
            </>
          ) : (
            <>
              <Download className="h-5 w-5" />
              {exportConfig.format === "pdf"
                ? t("downloadPdf")
                : exportConfig.format === "zip"
                  ? t("downloadZip")
                  : t("downloadJson")}
            </>
          )}
        </Button>
      </Card>
    </motion.section>
  );
}
