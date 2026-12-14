"use client";

import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/i18n/client";
import { submitForm } from "@/lib/forms/submit";
import { CompanyNameField, CompanyAddressFields, JobContactFields, JobDescriptionFields } from "./JobPostingFields";
import { useJobPostingForm } from "./useJobPostingForm";

export function SubStepJobPosting({ onComplete }: { onComplete: () => void }) {
  const tc = useTranslations("common");
  const { form, onSubmit } = useJobPostingForm(onComplete);
  return (
    <form onSubmit={submitForm(form.handleSubmit(onSubmit))} className="space-y-6">
      <CompanyNameField form={form} />
      <CompanyAddressFields form={form} />
      <JobContactFields form={form} />
      <JobDescriptionFields form={form} />
      <div className="flex justify-end pt-2">
        <Button type="submit" className="gap-2">
          {tc("saveAndContinue")}
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
}
