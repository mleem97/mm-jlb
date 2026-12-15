"use client";

import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/i18n/client";
import { submitForm } from "@/lib/forms/submit";
import { CoverLetterMetaInfo, CoverLetterTimingFields, NoticePeriodField } from "./CoverLetterMetaFields";
import { useCoverLetterMetaForm } from "./useCoverLetterMetaForm";

export function SubStepMeta({ onComplete }: { onComplete: () => void }) {
  const tc = useTranslations("common");
  const { form, onSubmit } = useCoverLetterMetaForm(onComplete);
  return (
    <form onSubmit={submitForm(form.handleSubmit(onSubmit))} className="space-y-6">
      <CoverLetterMetaInfo />
      <CoverLetterTimingFields form={form} />
      <NoticePeriodField form={form} />
      <div className="flex justify-end pt-2">
        <Button type="submit" className="gap-2">
          {tc("saveAndFinish")}
          <CheckCircle2 className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
}
