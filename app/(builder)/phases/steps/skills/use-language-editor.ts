"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useApplicationStore } from "@/store/applicationStore";
import { languageSuggestions } from "@/lib/data/skillSuggestions";
import type { Language, LanguageLevel } from "@/types/skills";
import { isLanguageLevel } from "./constants";

interface LanguageDraft { id?: string; name: string; level: LanguageLevel }

export function availableLanguageNames(languages: readonly Language[], editingId?: string) {
  const existing = new Set(languages.filter((language) => language.id !== editingId)
    .map((language) => language.name.toLowerCase()));
  const current = languages.find((language) => language.id === editingId)?.name;
  const options = current ? new Set([...languageSuggestions, current]) : new Set(languageSuggestions);
  return Array.from(options).filter((name) => !existing.has(name.toLowerCase()));
}

function saveLanguage(draft: LanguageDraft, languages: readonly Language[]) {
  const name = draft.name.trim();
  if (!name) {
    toast.error("Bitte wählen Sie eine Sprache aus");
    return false;
  }
  if (languages.some((language) => language.id !== draft.id && language.name.toLowerCase() === name.toLowerCase())) {
    toast.error("Diese Sprache ist bereits vorhanden");
    return false;
  }
  const store = useApplicationStore.getState();
  if (draft.id) store.updateLanguage(draft.id, { name, level: draft.level });
  else store.addLanguage({ id: crypto.randomUUID(), name, level: draft.level });
  toast.success(`${name} ${draft.id ? "aktualisiert" : "hinzugefügt"}`);
  return true;
}

export function useLanguageEditor(languages: readonly Language[]) {
  const [draft, setDraft] = useState<LanguageDraft | null>(null);
  const available = useMemo(() => availableLanguageNames(languages, draft?.id), [languages, draft?.id]);
  function start(id?: string) {
    const language = languages.find((entry) => entry.id === id);
    if (id && !language) return;
    setDraft({ id: language?.id, name: language?.name ?? "", level: language?.level ?? "B1" });
  }
  function changeName(name: string) {
    if (name !== "" && !available.some((option) => option === name)) return;
    setDraft((current) => current ? { ...current, name } : current);
  }
  function changeLevel(level: string) {
    if (isLanguageLevel(level)) setDraft((current) => current ? { ...current, level } : current);
  }
  function save() {
    if (draft && saveLanguage(draft, languages)) setDraft(null);
  }
  function cancel() { setDraft(null); }
  return { draft, available, start, changeName, changeLevel, save, cancel };
}
