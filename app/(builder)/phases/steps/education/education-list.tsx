"use client";

import { GraduationCap } from "lucide-react";
import { useTranslations } from "@/i18n/client";
import { EntryListActions } from "../form-controls/entry-list-actions";
import { SortableEntryList } from "../form-controls/sortable-entry-list";
import { SortableEducationCard } from "./education-card";
import type { useEducationEntries } from "./use-education-entries";

export function EducationList({ model }: { model: ReturnType<typeof useEducationEntries> }) {
  const t = useTranslations("step3");
  return (
    <EntryListActions empty={model.entries.length === 0} title={t("noEntries")} addLabel={t("addEntry")}
      description="Fügen Sie Ihre Abschlüsse und Ausbildungen hinzu, um Ihren Lebenslauf zu vervollständigen."
      icon={GraduationCap} onAdd={() => { model.setEditingId("new"); }}>
      <SortableEntryList entries={model.entries} onReorder={model.reorder}>
        {model.entries.map((entry) => <SortableEducationCard key={entry.id} education={entry}
          onEdit={model.setEditingId} onDelete={model.setDeleteId} />)}
      </SortableEntryList>
    </EntryListActions>
  );
}
