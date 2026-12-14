"use client";

import { Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { SkillCategory } from "@/types/skills";
import { getSkillCategoryPresentation } from "./constants";
import { AutocompleteInput } from "./autocomplete-input";
import { SkillCategoryDescription } from "./category-description";
import { SkillList } from "./skill-list";
import { useCategorySkills } from "./use-category-skills";

export function SkillSection({ category, infoText }: { category: SkillCategory; infoText?: string }) {
  const model = useCategorySkills(category);
  const presentation = getSkillCategoryPresentation(category);
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="text-lg">{presentation.icon}</span>
        <h3 className="font-semibold text-base">{presentation.label}</h3>
        {model.entries.length > 0 && <Badge variant="secondary" className="ml-auto">{model.entries.length}</Badge>}
      </div>
      <SkillCategoryDescription category={category} />
      {infoText && (
        <div className="flex items-start gap-2 rounded-md bg-sky-50 dark:bg-sky-950/30 p-3 text-sm text-sky-700 dark:text-sky-300">
          <Info className="w-4 h-4 mt-0.5 shrink-0" /><span>{infoText}</span>
        </div>
      )}
      <AutocompleteInput suggestions={model.suggestions} existingNames={model.existingNames}
        onAdd={model.add} placeholder={`${presentation.label} eingeben...`} />
      <SkillList skills={model.entries} onLevelChange={model.level} onRemove={model.remove} />
    </div>
  );
}
