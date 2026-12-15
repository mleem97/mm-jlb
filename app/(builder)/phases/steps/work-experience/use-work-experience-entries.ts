"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import type { WorkExperienceFormData } from "@/lib/schemas/workExperienceFormSchema";
import type { WorkExperience } from "@/types/workExperience";
import { detectGaps, type GapInfo } from "@/lib/utils/gapDetection";
import { explainGaps, toWorkExperience, type GapExplanation } from "./model";

export function useWorkGaps(entries: WorkExperience[]) {
  const t = useTranslations("common");
  const [explanations, setExplanations] = useState<ReadonlyMap<string, GapExplanation>>(() => new Map());
  const gaps = useMemo(() => explainGaps(detectGaps(entries), explanations), [entries, explanations]);
  const byPosition = useMemo(() => new Map(gaps.map((gap) => [gap.afterPositionId, gap])), [gaps]);
  function explain(key: string, type: GapInfo["explanationType"], text?: string) {
    setExplanations((previous) => new Map(previous).set(key, { type, text }));
    toast.success(t("success"));
  }
  return { gaps, byPosition, explain };
}

export function useWorkExperienceEntries() {
  const t = useTranslations("common");
  const { workExperience, addWorkExperience, updateWorkExperience, removeWorkExperience, reorderWorkExperience } = useApplicationStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  function save(data: WorkExperienceFormData, id?: string) {
    const entry = toWorkExperience(data);
    if (id && id !== "new") updateWorkExperience(id, entry);
    else addWorkExperience({ ...entry, id: crypto.randomUUID() });
    toast.success(t("success"));
    setEditingId(null);
  }
  function remove() {
    if (deleteId === null) return;
    removeWorkExperience(deleteId);
    setDeleteId(null);
    toast.success(t("success"));
  }
  return { entries: workExperience, editingId, setEditingId, deleteId, setDeleteId, save, remove,
    reorder: reorderWorkExperience, editing: workExperience.find((entry) => entry.id === editingId) };
}
