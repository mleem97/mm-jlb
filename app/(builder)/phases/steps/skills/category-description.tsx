"use client";

import { useId, useState } from "react";
import { ChevronRight, Lightbulb } from "lucide-react";
import { m as motion, AnimatePresence } from "motion/react";
import { skillCategoryDescriptions } from "@/lib/data/skillSuggestions";
import type { SkillCategory } from "@/types/skills";

// ─── Skill Category Description Component ────────────────
export function SkillCategoryDescription({ category }: { category: SkillCategory }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const descriptionId = useId();
  const info = skillCategoryDescriptions.find((d) => d.category === category);
  if (!info) return null;

  return (
    <div className="rounded-lg border border-muted bg-muted/30 p-4 space-y-2">
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={descriptionId}
        onClick={() => { setIsExpanded(!isExpanded); }}
        className="flex items-center gap-2 w-full text-left group"
      >
        <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
        <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
          Was sind {info.title}?
        </span>
        <ChevronRight
          className={`w-4 h-4 ml-auto text-muted-foreground transition-transform ${isExpanded ? "rotate-90" : ""}`}
        />
      </button>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            id={descriptionId}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pt-2">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {info.description}
              </p>
              <div className="rounded-md bg-amber-50 dark:bg-amber-950/30 p-3">
                <p className="text-sm font-medium text-amber-800 dark:text-amber-200 mb-1">
                  💡 Wie finde ich meine {info.title.split(" (")[0]}?
                </p>
                <p className="text-sm text-amber-700 dark:text-amber-300 leading-relaxed">
                  {info.howToIdentify}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
