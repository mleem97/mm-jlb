"use client";

import { useId } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useTranslations } from "@/i18n/client";
import { EMAIL_TEMPLATE_OPTIONS } from "@/lib/email/templates";
import type { useEmailDraft } from "@/lib/email/useDraft";

export function EmailDraftFields({ draft }: { draft: ReturnType<typeof useEmailDraft> }) {
  const t = useTranslations("email");
  const id = useId();
  return <div className="space-y-3">
    <div className="flex items-center gap-2">
      <span className="text-xs text-muted-foreground">{t("template")}:</span>
      {EMAIL_TEMPLATE_OPTIONS.map((template) => <Button key={template.value} type="button" variant="ghost" size="sm" className="h-7 text-xs"
        onClick={() => { draft.applyTemplate(template.value); }}>{template.label}</Button>)}
    </div>
    <div className="space-y-1">
      <Label htmlFor={id + "-to"} className="text-sm">{t("to")}</Label>
      <Input id={id + "-to"} type="email" placeholder="bewerbung@firma.de" value={draft.to}
        onChange={(event) => { draft.setTo(event.target.value); }} />
    </div>
    <div className="space-y-1">
      <Label htmlFor={id + "-subject"} className="text-sm">{t("subject")}</Label>
      <Input id={id + "-subject"} placeholder="Bewerbung als..." maxLength={200} value={draft.subject}
        onChange={(event) => { draft.updateSubject(event.target.value); }} />
    </div>
    <div className="space-y-1">
      <Label htmlFor={id + "-body"} className="text-sm">{t("body")}</Label>
      <Textarea id={id + "-body"} placeholder="Sehr geehrte Damen und Herren..." maxLength={50_000} rows={5} value={draft.body}
        onChange={(event) => { draft.updateBody(event.target.value); }} />
    </div>
    <p className="text-xs text-muted-foreground">{t("attachPdf")}</p>
  </div>;
}
