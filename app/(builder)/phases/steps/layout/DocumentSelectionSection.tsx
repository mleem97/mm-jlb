"use client";

import {
  BookOpen,
  FileText,
  Image as ImageIcon
} from "lucide-react";
import { m as motion } from "motion/react";

import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import { DocCard } from "./LayoutCards";

export function DocumentSelectionSection() {
  const t = useTranslations("step7");
  const documentSelection = useApplicationStore((state) => state.documentSelection);
  const setDocumentSelection = useApplicationStore((state) => state.setDocumentSelection);
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <FileText className="h-5 w-5 text-primary" />
        {t("documentSelection")}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <DocCard
          icon={<FileText className="h-5 w-5" />}
          title={t("coverLetter")}
          description={t("coverLetterDesc")}
          checked={documentSelection.includeCoverLetter}
          recommended
          onChange={(checked) => { setDocumentSelection({ includeCoverLetter: checked }); }}
        />
        <DocCard
          icon={<BookOpen className="h-5 w-5" />}
          title={t("cv")}
          description={t("cvDesc")}
          checked={documentSelection.includeCV}
          recommended
          onChange={(checked) => { setDocumentSelection({ includeCV: checked }); }}
        />
        <DocCard
          icon={<ImageIcon className="h-5 w-5" />}
          title={t("coverPage")}
          description={t("coverPageDesc")}
          checked={documentSelection.includeCoverPage}
          onChange={(checked) => { setDocumentSelection({ includeCoverPage: checked }); }}
        />
      </div>
    </motion.section>
  );
}
