"use client";

import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";
import { useApplicationStore } from "@/store/applicationStore";
import { useTranslations } from "@/i18n/client";
import { generateEmailContent, getEmailTemplateLabel, type EmailTemplate } from "./templates";

export function useEmailDraft() {
  const t = useTranslations("email");
  const { personalData, jobPosting } = useApplicationStore();
  const [to, setTo] = useState("");
  const [draft, setDraft] = useState<ReturnType<typeof generateEmailContent> | null>(null);
  const templateData = useMemo(() => ({
    // Empty names are intentional placeholders for a draft, rather than nullish defaults.
    firstName: personalData.firstName || "Max",
    lastName: personalData.lastName || "Mustermann",
    jobTitle: jobPosting?.jobTitle || "die ausgeschriebene Stelle",
    companyName: jobPosting?.companyName || "Ihr Unternehmen",
    contactPerson: jobPosting?.contactPerson,
  }), [personalData.firstName, personalData.lastName, jobPosting]);
  const defaultContent = useMemo(() => generateEmailContent("formal", templateData), [templateData]);
  const content = draft ?? defaultContent;
  const applyTemplate = useCallback((template: EmailTemplate) => {
    setDraft(generateEmailContent(template, templateData));
    toast.success(t("templateApplied", { name: getEmailTemplateLabel(template) }));
  }, [templateData, t]);
  const updateSubject = (subject: string) => {
    setDraft((current) => ({ ...(current ?? defaultContent), subject }));
  };
  const updateBody = (body: string) => {
    setDraft((current) => ({ ...(current ?? defaultContent), body }));
  };
  return { to, setTo, ...content, updateSubject, updateBody, applyTemplate };
}
