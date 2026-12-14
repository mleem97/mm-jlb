import type { ReactNode } from "react";
import { ChevronLeft, Lightbulb } from "lucide-react";
import { m as motion } from "motion/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { useTranslations } from "@/i18n/client";

type Translation = ReturnType<typeof useTranslations>;
type Labels = { t: Translation; tc: Translation };

export function DocumentStepProgress({ t, tc, progress, currentStep, totalSteps }:
  Labels & { progress: number; currentStep: number; totalSteps: number }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">
          {tc("stepOf", { current: currentStep, total: totalSteps })}: {t("title")}
        </span>
        <span className="text-sm text-muted-foreground">{progress}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export function DocumentStepSidebar({ t, tc, lastSaved }: Labels & { lastSaved: Date | null }) {
  return (
    <aside className="space-y-6">
    {/* Tips */}
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Card className="p-5 space-y-4 border-primary/20">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-500" />
            {tc("tips")}
          </h3>
          <ul className="space-y-3">
            {["tip1", "tip2", "tip3"].map((tip) => (
              <li key={tip} className="flex gap-2 text-xs text-muted-foreground leading-relaxed">
                <span className="shrink-0 text-amber-500 mt-0.5">•</span>
                {t(tip)}
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>

      {/* Save status */}
      {lastSaved && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-muted-foreground text-center"
        >
          {tc("lastSaved")}:{" "}
          {lastSaved.toLocaleTimeString("de-DE", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </motion.div>
      )}
    </aside>
  );
}

export function DocumentStepNavigation({ backHref, backLabel, children }: {
  backHref: string;
  backLabel: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.4 }}
      className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-8 mt-8 border-t"
    >
      <Button asChild variant="outline">
        <Link href={backHref}>
          <ChevronLeft className="h-4 w-4 mr-1" />
          {backLabel}
        </Link>
      </Button>
      {children}
    </motion.div>
  );
}
