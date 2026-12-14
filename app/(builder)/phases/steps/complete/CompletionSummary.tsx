"use client";

import {
  Briefcase,
  Download,
  FileText,
  Paperclip
} from "lucide-react";
import { m as motion } from "motion/react";
import { useMemo } from "react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";

import { useCompletionTime } from "./useCompletionTime";

export function CompletionSummary() {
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

  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.0, duration: 0.5 }}
    >
      <Card className="p-6 space-y-4">
        <h2 className="text-lg font-semibold">{t("summary")}</h2>

        <div className="grid gap-3 text-sm">
          <div className="flex items-start gap-3">
            <FileText className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
            <div>
              <span className="text-muted-foreground">{t("nameLabel")}</span>{" "}
              <span className="font-medium">{fullName}</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Briefcase className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
            <div>
              <span className="text-muted-foreground">{t("companyLabel")}</span>{" "}
              <span className="font-medium">
                {jobPosting?.companyName || t("notSpecified")}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Briefcase className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
            <div>
              <span className="text-muted-foreground">{t("jobTitleLabel")}</span>{" "}
              <span className="font-medium">
                {jobPosting?.jobTitle || t("notSpecified")}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Paperclip className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
            <div>
              <span className="text-muted-foreground">{t("documentsLabel")}</span>{" "}
              <span className="font-medium">
                {documentsCreated.length > 0
                  ? documentsCreated.join(", ")
                  : t("noDocsSelected")}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Download className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
            <div>
              <span className="text-muted-foreground">{t("exportFormatLabel")}</span>{" "}
              <Badge variant="secondary" className="ml-1">
                {formatLabel}
              </Badge>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t text-xs text-muted-foreground">
          {completionDate && t("completedAt", {
            date: completionDate.toLocaleDateString(undefined, {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            }),
            time: completionDate.toLocaleTimeString(undefined, {
              hour: "2-digit",
              minute: "2-digit",
            }),
          })}
        </div>
      </Card>
    </motion.div>

  );
}
