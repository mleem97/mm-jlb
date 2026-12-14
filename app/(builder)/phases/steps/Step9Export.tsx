"use client";

import {
  CheckCircle2,
  ChevronLeft,
  Download,
  Lightbulb,
  Loader2
} from "lucide-react";
import { m as motion } from "motion/react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useTranslations } from "@/i18n/client";

import { AtsCheckSection } from "./export/AtsCheckSection";
import { EmailExportSection } from "./export/EmailExportSection";
import { ExportFormatSection } from "./export/ExportFormatSection";
import { ExportTrackerSection } from "./export/ExportTrackerSection";
import { useExportController } from "./export/useExportController";

const CURRENT_STEP = 9;
const TOTAL_STEPS = 9;

export default function Step9Export() {
  const t = useTranslations("step9");
  const tc = useTranslations("common");
  const { fileName, isExporting, handleExport, exportConfig } = useExportController();
  const progress = Math.round((CURRENT_STEP / TOTAL_STEPS) * 100);

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* ── Progress Bar ─────────────────────────────────── */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">
            {tc("stepOf", { current: CURRENT_STEP, total: TOTAL_STEPS })}: {t("title")}
          </span>
          <span className="text-sm text-muted-foreground">{progress}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="space-y-8">
        {/* ── Smart Tips ────────────────────────────────── */}
        <Card className="p-4 bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
          <div className="flex gap-3">
            <Lightbulb className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium text-amber-800 dark:text-amber-200">{tc("tips")}</p>
              <ul className="text-sm text-amber-700 dark:text-amber-300 space-y-1">
                {[t("tip1"), t("tip2"), t("tip3")].map((tip) => (
                  <li key={tip}>• {tip}</li>
                ))}
              </ul>
            </div>
          </div>
        </Card>

        <AtsCheckSection />

        <ExportFormatSection />

        {/* ── Section 9.2: Download ─────────────────────── */}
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

            <Button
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

        <EmailExportSection />

        <ExportTrackerSection />

        {/* ── Navigation ────────────────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-6 border-t">
          <Button asChild variant="outline" className="gap-2">
            <Link href="/phases/anlagen">
              <ChevronLeft className="h-4 w-4" />
              {tc("back")}
            </Link>
          </Button>
          <Button asChild className="gap-2">
            <Link href="/phases/abschluss">
              {tc("finish")}
              <CheckCircle2 className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
