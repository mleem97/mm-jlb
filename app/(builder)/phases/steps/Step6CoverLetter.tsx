"use client";

import { CoverLetterProgress, CoverLetterSidebar } from "./cover-letter/view/CoverLetterOverview";
import { CoverLetterStepTabs, CoverLetterStepContent, CoverLetterStepNavigation } from "./cover-letter/view/CoverLetterWorkflow";
import { useCoverLetterStep } from "./cover-letter/view/useCoverLetterStep";

export default function Step6CoverLetter() {
  const model = useCoverLetterStep();
  return (
    <div className="max-w-5xl mx-auto p-6">
      <CoverLetterProgress model={model} />
      <div className="grid lg:grid-cols-[300px_1fr] gap-8">
        <CoverLetterSidebar model={model} />
        <div className="space-y-8">
          <CoverLetterStepTabs model={model} />
          <CoverLetterStepContent model={model} />
          <CoverLetterStepNavigation model={model} />
        </div>
      </div>
    </div>
  );
}
