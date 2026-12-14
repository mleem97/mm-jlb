"use client";

import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import { DesignCustomizationSection } from "./layout/DesignCustomizationSection";
import { DocumentSelectionSection } from "./layout/DocumentSelectionSection";
import { LayoutPreviewPanel } from "./layout/LayoutPreviewPanel";
import { TemplateSelectionSection } from "./layout/TemplateSelectionSection";
import { DocumentStepProgress, DocumentStepSidebar, DocumentStepNavigation } from "./layout/view/DocumentStepOverview";

const TOTAL_STEPS = 9;
const CURRENT_STEP = 7;

export default function Step7Layout() {
  const router = useRouter();
  const t = useTranslations("step7");
  const tc = useTranslations("common");
  const lastSaved = useApplicationStore((state) => state.lastSaved);
  const progress = Math.round((CURRENT_STEP / TOTAL_STEPS) * 100);
  const handleNext = useCallback(() => { router.push("/phases/anlagen"); }, [router]);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <DocumentStepProgress t={t} tc={tc} progress={progress} currentStep={CURRENT_STEP} totalSteps={TOTAL_STEPS} />
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-8">
        <div className="space-y-8">
          <DocumentSelectionSection />
          <TemplateSelectionSection />
          <DesignCustomizationSection />
          <LayoutPreviewPanel />
        </div>
        <DocumentStepSidebar t={t} tc={tc} lastSaved={lastSaved} />
      </div>
      <DocumentStepNavigation backHref="/phases/anschreiben" backLabel={tc("back")}>
        <Button onClick={handleNext}>
          {tc("next")}
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </DocumentStepNavigation>
    </div>
  );
}
