"use client";

import { Star } from "lucide-react";
import type { SkillLevel } from "@/types/skills";

// ─── Star Rating Component ────────────────────────────────
export function StarRating({
  value,
  onChange,
  readonly = false,
}: {
  value: SkillLevel;
  onChange?: (level: SkillLevel) => void;
  readonly?: boolean;
}) {
  return (
    <div className="flex gap-0.5">
      {([1, 2, 3, 4, 5] as SkillLevel[]).map((level) => (
        <button
          key={level}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(level)}
          className={`p-0.5 ${readonly ? "cursor-default" : "cursor-pointer hover:scale-110"} transition-transform`}
          aria-label={`${level} von 5 Sternen`}
        >
          <Star
            className={`w-4 h-4 ${
              level <= value
                ? "fill-amber-400 text-amber-400"
                : "fill-none text-muted-foreground/40"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
