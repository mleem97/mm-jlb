"use client";

import { AttachmentDropzone } from "./attachments/AttachmentDropzone";
import { AttachmentIndex } from "./attachments/AttachmentIndex";
import { AttachmentPreview } from "./attachments/AttachmentPreview";
import { CURRENT_STEP, TOTAL_STEPS } from "./attachments/constants";
import { useAttachmentManager } from "./attachments/useAttachmentManager";
import { AttachmentListSection } from "./attachments/view/AttachmentListSection";
import { AttachmentDeleteDialog } from "./attachments/view/AttachmentDeleteDialog";
import { AttachmentStepNavigation } from "./attachments/view/AttachmentStepNavigation";
import { DocumentStepProgress, DocumentStepSidebar } from "./layout/view/DocumentStepOverview";

export default function Step8Attachments() {
  const model = useAttachmentManager();
  return (
    <div className="max-w-5xl mx-auto p-6">
      <DocumentStepProgress t={model.t} tc={model.tc} progress={model.progressPercent}
        currentStep={CURRENT_STEP} totalSteps={TOTAL_STEPS} />
      <div className="grid lg:grid-cols-[1fr_300px] gap-8">
        <div className="space-y-6">
          <AttachmentDropzone {...model} />
          {model.attachments.length > 0 && <AttachmentListSection model={model} />}
          {model.attachments.length > 0 && <AttachmentIndex {...model} />}
        </div>
        <DocumentStepSidebar t={model.t} tc={model.tc} lastSaved={model.lastSaved} />
      </div>
      <AttachmentStepNavigation model={model} />
      <AttachmentDeleteDialog model={model} />
      <AttachmentPreview url={model.previewUrl} onClose={model.closePreview} />
    </div>
  );
}
