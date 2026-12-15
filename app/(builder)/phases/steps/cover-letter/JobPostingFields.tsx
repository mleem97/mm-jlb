import type { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useTranslations } from "@/i18n/client";
import { JOB_SOURCE_LABELS, type JobPostingFormData } from "@/lib/schemas/coverLetterFormSchema";
import { selectClassName } from "./constants";

type Props = { form: UseFormReturn<JobPostingFormData> };

export function CompanyNameField({ form }: Props) {
  const { register, formState: { errors } } = form;
  const t = useTranslations("step6");
  return <>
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
  </>;
}

export function CompanyAddressFields({ form }: Props) {
  const { register } = form;
  const t = useTranslations("step6");
  return <>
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
  </>;
}

export function JobContactFields({ form }: Props) {
  const { register, formState: { errors } } = form;
  const t = useTranslations("step6");
  return <>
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
  </>;
}

export function JobDescriptionFields({ form }: Props) {
  const { register } = form;
  const t = useTranslations("step6");
  const tc = useTranslations("common");
  return <>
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
  </>;
}
