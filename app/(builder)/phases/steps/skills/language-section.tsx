"use client";

import { useState } from "react";
import { Globe, Info, Plus } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DeleteConfirmation } from "../form-controls/delete-confirmation";
import { LanguageList } from "./language-list";
import { LanguageForm } from "./language-form";
import { useLanguageEditor } from "./use-language-editor";

export function LanguageSection() {
  const t = useTranslations("languages");
  const { languages, removeLanguage } = useApplicationStore();
  const editor = useLanguageEditor(languages);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  function confirmDelete() {
    const language = languages.find((entry) => entry.id === deleteId);
    if (!language) return;
    removeLanguage(language.id);
    setDeleteId(null);
    toast.success(`${language.name} entfernt`);
  }
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Globe className="w-5 h-5 text-sky-500" />
        <h3 className="font-semibold text-base">Sprachen</h3>
        {languages.length > 0 && <Badge variant="secondary" className="ml-auto">{languages.length}</Badge>}
      </div>
      <div className="flex items-start gap-2 rounded-md bg-sky-50 dark:bg-sky-950/30 p-3 text-sm text-sky-700 dark:text-sky-300">
        <Info className="w-4 h-4 mt-0.5 shrink-0" />
        <span>GER-Stufen: A1–A2 Grundkenntnisse, B1–B2 Selbstständig, C1–C2 Kompetent, Muttersprache</span>
      </div>
      <LanguageList languages={languages} onEdit={editor.start} onDelete={setDeleteId} />
      <AnimatePresence>{editor.draft && <LanguageForm key={editor.draft.id ?? "new"} editor={editor} />}</AnimatePresence>
      {!editor.draft && (
        <Button type="button" variant="outline" onClick={() => { editor.start(); }} className="gap-2 w-full">
          <Plus className="w-4 h-4" />{t("addLanguage")}
        </Button>
      )}
      <DeleteConfirmation open={deleteId !== null} onClose={() => { setDeleteId(null); }}
        onConfirm={confirmDelete} description="Diese Sprache wird unwiderruflich aus Ihrem Profil entfernt." />
    </div>
  );
}
