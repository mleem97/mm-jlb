import type { ReactNode } from "react";
import { Briefcase, Download, FileText, Paperclip } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { useCompletionSummary } from "./useCompletionSummary";

type Summary = ReturnType<typeof useCompletionSummary>;

function SummaryLine({ icon: Icon, label, children }: {
  icon: typeof FileText;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
      <div>
        <span className="text-muted-foreground">{label}</span>{" "}
        {children}
      </div>
    </div>
  );
}

export function CompletionSummaryDetails({ t, jobPosting, fullName, documentsCreated, formatLabel }:
  Pick<Summary, "t" | "jobPosting" | "fullName" | "documentsCreated" | "formatLabel">) {
  return (
    <div className="grid gap-3 text-sm">
      <SummaryLine icon={FileText} label={t("nameLabel")}>
        <span className="font-medium">{fullName}</span>
      </SummaryLine>
      <SummaryLine icon={Briefcase} label={t("companyLabel")}>
        <span className="font-medium">{jobPosting?.companyName || t("notSpecified")}</span>
      </SummaryLine>
      <SummaryLine icon={Briefcase} label={t("jobTitleLabel")}>
        <span className="font-medium">{jobPosting?.jobTitle || t("notSpecified")}</span>
      </SummaryLine>
      <SummaryLine icon={Paperclip} label={t("documentsLabel")}>
        <span className="font-medium">
          {documentsCreated.length > 0 ? documentsCreated.join(", ") : t("noDocsSelected")}
        </span>
      </SummaryLine>
      <SummaryLine icon={Download} label={t("exportFormatLabel")}>
        <Badge variant="secondary" className="ml-1">{formatLabel}</Badge>
      </SummaryLine>
    </div>
  );
}

export function CompletionTimestamp({ t, completionDate }: Pick<Summary, "t" | "completionDate">) {
  return (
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
  );
}
