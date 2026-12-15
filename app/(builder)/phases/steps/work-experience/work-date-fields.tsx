"use client";

import { useWatch, type UseFormReturn } from "react-hook-form";
import { useTranslations } from "@/i18n/client";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { WorkExperienceFormData } from "@/lib/schemas/workExperienceFormSchema";
import { YearMonthField } from "../form-controls/year-month-field";

export function WorkDateFields({ form }: { form: UseFormReturn<WorkExperienceFormData> }) {
  const t = useTranslations("step2");
  const [startDate, endDate, isCurrentJob] = useWatch({ control: form.control, name: ["startDate", "endDate", "isCurrentJob"] });
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div>
        <YearMonthField name="startDate" label="Startdatum" required value={startDate}
          onChange={(value) => { form.setValue("startDate", value, { shouldValidate: true, shouldDirty: true }); }}
          error={form.formState.errors.startDate?.message} />
        <input type="hidden" {...form.register("startDate")} />
      </div>
      <div>
        <YearMonthField name="endDate" label="Enddatum" required={!isCurrentJob} disabled={isCurrentJob} value={endDate}
          onChange={(value) => { form.setValue("endDate", value, { shouldValidate: true, shouldDirty: true }); }}
          error={form.formState.errors.endDate?.message} />
        <input type="hidden" {...form.register("endDate")} />
        <div className="flex items-center gap-2 mt-2">
          <Checkbox id="isCurrentJob" checked={isCurrentJob} onCheckedChange={(checked) => {
            form.setValue("isCurrentJob", checked, { shouldValidate: true, shouldDirty: true });
            if (checked) form.setValue("endDate", "", { shouldValidate: true, shouldDirty: true });
          }} />
          <Label htmlFor="isCurrentJob" className="text-sm font-normal cursor-pointer">{t("current")}</Label>
        </div>
      </div>
    </div>
  );
}
