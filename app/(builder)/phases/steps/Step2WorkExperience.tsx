"use client";

import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import { smartTips } from "./work-experience/constants";
import { WorkExperienceForm } from "./work-experience/work-experience-form";
import { PositionList } from "./work-experience/position-list";
import { useWorkExperienceEntries, useWorkGaps } from "./work-experience/use-work-experience-entries";
import { DeleteConfirmation } from "./form-controls/delete-confirmation";
import { StepNavigation } from "./form-controls/step-navigation";
import { StepProgress } from "./form-controls/step-progress";
import { StepSidebar } from "./form-controls/step-sidebar";
import { useDraftWarning } from "./form-controls/use-draft-warning";
import { useRotatingTip } from "./form-controls/use-rotating-tip";

export default function Step2WorkExperience() {
  const t = useTranslations("step2");
  const lastSaved = useApplicationStore((state) => state.lastSaved);
  const model = useWorkExperienceEntries();
  const gaps = useWorkGaps(model.entries);
  const tip = useRotatingTip(smartTips);
  useDraftWarning(model.editingId !== null);
  return (
    <div className="max-w-5xl mx-auto p-6">
      <StepProgress step={2} title={t("title")} percent={22} />
      <div className="grid lg:grid-cols-[300px_1fr] gap-8">
        <StepSidebar tip={tip} lastSaved={lastSaved}>
          <div className="border-t pt-3">
            <p className="text-sm font-medium mb-1">{model.entries.length} Position{model.entries.length !== 1 ? "en" : ""} erfasst</p>
            {gaps.gaps.length > 0 && <p className="text-xs text-amber-600">
              {gaps.gaps.filter((gap) => !gap.explanationType).length} ungeklärte Lücke(n)
            </p>}
          </div>
        </StepSidebar>
        <div className="space-y-6">
          {model.editingId !== null ? (
            <WorkExperienceForm key={model.editingId} position={model.editing} editingId={model.editingId}
              onSave={model.save} onCancel={() => { model.setEditingId(null); }} />
          ) : <PositionList model={model} gaps={gaps} />}
          {model.editingId === null && <StepNavigation backHref="/phases/persoenliche-daten" nextHref="/phases/ausbildung" />}
        </div>
      </div>
      <DeleteConfirmation open={model.deleteId !== null} onClose={() => { model.setDeleteId(null); }}
        onConfirm={model.remove} title={t("deleteConfirm")}
        description="Diese Aktion kann nicht rückgängig gemacht werden. Die Position wird unwiderruflich entfernt." />
    </div>
  );
}
