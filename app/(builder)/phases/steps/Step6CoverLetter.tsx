"use client";

import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  Lightbulb
} from "lucide-react";
import { AnimatePresence, m as motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { OnlineStatus } from "@/components/ui/online-status";
import { useTranslations } from "@/i18n/client";
import { formatRelativeTime } from "@/lib/utils/relativeTime";
import { useApplicationStore } from "@/store/applicationStore";

import { SMART_TIPS, SUB_STEPS } from "./cover-letter/constants";
import { SubStepCoverLetterCompose } from "./cover-letter/SubStepCoverLetterCompose";
import { SubStepJobPosting } from "./cover-letter/SubStepJobPosting";
import { SubStepMeta } from "./cover-letter/SubStepMeta";

export default function Step6CoverLetter() {
  const router = useRouter();
  const { lastSaved } = useApplicationStore();
  const t = useTranslations("step6");
  const tc = useTranslations("common");
  const [activeSubStep, setActiveSubStep] = useState(1);
  const [lastSavedText, setLastSavedText] = useState("");

  // Update "last saved" text periodically
  useEffect(() => {
    const update = () => { setLastSavedText(formatRelativeTime(lastSaved)); };
    update();
    const id = setInterval(update, 10_000);
    return () => { clearInterval(id); };
  }, [lastSaved]);

  const currentTips = SMART_TIPS.at(activeSubStep - 1) ?? SMART_TIPS[0];
  const currentTip = currentTips[0];

  const handleSubStepComplete = useCallback(() => {
    setActiveSubStep((prev) => (prev < 3 ? prev + 1 : prev));
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* ─── Progress Bar ─────────────────────────────── */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">
            {tc("stepOf", { current: 6, total: 9 })}: {t("title")}
          </span>
          <span className="text-sm text-muted-foreground">67%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-primary w-[67%] transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-300" />
        </div>
      </div>

      <div className="grid lg:grid-cols-[300px_1fr] gap-8">
        {/* ─── Sidebar ──────────────────────────────── */}
        <Card className="p-6 h-fit sticky top-6 space-y-4">
          {/* Smart Tips */}
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
            <div>
              <h3 className="font-semibold mb-1">{t(currentTip.titleKey)}</h3>
              <p className="text-sm text-muted-foreground">{t(currentTip.tipKey)}</p>
            </div>
          </div>

          {currentTips.length > 1 && (
            <div className="space-y-2">
              {currentTips.slice(1).map((tip) => (
                <div key={tip.titleKey} className="flex items-start gap-3">
                  <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-sm font-medium">{t(tip.titleKey)}</h4>
                    <p className="text-xs text-muted-foreground">{t(tip.tipKey)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Privacy badges */}
          <div className="space-y-2 text-sm border-t pt-3">
            {[
              tc("locallyStored"),
              tc("noServerTransfer"),
              tc("deletableAnytime"),
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Last saved + online status */}
          <div className="border-t pt-3 flex items-center justify-between gap-2">
            {lastSaved ? (
              <p className="text-xs text-muted-foreground">
                {tc("lastSaved")}: {lastSavedText}
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">{tc("notSavedYet")}</p>
            )}
            <OnlineStatus />
          </div>
        </Card>

        {/* ─── Main Content ─────────────────────────── */}
        <div className="space-y-8">
          {/* Sub-Step Tabs */}
          <div className="flex gap-1 border-b">
            {SUB_STEPS.map((step) => {
              const Icon = step.icon;
              const isActive = activeSubStep === step.id;
              const isCompleted = activeSubStep > step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => { setActiveSubStep(step.id); }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px ${isActive
                    ? "border-primary text-primary"
                    : isCompleted
                      ? "border-emerald-500 text-emerald-600 hover:text-emerald-700"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <Icon className="w-4 h-4" />
                  )}
                  <span className="hidden sm:inline">{t(step.key)}</span>
                  <span className="sm:hidden">{step.id}</span>
                </button>
              );
            })}
          </div>

          {/* Sub-Step Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSubStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeSubStep === 1 && (
                <SubStepJobPosting onComplete={handleSubStepComplete} />
              )}
              {activeSubStep === 2 && (
                <SubStepCoverLetterCompose onComplete={handleSubStepComplete} />
              )}
              {activeSubStep === 3 && (
                <SubStepMeta
                  onComplete={() => {
                    router.push("/phases/layout-design");
                  }}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* ─── Navigation ──────────────────────────── */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-6 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={() => { router.push("/phases/zertifikate"); }}
              className="gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              {tc("back")}
            </Button>

            <Button
              type="button"
              size="lg"
              onClick={() => { router.push("/phases/layout-design"); }}
              className="gap-2"
            >
              {tc("next")}
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
