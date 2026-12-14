"use client";

import { CheckCircle2, Plus, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { softSkillSuggestions } from "@/lib/data/skillSuggestions";
import type { useSoftSkills } from "./use-soft-skills";

interface SoftSkillControlProps { model: ReturnType<typeof useSoftSkills> }

export function SoftSkillPresets({ model }: SoftSkillControlProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {softSkillSuggestions.map((suggestion) => {
        const selected = model.selected.has(suggestion.name.toLowerCase());
        return (
          <button key={suggestion.name} type="button" aria-pressed={selected}
            onClick={() => { model.toggle(suggestion.name); }}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${selected
              ? "bg-primary text-primary-foreground border-primary" : "bg-background text-foreground border-input hover:bg-accent"}`}>
            {selected && <CheckCircle2 className="w-3.5 h-3.5" />}{suggestion.name}
          </button>
        );
      })}
    </div>
  );
}

export function CustomSoftSkills({ model }: SoftSkillControlProps) {
  return (
    <>
      <div className="flex gap-2">
        <Input value={model.customInput} onChange={(event) => { model.setCustomInput(event.target.value); }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.nativeEvent.isComposing) { event.preventDefault(); model.addCustom(); }
          }} aria-label="Eigenen Soft Skill eingeben" placeholder="Eigenen Soft Skill eingeben..." className="flex-1" />
        <Button type="button" size="sm" variant="outline" onClick={model.addCustom}
          disabled={!model.customInput.trim()} className="gap-1 shrink-0">
          <Plus className="w-4 h-4" />Hinzufügen
        </Button>
      </div>
      {model.custom.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {model.custom.map((skill) => (
            <Badge key={skill.id} variant="outline" className="gap-1 pr-1 cursor-default">
              {skill.name}
              <button type="button" onClick={() => { model.remove(skill.id, skill.name); }}
                className="ml-0.5 p-0.5 rounded-full hover:bg-destructive/10" aria-label={`${skill.name} entfernen`}>
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </>
  );
}
