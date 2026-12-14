"use client";

import { CheckCircle2 } from "lucide-react";
import { m } from "motion/react";
import { useTranslations } from "@/i18n/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LANGUAGE_LEVELS, getLanguageLevelLabel, selectClassName } from "./constants";
import type { useLanguageEditor } from "./use-language-editor";

export function LanguageForm({ editor }: { editor: ReturnType<typeof useLanguageEditor> }) {
  const t = useTranslations("common");
  const { draft } = editor;
  if (!draft) return null;
  return (
    <m.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
      <Card className="p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <Label htmlFor="language-select">Sprache</Label>
            <select id="language-select" className={selectClassName} value={draft.name}
              onChange={(event) => { editor.changeName(event.target.value); }}>
              <option value="">Sprache wählen...</option>
              {editor.available.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
          <div>
            <Label htmlFor="level-select">Niveau</Label>
            <select id="level-select" className={selectClassName} value={draft.level}
              onChange={(event) => { editor.changeLevel(event.target.value); }}>
              {LANGUAGE_LEVELS.map((level) => <option key={level} value={level}>{getLanguageLevelLabel(level)}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-2 justify-end">
          <Button type="button" variant="outline" size="sm" onClick={editor.cancel}>{t("cancel")}</Button>
          <Button type="button" size="sm" onClick={editor.save} disabled={!draft.name} className="gap-1">
            <CheckCircle2 className="w-4 h-4" />
            {draft.id ? t("edit") : t("add")}
          </Button>
        </div>
      </Card>
    </m.div>
  );
}
