"use client";

import { Lightbulb, Trash2 } from "lucide-react";
import { m, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Language, LanguageLevel } from "@/types/skills";

function levelVariant(level: LanguageLevel) {
  if (level === "Muttersprache") return "success";
  if (level.startsWith("C")) return "default";
  if (level.startsWith("B")) return "secondary";
  return "outline";
}

interface LanguageActions { onEdit: (id: string) => void; onDelete: (id: string) => void }

function LanguageRow({ language, onEdit, onDelete }: LanguageActions & { language: Language }) {
  return (
    <m.div layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.2 }}
      className="flex items-center justify-between rounded-lg border bg-card px-4 py-3 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="font-medium">{language.name}</span>
        <Badge variant={levelVariant(language.level)}>{language.level}</Badge>
      </div>
      <div className="flex items-center gap-1">
        <Button type="button" variant="ghost" size="sm" className="h-8 w-8 p-0"
          onClick={() => { onEdit(language.id); }} aria-label={`${language.name} bearbeiten`}>
          <Lightbulb className="w-4 h-4" />
        </Button>
        <Button type="button" variant="ghost" size="sm"
          className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
          onClick={() => { onDelete(language.id); }} aria-label={`${language.name} löschen`}>
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </m.div>
  );
}

export function LanguageList({ languages, ...actions }: LanguageActions & { languages: Language[] }) {
  return (
    <div className="space-y-2">
      <AnimatePresence mode="popLayout">
        {languages.map((language) => <LanguageRow key={language.id} language={language} {...actions} />)}
      </AnimatePresence>
    </div>
  );
}
