import { CheckCircle2, ChevronLeft, Lightbulb } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { useTranslations } from "@/i18n/client";

type Translation = ReturnType<typeof useTranslations>;
type Labels = { t: Translation; tc: Translation };
const CURRENT_STEP = 9;
const TOTAL_STEPS = 9;

export function ExportStepProgress({ t, tc }: Labels) {
  const progress = Math.round((CURRENT_STEP / TOTAL_STEPS) * 100);
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">
          {tc("stepOf", { current: CURRENT_STEP, total: TOTAL_STEPS })}: {t("title")}
        </span>
        <span className="text-sm text-muted-foreground">{progress}%</span>
      </div>
      <Progress value={progress} className="h-2" />
    </div>
  );
}

export function ExportStepTips({ t, tc }: Labels) {

  return (
    <Card className="p-4 bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
      <div className="flex gap-3">
        <Lightbulb className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="text-sm font-medium text-amber-800 dark:text-amber-200">{tc("tips")}</p>
          <ul className="text-sm text-amber-700 dark:text-amber-300 space-y-1">
            {[t("tip1"), t("tip2"), t("tip3")].map((tip) => (
              <li key={tip}>• {tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}

export function ExportStepNavigation({ tc }: Pick<Labels, "tc">) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-6 border-t">
      <Button asChild variant="outline" className="gap-2">
        <Link href="/phases/anlagen">
          <ChevronLeft className="h-4 w-4" />
          {tc("back")}
        </Link>
      </Button>
      <Button asChild className="gap-2">
        <Link href="/phases/abschluss">
          {tc("finish")}
          <CheckCircle2 className="h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}
