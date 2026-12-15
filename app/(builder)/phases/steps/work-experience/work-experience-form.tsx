"use client";

import { submitForm } from "@/lib/forms/submit";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "@/i18n/client";
import { workExperienceFormSchema, type WorkExperienceFormData } from "@/lib/schemas/workExperienceFormSchema";
import type { WorkExperience } from "@/types/workExperience";
import { EntryForm } from "../form-controls/entry-form";
import { TextField } from "../form-controls/text-field";
import { workExperienceDefaults } from "./model";
import { WorkDateFields } from "./work-date-fields";

interface WorkExperienceFormProps {
  position?: WorkExperience;
  editingId: string;
  onSave: (data: WorkExperienceFormData, id?: string) => void;
  onCancel: () => void;
}

export function WorkExperienceForm({ position, editingId, onSave, onCancel }: WorkExperienceFormProps) {
  const t = useTranslations("step2");
  const tc = useTranslations("common");
  const form = useForm<WorkExperienceFormData>({
    resolver: zodResolver(workExperienceFormSchema), defaultValues: workExperienceDefaults(position), mode: "onChange",
  });
  return (
    <EntryForm title={editingId !== "new" ? tc("edit") : t("addEntry")} onCancel={onCancel}
      onSubmit={submitForm(form.handleSubmit((data) => { onSave(data, editingId); }))}>
      <div className="grid md:grid-cols-2 gap-4">
        <TextField form={form} name="company" label={t("employer")} required placeholder="Acme GmbH" />
        <TextField form={form} name="jobTitle" label={t("position")} required placeholder="Software Engineer" />
      </div>
      <TextField form={form} name="location" label={t("location")} placeholder="Berlin" />
      <WorkDateFields form={form} />
      <TextField form={form} name="tasks" label={t("tasks")} rows={4}
        placeholder={"Backend-Entwicklung mit Node.js\nCode Reviews durchführen\nCI/CD-Pipelines aufsetzen"}
        note="Jede Zeile wird als separate Aufgabe gespeichert" />
      <TextField form={form} name="achievements" label="Erfolge (eine pro Zeile, optional)" rows={3}
        placeholder={"Performance um 40% verbessert\nTeamgröße von 3 auf 8 skaliert"}
        note='Tipp: Erfolge quantifizierbar beschreiben (z.B. "+20% Umsatz")' />
      <TextField form={form} name="description" label="Beschreibung (optional)" rows={2}
        placeholder="Kurze Beschreibung der Position oder des Unternehmens..." />
    </EntryForm>
  );
}
