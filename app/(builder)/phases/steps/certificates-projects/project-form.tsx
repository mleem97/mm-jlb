"use client";

import { submitForm } from "@/lib/forms/submit";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "@/i18n/client";
import { projectFormSchema, type ProjectFormData } from "@/lib/schemas/certificateProjectFormSchema";
import type { Project } from "@/types/project";
import { EntryForm } from "../form-controls/entry-form";
import { TextField } from "../form-controls/text-field";
import { projectDefaults } from "./model";
import { ProjectDateFields, ProjectDescriptionField } from "./project-fields";

interface ProjectFormProps {
  project?: Project;
  editingId: string;
  onSave: (data: ProjectFormData, id?: string) => void;
  onCancel: () => void;
}

export function ProjectForm({ project, editingId, onSave, onCancel }: ProjectFormProps) {
  const t = useTranslations("step5");
  const tc = useTranslations("common");
  const form = useForm<ProjectFormData>({
    resolver: zodResolver(projectFormSchema), defaultValues: projectDefaults(project), mode: "onChange",
  });
  return (
    <EntryForm title={editingId !== "new" ? tc("edit") : t("addProject")} onCancel={onCancel}
      onSubmit={submitForm(form.handleSubmit((data) => { onSave(data, editingId); }))}>
      <div className="grid md:grid-cols-2 gap-4">
        <TextField form={form} id="proj-name" name="name" label={t("projectName")} required placeholder="E-Commerce Plattform Redesign" />
        <TextField form={form} id="proj-role" name="role" label="Rolle (optional)" placeholder="Lead Developer" />
      </div>
      <ProjectDescriptionField form={form} />
      <TextField form={form} id="proj-url" name="url" label={`${t("projectUrl")} (${tc("optional")})`} placeholder="https://github.com/..." />
      <TextField form={form} id="proj-technologies" name="technologies" label={t("technologies")}
        placeholder="React, TypeScript, Node.js, PostgreSQL" note="Trennen Sie Technologien durch Kommas" />
      <ProjectDateFields form={form} />
    </EntryForm>
  );
}
