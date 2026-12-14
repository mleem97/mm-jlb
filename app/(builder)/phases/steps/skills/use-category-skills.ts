"use client";

import { useMemo } from "react";
import { toast } from "sonner";
import { useApplicationStore } from "@/store/applicationStore";
import { getSkillSuggestions } from "@/lib/data/skillSuggestions";
import type { SkillCategory, SkillLevel } from "@/types/skills";

export function useCategorySkills(category: SkillCategory) {
  const { skills, addSkill, updateSkill, removeSkill } = useApplicationStore();
  const entries = useMemo(() => skills.filter((skill) => skill.category === category), [skills, category]);
  const suggestions = useMemo(() => getSkillSuggestions(category), [category]);
  const existingNames = useMemo(() => entries.map((skill) => skill.name), [entries]);
  function add(name: string) {
    addSkill({ id: crypto.randomUUID(), name, category, level: 3 });
    toast.success(`${name} hinzugefügt`);
  }
  function level(id: string, value: SkillLevel) { updateSkill(id, { level: value }); }
  function remove(id: string, name: string) { removeSkill(id); toast.success(`${name} entfernt`); }
  return { entries, suggestions, existingNames, add, level, remove };
}
