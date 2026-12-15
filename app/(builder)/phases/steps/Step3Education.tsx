"use client";

import { useMemo } from "react";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import { getSmartTips } from "./education/constants";
import { totalWorkYears } from "./education/model";
import { EducationForm } from "./education/education-form";
import { EducationList } from "./education/education-list";
import { useEducationEntries } from "./education/use-education-entries";
import { DeleteConfirmation } from "./form-controls/delete-confirmation";
import { StepNavigation } from "./form-controls/step-navigation";
import { StepProgress } from "./form-controls/step-progress";
import { StepSidebar } from "./form-controls/step-sidebar";
import { useDraftWarning } from "./form-controls/use-draft-warning";
import { useRotatingTip } from "./form-controls/use-rotating-tip";

export default function Step3Education() {
  const t = useTranslations("step3");
  const { workExperience, lastSaved } = useApplicationStore();
  const model = useEducationEntries();
  const tips = useMemo(() => getSmartTips(totalWorkYears(workExperience)), [workExperience]);
  const tip = useRotatingTip(tips);
  useDraftWarning(model.editingId !== null);
  return (
    <div className="max-w-5xl mx-auto p-6">
      <StepProgress step={3} title={t("title")} percent={33} />
      <div className="grid lg:grid-cols-[300px_1fr] gap-8">
        <StepSidebar tip={tip} lastSaved={lastSaved}>
          <div className="border-t pt-3">
            <p className="text-sm font-medium mb-1">{model.entries.length} {model.entries.length === 1 ? "Abschluss" : "Abschlüsse"} erfasst</p>
          </div>
        </StepSidebar>
        <div className="space-y-6">
          {model.editingId !== null ? (
            <EducationForm key={model.editingId} education={model.editing} editingId={model.editingId}
              onSave={model.save} onCancel={() => { model.setEditingId(null); }} />
          ) : <EducationList model={model} />}
          {model.editingId === null && <StepNavigation backHref="/phases/berufserfahrung" nextHref="/phases/skills" />}
        </div>
      </div>
      <DeleteConfirmation open={model.deleteId !== null} onClose={() => { model.setDeleteId(null); }}
        onConfirm={model.remove} title={t("deleteConfirm")}
        description="Diese Aktion kann nicht rückgängig gemacht werden. Der Abschluss wird unwiderruflich entfernt." />
    </div>
  );
}
