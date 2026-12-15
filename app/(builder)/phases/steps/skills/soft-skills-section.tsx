"use client";

import { Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CATEGORY_LABELS, CATEGORY_ICONS, MAX_SOFT_SKILLS } from "./constants";
import { SkillCategoryDescription } from "./category-description";
import { useSoftSkills } from "./use-soft-skills";
import { SoftSkillPresets, CustomSoftSkills } from "./soft-skill-controls";

export function SoftSkillsSection() {
  const model = useSoftSkills();
  const exceeded = model.entries.length > MAX_SOFT_SKILLS;
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="text-lg">{CATEGORY_ICONS.soft}</span>
        <h3 className="font-semibold text-base">{CATEGORY_LABELS.soft}</h3>
        <Badge variant={exceeded ? "warning" : "secondary"} className="ml-auto">
          {model.entries.length}{exceeded && " ⚠"}
        </Badge>
      </div>
      <SkillCategoryDescription category="soft" />
      {exceeded && (
        <div className="flex items-start gap-2 rounded-md bg-amber-50 dark:bg-amber-950/30 p-3 text-sm text-amber-700 dark:text-amber-300">
          <Info className="w-4 h-4 mt-0.5 shrink-0" />
          <span>Sie haben mehr als {MAX_SOFT_SKILLS} Soft Skills gewählt. Wir empfehlen max. {MAX_SOFT_SKILLS} — wählen Sie die relevantesten für die Zielposition.</span>
        </div>
      )}
      <SoftSkillPresets model={model} />
      <CustomSoftSkills model={model} />
    </div>
  );
}
