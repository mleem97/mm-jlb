"use client";

import { useTranslations } from "@/i18n/client";
import { AtsCheckSection } from "./export/AtsCheckSection";
import { EmailExportSection } from "./export/EmailExportSection";
import { ExportFormatSection } from "./export/ExportFormatSection";
import { ExportTrackerSection } from "./export/ExportTrackerSection";
import { useExportController } from "./export/useExportController";
import { ExportDownloadSection } from "./export/view/ExportDownloadSection";
import { ExportStepProgress, ExportStepTips, ExportStepNavigation } from "./export/view/ExportStepOverview";

export default function Step9Export() {
  const t = useTranslations("step9");
  const tc = useTranslations("common");
  const exportController = useExportController();
  return (
    <div className="max-w-4xl mx-auto p-6">
      <ExportStepProgress t={t} tc={tc} />
      <div className="space-y-8">
        <ExportStepTips t={t} tc={tc} />
        <AtsCheckSection />
        <ExportFormatSection />
        <ExportDownloadSection t={t} {...exportController} />
        <EmailExportSection />
        <ExportTrackerSection />
        <ExportStepNavigation tc={tc} />
      </div>
    </div>
  );
}
