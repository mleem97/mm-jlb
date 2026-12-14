"use client";

import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import { Card } from "@/components/ui/card";
import { SMART_TIPS } from "./skills/constants";
import { SkillSection } from "./skills/skill-section";
import { SoftSkillsSection } from "./skills/soft-skills-section";
import { LanguageSection } from "./skills/language-section";
import { StepNavigation } from "./form-controls/step-navigation";
import { StepProgress } from "./form-controls/step-progress";
import { StepSidebar } from "./form-controls/step-sidebar";
import { useRotatingTip } from "./form-controls/use-rotating-tip";

export default function Step4Skills() {
  const t = useTranslations("step4");
  const { skills, languages, lastSaved } = useApplicationStore();
  const tip = useRotatingTip(SMART_TIPS);
  return (
    <div className="max-w-5xl mx-auto p-6">
      <StepProgress step={4} title={t("title")} percent={44} />
      <div className="grid lg:grid-cols-[300px_1fr] gap-8">
        <StepSidebar tip={tip} lastSaved={lastSaved}>
          <div className="border-t pt-3 space-y-1">
            <p className="text-sm font-medium">{skills.length} Skill{skills.length !== 1 ? "s" : ""} erfasst</p>
            <p className="text-sm text-muted-foreground">{languages.length} Sprache{languages.length !== 1 ? "n" : ""} erfasst</p>
          </div>
        </StepSidebar>
        <div className="space-y-8">
          <Card className="p-6"><SkillSection category="hard" /></Card>
          <Card className="p-6"><SkillSection category="digital" infoText="Digitale Kompetenzen sind 2026 besonders gefragt" /></Card>
          <Card className="p-6"><SkillSection category="green" infoText="Green Skills gewinnen an Bedeutung — ESG, Nachhaltigkeit" /></Card>
          <Card className="p-6"><SoftSkillsSection /></Card>
          <Card className="p-6"><LanguageSection /></Card>
          <StepNavigation backHref="/phases/ausbildung" nextHref="/phases/zertifikate" />
        </div>
      </div>
    </div>
  );
}
