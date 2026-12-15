"use client";

import { submitForm } from "@/lib/forms/submit";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "@/i18n/client";
import { educationFormSchema, type EducationFormData } from "@/lib/schemas/educationFormSchema";
import type { Education } from "@/types/education";
import { EntryForm } from "../form-controls/entry-form";
import { TextField } from "../form-controls/text-field";
import { educationDefaults } from "./model";
import { EducationDateFields, EducationIdentityFields } from "./education-fields";

interface EducationFormProps {
  education?: Education;
  editingId: string;
  onSave: (data: EducationFormData, id?: string) => void;
  onCancel: () => void;
}

export function EducationForm({ education, editingId, onSave, onCancel }: EducationFormProps) {
  const t = useTranslations("step3");
  const tc = useTranslations("common");
  const form = useForm<EducationFormData>({
    resolver: zodResolver(educationFormSchema), defaultValues: educationDefaults(education), mode: "onChange",
  });
  return (
    <EntryForm title={editingId !== "new" ? tc("edit") : t("addEntry")} onCancel={onCancel}
      onSubmit={submitForm(form.handleSubmit((data) => { onSave(data, editingId); }))}>
      <EducationIdentityFields form={form} />
      <EducationDateFields form={form} />
      <div className="max-w-xs"><TextField form={form} name="grade" label={t("grade")} placeholder='z.B. "1,7" oder "gut"' /></div>
      <TextField form={form} name="description" label={t("description_field")} rows={3}
        placeholder="z.B. Schwerpunkt Machine Learning, Thesis: Optimierung neuronaler Netze" />
    </EntryForm>
  );
}
