"use client";

import { useWatch, type UseFormReturn } from "react-hook-form";
import { useTranslations } from "@/i18n/client";
import { Label } from "@/components/ui/label";
import type { EducationFormData } from "@/lib/schemas/educationFormSchema";
import { TextField } from "../form-controls/text-field";
import { YearMonthField } from "../form-controls/year-month-field";
import { EDUCATION_TYPES, selectClassName } from "./constants";

export function EducationIdentityFields({ form }: { form: UseFormReturn<EducationFormData> }) {
  const t = useTranslations("step3");
  const error = form.formState.errors.type;
  return (
    <>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="type">{t("type")} *</Label>
          <select id="type" className={`${selectClassName} ${error ? "border-destructive" : ""}`}
            {...form.register("type")} aria-invalid={Boolean(error)} aria-describedby={error ? "type-error" : undefined}>
            {EDUCATION_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
          {error && <p id="type-error" className="text-xs text-destructive mt-1">{error.message}</p>}
        </div>
        <TextField form={form} name="institution" label={t("institution")} required placeholder="Technische Universität München" />
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <TextField form={form} name="degree" label={t("degree")} placeholder="Master of Science" />
        <TextField form={form} name="fieldOfStudy" label={t("fieldOfStudy")} placeholder="Informatik" />
      </div>
    </>
  );
}

export function EducationDateFields({ form }: { form: UseFormReturn<EducationFormData> }) {
  const [startDate, endDate] = useWatch({ control: form.control, name: ["startDate", "endDate"] });
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div>
        <YearMonthField name="startDate" label="Startdatum" required value={startDate}
          onChange={(value) => { form.setValue("startDate", value, { shouldValidate: true, shouldDirty: true }); }}
          error={form.formState.errors.startDate?.message} />
        <input type="hidden" {...form.register("startDate")} />
      </div>
      <div>
        <YearMonthField name="endDate" label="Enddatum (optional)" value={endDate}
          onChange={(value) => { form.setValue("endDate", value, { shouldValidate: true, shouldDirty: true }); }}
          error={form.formState.errors.endDate?.message} />
        <input type="hidden" {...form.register("endDate")} />
      </div>
    </div>
  );
}
