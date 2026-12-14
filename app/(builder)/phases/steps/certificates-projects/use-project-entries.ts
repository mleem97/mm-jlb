"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import type { ProjectFormData } from "@/lib/schemas/certificateProjectFormSchema";
import { toProject } from "./model";

export function useProjectEntries() {
  const t = useTranslations("common");
  const { projects, addProject, updateProject, removeProject } = useApplicationStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  function save(data: ProjectFormData, id?: string) {
    const entry = toProject(data);
    if (id && id !== "new") updateProject(id, entry);
    else addProject({ id: crypto.randomUUID(), ...entry });
    setEditingId(null);
    toast.success(t("success"));
  }
  function remove() {
    if (deleteId === null) return;
    removeProject(deleteId);
    setDeleteId(null);
    toast.success(t("success"));
  }
  return { entries: projects, editingId, setEditingId, deleteId, setDeleteId, save, remove,
    editing: projects.find((project) => project.id === editingId) };
}
