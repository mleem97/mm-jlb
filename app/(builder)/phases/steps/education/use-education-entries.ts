"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import type { EducationFormData } from "@/lib/schemas/educationFormSchema";
import { toEducation } from "./model";

export function useEducationEntries() {
  const t = useTranslations("common");
  const { education, addEducation, updateEducation, removeEducation, reorderEducation } = useApplicationStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  function save(data: EducationFormData, id?: string) {
    const entry = toEducation(data);
    if (id && id !== "new") updateEducation(id, entry);
    else addEducation({ id: crypto.randomUUID(), ...entry });
    setEditingId(null);
    toast.success(t("success"));
  }
  function remove() {
    if (deleteId === null) return;
    removeEducation(deleteId);
    setDeleteId(null);
    toast.success(t("success"));
  }
  return { entries: education, editingId, setEditingId, deleteId, setDeleteId, save, remove,
    reorder: reorderEducation, editing: education.find((entry) => entry.id === editingId) };
}
