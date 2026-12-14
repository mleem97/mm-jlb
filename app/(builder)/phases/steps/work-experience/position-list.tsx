"use client";

import { Briefcase } from "lucide-react";
import { useTranslations } from "@/i18n/client";
import { EntryListActions } from "../form-controls/entry-list-actions";
import { SortableEntryList } from "../form-controls/sortable-entry-list";
import { SortablePositionCard } from "./position-card";
import { GapWarning } from "./gap-warning";
import type { useWorkExperienceEntries, useWorkGaps } from "./use-work-experience-entries";

export function PositionList({ model, gaps }: {
  model: ReturnType<typeof useWorkExperienceEntries>;
  gaps: ReturnType<typeof useWorkGaps>;
}) {
  const t = useTranslations("step2");
  return (
    <EntryListActions empty={model.entries.length === 0} title={t("noEntries")} addLabel={t("addEntry")}
      description="Fügen Sie Ihre bisherigen Positionen hinzu, um Ihren Lebenslauf zu vervollständigen."
      icon={Briefcase} onAdd={() => { model.setEditingId("new"); }}>
      <SortableEntryList entries={model.entries} onReorder={model.reorder}>
        {model.entries.map((position) => {
          const gap = gaps.byPosition.get(position.id);
          return (
            <div key={position.id}>
              <SortablePositionCard position={position} onEdit={model.setEditingId} onDelete={model.setDeleteId} />
              {gap && <div className="my-2"><GapWarning gap={gap} onExplain={gaps.explain} /></div>}
            </div>
          );
        })}
      </SortableEntryList>
    </EntryListActions>
  );
}
