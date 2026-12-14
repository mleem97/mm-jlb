"use client";

import { useWatch, type UseFormReturn } from "react-hook-form";
import { useTranslations } from "@/i18n/client";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ProjectFormData } from "@/lib/schemas/certificateProjectFormSchema";
import { YearMonthField } from "../form-controls/year-month-field";

interface ProjectFieldsProps { form: UseFormReturn<ProjectFormData> }

export function ProjectDescriptionField({ form }: ProjectFieldsProps) {
  const t = useTranslations("step5");
  const value = useWatch({ control: form.control, name: "description" });
  const error = form.formState.errors.description;
  const countColor = value.length > 500 ? "text-destructive" : value.length > 450 ? "text-amber-500" : "text-muted-foreground";
  return (
    <div>
      <Label htmlFor="proj-description">{t("projectDescription")} *</Label>
      <Textarea id="proj-description" {...form.register("description")} rows={4} maxLength={500}
        placeholder="Kurze Beschreibung des Projekts, Ihrer Aufgaben und der erzielten Ergebnisse..."
        aria-required aria-invalid={Boolean(error)} aria-describedby="proj-description-info"
        className={error ? "border-destructive" : ""} />
      <div id="proj-description-info" className="flex justify-between mt-1">
        {error ? <p className="text-xs text-destructive">{error.message}</p> : <span />}
        <p className={`text-xs ${countColor}`}>{value.length}/500</p>
      </div>
    </div>
  );
}

export function ProjectDateFields({ form }: ProjectFieldsProps) {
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
