"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useApplicationStore } from "@/store/applicationStore";
import { softSkillSuggestions } from "@/lib/data/skillSuggestions";

const presetNames = new Set(softSkillSuggestions.map((skill) => skill.name.toLowerCase()));

export function useSoftSkills() {
  const { skills, addSkill, removeSkill } = useApplicationStore();
  const [customInput, setCustomInput] = useState("");
  const entries = useMemo(() => skills.filter((skill) => skill.category === "soft"), [skills]);
  const selected = useMemo(() => new Set(entries.map((skill) => skill.name.toLowerCase())), [entries]);
  const custom = useMemo(() => entries.filter((skill) => !presetNames.has(skill.name.toLowerCase())), [entries]);
  function add(name: string) {
    addSkill({ id: crypto.randomUUID(), name, category: "soft", level: 3 });
    toast.success(`${name} hinzugefügt`);
  }
  function remove(id: string, name: string) { removeSkill(id); toast.success(`${name} entfernt`); }
  function toggle(name: string) {
    const existing = entries.find((skill) => skill.name.toLowerCase() === name.toLowerCase());
    if (existing) remove(existing.id, name);
    else add(name);
  }
  function addCustom() {
    const name = customInput.trim();
    if (!name) return;
    if (selected.has(name.toLowerCase())) { toast.error("Dieser Soft Skill ist bereits vorhanden"); return; }
    add(name);
    setCustomInput("");
  }
  return { entries, selected, custom, customInput, setCustomInput, toggle, addCustom, remove };
}
