"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useTranslations } from "@/i18n/client";
import { coverLetterMetaFormSchema, type CoverLetterMetaFormData } from "@/lib/schemas/coverLetterFormSchema";
import { useApplicationStore } from "@/store/applicationStore";

export function useCoverLetterMetaForm(onComplete: () => void) {
  const { coverLetterMeta, setCoverLetterMeta } = useApplicationStore();
  const t = useTranslations("step6");
  const form = useForm<CoverLetterMetaFormData>({
    resolver: zodResolver(coverLetterMetaFormSchema),
    defaultValues: {
      entryDate: coverLetterMeta?.entryDate ?? "",
      salaryExpectation: coverLetterMeta?.salaryExpectation ?? "",
      noticePeriod: coverLetterMeta?.noticePeriod ?? "",
    },
    mode: "onChange",
  });
  const onSubmit = useCallback((data: CoverLetterMetaFormData) => {
    const hasData = data.entryDate || data.salaryExpectation || data.noticePeriod;
    setCoverLetterMeta(hasData ? {
      entryDate: data.entryDate || undefined,
      salaryExpectation: data.salaryExpectation || undefined,
      noticePeriod: data.noticePeriod || undefined,
    } : null);
    toast.success(t("mandatoryInfoSaved"));
    onComplete();
  }, [setCoverLetterMeta, onComplete, t]);
  return { form, onSubmit };
}
