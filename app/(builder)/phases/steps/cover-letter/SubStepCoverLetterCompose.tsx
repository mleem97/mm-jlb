"use client";

import { PenLine, Sparkles } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { AiLetterForm } from "./AiLetterForm";
import { ManualLetterForm } from "./ManualLetterForm";
import { useCoverLetterCompose } from "./useCoverLetterCompose";

export function SubStepCoverLetterCompose({ onComplete }: { onComplete: () => void; }) {
  const controller = useCoverLetterCompose(onComplete);
  const { t, mode, setMode } = controller;
  return (
    <div className="space-y-6">
      <div className="flex gap-2 p-1 bg-muted rounded-lg w-fit">
        <button
          type="button"
          onClick={() => { setMode("ai"); }}
          aria-pressed={mode === "ai"}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${mode === "ai"
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"}`}
        >
          <Sparkles className="w-4 h-4" />
          {t("ai")}
        </button>
        <button
          type="button"
          onClick={() => { setMode("manual"); }}
          aria-pressed={mode === "manual"}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${mode === "manual"
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"}`}
        >
          <PenLine className="w-4 h-4" />
          {t("manual")}
        </button>
      </div>
      <AnimatePresence mode="wait">
        {mode === "ai"
          ? <AiLetterForm key="ai" {...controller} />
          : <ManualLetterForm key="manual" {...controller} />}
      </AnimatePresence>
    </div>
  );
}
