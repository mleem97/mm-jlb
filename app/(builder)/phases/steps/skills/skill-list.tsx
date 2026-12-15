"use client";

import { X } from "lucide-react";
import { m, AnimatePresence } from "motion/react";
import type { Skill, SkillLevel } from "@/types/skills";
import { StarRating } from "./star-rating";

interface SkillListProps {
  skills: Skill[];
  onLevelChange: (id: string, level: SkillLevel) => void;
  onRemove: (id: string, name: string) => void;
}

export function SkillList({ skills, onLevelChange, onRemove }: SkillListProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <AnimatePresence mode="popLayout">
        {skills.map((skill) => (
          <m.div key={skill.id} layout initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2 shadow-sm">
            <span className="text-sm font-medium">{skill.name}</span>
            <StarRating value={skill.level} onChange={(level) => { onLevelChange(skill.id, level); }} />
            <button type="button" onClick={() => { onRemove(skill.id, skill.name); }}
              className="ml-1 p-0.5 rounded-full hover:bg-destructive/10 transition-colors"
              aria-label={`${skill.name} entfernen`}>
              <X className="w-3.5 h-3.5 text-muted-foreground hover:text-destructive" />
            </button>
          </m.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
