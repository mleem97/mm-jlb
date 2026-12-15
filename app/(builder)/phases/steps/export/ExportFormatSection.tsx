"use client";

import { m as motion } from "motion/react";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import { ExportFormatChoices, PdfModeOptions, IncludeAttachmentsOption } from "./ExportFormatControls";

export function ExportFormatSection() {
  const t = useTranslations("step9");
  const exportConfig = useApplicationStore((state) => state.exportConfig);
  const setExportConfig = useApplicationStore((state) => state.setExportConfig);
  const controls = { t, exportConfig, setExportConfig };
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="text-lg font-semibold mb-4">{t("selectFormat")}</h2>
      <ExportFormatChoices {...controls} />
      <PdfModeOptions {...controls} />
      <IncludeAttachmentsOption {...controls} />
    </motion.section>
  );
}
