"use client";

import { submitForm } from "@/lib/forms/submit";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  ChevronRight
} from "lucide-react";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useTranslations } from "@/i18n/client";
import {
  JOB_SOURCE_LABELS,
  jobPostingFormSchema,
  type JobPostingFormData
} from "@/lib/schemas/coverLetterFormSchema";
import { useApplicationStore } from "@/store/applicationStore";

import { selectClassName } from "./constants";

export function SubStepJobPosting({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const { jobPosting, setJobPosting } = useApplicationStore();
  const t = useTranslations("step6");
  const tc = useTranslations("common");

  const defaultValues: JobPostingFormData = {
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

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<JobPostingFormData>({
    resolver: zodResolver(jobPostingFormSchema),
    defaultValues,
    mode: "onChange",
  });

  const onSubmit = useCallback(
    (data: JobPostingFormData) => {
      setJobPosting({
        companyName: data.companyName,
        companyAddress:
          data.companyStreet || data.companyZip || data.companyCity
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
      });
      toast.success(t("jobInfoSaved"));
      onComplete();
    },
    [setJobPosting, onComplete, t],
  );

  return (
    <form onSubmit={submitForm(handleSubmit(onSubmit))} className="space-y-6">
      {/* Company Name */}
      <div className="space-y-2">
        <Label htmlFor="companyName">
          {t("companyName")} <span className="text-destructive">*</span>
        </Label>
        <Input
          id="companyName"
          placeholder="z. B. Musterfirma GmbH"
          {...register("companyName")}
        />
        {errors.companyName && (
          <p className="text-sm text-destructive">{errors.companyName.message}</p>
        )}
      </div>

      {/* Company Address */}
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">{t("companyAddress")}</legend>
        <div className="grid sm:grid-cols-[1fr_120px_1fr] gap-3">
          <div className="space-y-1">
            <Label htmlFor="companyStreet">{t("street")}</Label>
            <Input
              id="companyStreet"
              placeholder="Musterstraße 1"
              {...register("companyStreet")}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="companyZip">{t("zip")}</Label>
            <Input
              id="companyZip"
              placeholder="12345"
              {...register("companyZip")}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="companyCity">{t("city")}</Label>
            <Input
              id="companyCity"
              placeholder="Berlin"
              {...register("companyCity")}
            />
          </div>
        </div>
      </fieldset>

      {/* Contact Person */}
      <div className="space-y-2">
        <Label htmlFor="contactPerson">{t("contactPerson")}</Label>
        <Input
          id="contactPerson"
          placeholder="z. B. Frau Müller"
          {...register("contactPerson")}
        />
      </div>

      {/* Job Title */}
      <div className="space-y-2">
        <Label htmlFor="jobTitle">
          {t("jobTitle")} <span className="text-destructive">*</span>
        </Label>
        <Input
          id="jobTitle"
          placeholder="z. B. Senior Frontend-Entwickler"
          {...register("jobTitle")}
        />
        {errors.jobTitle && (
          <p className="text-sm text-destructive">{errors.jobTitle.message}</p>
        )}
      </div>

      {/* Reference Number */}
      <div className="space-y-2">
        <Label htmlFor="referenceNumber">{t("referenceNumber")}</Label>
        <Input
          id="referenceNumber"
          placeholder="z. B. REF-2026-042"
          {...register("referenceNumber")}
        />
      </div>

      {/* Source */}
      <div className="space-y-2">
        <Label htmlFor="source">{t("source")}</Label>
        <select id="source" className={selectClassName} {...register("source")}>
          <option value="">{tc("pleaseSelect")}</option>
          {Object.entries(JOB_SOURCE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {/* Job Description Text */}
      <div className="space-y-2">
        <Label htmlFor="jobDescriptionText">
          {t("jobDescription")}
        </Label>
        <Textarea
          id="jobDescriptionText"
          placeholder={t("jobDescriptionPlaceholder")}
          rows={5}
          {...register("jobDescriptionText")}
        />
      </div>

      <div className="flex justify-end pt-2">
        <Button type="submit" className="gap-2">
          {tc("saveAndContinue")}
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
}
