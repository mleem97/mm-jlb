"use client";

import { useMemo } from "react";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import { useCompletionTime } from "./useCompletionTime";

export function useCompletionSummary() {
  const t = useTranslations("step10");
  const personalData = useApplicationStore((s) => s.personalData);
  const jobPosting = useApplicationStore((s) => s.jobPosting);
  const coverLetter = useApplicationStore((s) => s.coverLetter);
  const attachments = useApplicationStore((s) => s.attachments);
  const exportConfig = useApplicationStore((s) => s.exportConfig);
  const documentSelection = useApplicationStore((s) => s.documentSelection);

  const completionDate = useCompletionTime();

  const fullName = useMemo(() => {
    const parts = [personalData.firstName, personalData.lastName].filter(Boolean);
    return parts.length > 0 ? parts.join(" ") : t("notSpecified");
  }, [personalData.firstName, personalData.lastName, t]);

  const documentsCreated = useMemo(() => {
    const docs: string[] = [];
    if (documentSelection.includeCV) docs.push(t("cvLabel"));
    if (documentSelection.includeCoverLetter && coverLetter) docs.push(t("coverLetterLabel"));
    if (documentSelection.includeCoverPage) docs.push(t("coverPageLabel"));
    if (attachments.length > 0)
      docs.push(attachments.length > 1 ? t("attachmentsCount", { count: attachments.length }) : t("attachmentCount", { count: attachments.length }));
    return docs;
  }, [documentSelection, coverLetter, attachments, t]);

  const formatLabel = useMemo(() => {
    switch (exportConfig.format) {
      case "zip": return t("zipArchive");
      case "json": return "JSON";
      case "pdf": return "PDF";
    }
  }, [exportConfig.format, t]);
  return { t, jobPosting, fullName, documentsCreated, formatLabel, completionDate };
}
