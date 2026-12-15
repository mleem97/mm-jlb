"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useTranslations } from "@/i18n/client";
import { jobPostingFormSchema, type JobPostingFormData } from "@/lib/schemas/coverLetterFormSchema";
import { useApplicationStore } from "@/store/applicationStore";
import type { JobPosting } from "@/types/jobPosting";

function defaultJobPosting(jobPosting: JobPosting | null): JobPostingFormData {
  return {
    companyName: jobPosting?.companyName ?? "",
    companyStreet: jobPosting?.companyAddress?.street ?? "",
    companyZip: jobPosting?.companyAddress?.zip ?? "",
    companyCity: jobPosting?.companyAddress?.city ?? "",
    contactPerson: jobPosting?.contactPerson ?? "",
    jobTitle: jobPosting?.jobTitle ?? "",
    referenceNumber: jobPosting?.referenceNumber ?? "",
    source: jobPosting?.source,
    jobDescriptionText: jobPosting?.jobDescriptionText ?? "",
  };
}

function jobPostingFromForm(data: JobPostingFormData): JobPosting {
  return {
    companyName: data.companyName,
    companyAddress: data.companyStreet || data.companyZip || data.companyCity
      ? {
        street: data.companyStreet || undefined,
        zip: data.companyZip || undefined,
        city: data.companyCity || undefined,
      }
      : undefined,
    contactPerson: data.contactPerson || undefined,
    jobTitle: data.jobTitle,
    referenceNumber: data.referenceNumber || undefined,
    source: data.source,
    jobDescriptionText: data.jobDescriptionText || undefined,
  };
}

export function useJobPostingForm(onComplete: () => void) {
  const { jobPosting, setJobPosting } = useApplicationStore();
  const t = useTranslations("step6");
  const form = useForm<JobPostingFormData>({
    resolver: zodResolver(jobPostingFormSchema),
    defaultValues: defaultJobPosting(jobPosting),
    mode: "onChange",
  });
  const onSubmit = useCallback((data: JobPostingFormData) => {
    setJobPosting(jobPostingFromForm(data));
    toast.success(t("jobInfoSaved"));
    onComplete();
  }, [setJobPosting, onComplete, t]);
  return { form, onSubmit };
}
