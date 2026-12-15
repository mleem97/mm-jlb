import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, m as motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { SUB_STEPS } from "../constants";
import { SubStepCoverLetterCompose } from "../SubStepCoverLetterCompose";
import { SubStepJobPosting } from "../SubStepJobPosting";
import { SubStepMeta } from "../SubStepMeta";
import type { CoverLetterStep } from "./useCoverLetterStep";

export function CoverLetterStepTabs({ model }: { model: CoverLetterStep }) {
  const { t, activeSubStep, setActiveSubStep } = model;
  return (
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
  );
}

export function CoverLetterStepContent({ model }: { model: CoverLetterStep }) {
  const { activeSubStep, handleSubStepComplete, handleNext } = model;
  return (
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
            onComplete={handleNext}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export function CoverLetterStepNavigation({ model }: { model: CoverLetterStep }) {
  const { tc, handleBack, handleNext } = model;
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-6 border-t">
      <Button
        type="button"
        variant="outline"
        onClick={handleBack}
        className="gap-2"
      >
        <ChevronLeft className="w-4 h-4" />
        {tc("back")}
      </Button>

      <Button
        type="button"
        size="lg"
        onClick={handleNext}
        className="gap-2"
      >
        {tc("next")}
        <ChevronRight className="w-4 h-4" />
      </Button>
    </div>
  );
}
