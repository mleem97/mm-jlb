import { CheckCircle2, Info, Lightbulb } from "lucide-react";
import { Card } from "@/components/ui/card";
import { OnlineStatus } from "@/components/ui/online-status";
import { SMART_TIPS } from "../constants";
import type { CoverLetterStep } from "./useCoverLetterStep";

export function CoverLetterProgress({ model }: { model: CoverLetterStep }) {
  const { t, tc } = model;
  return (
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
  );
}

export function CoverLetterTips({ model }: { model: CoverLetterStep }) {
  const { t, activeSubStep } = model;
  const currentTips = SMART_TIPS.at(activeSubStep - 1) ?? SMART_TIPS[0];
  const currentTip = currentTips[0];
  return (
    <>
    <div className="flex items-start gap-3">
      <Info className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
      <div>
        <h3 className="font-semibold mb-1">{t(currentTip.titleKey)}</h3>
        <p className="text-sm text-muted-foreground">{t(currentTip.tipKey)}</p>
      </div>
    </div>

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
    </>
  );
}

export function CoverLetterPrivacy({ model }: { model: CoverLetterStep }) {
  const { tc } = model;
  return (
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
  );
}

export function CoverLetterSaveStatus({ model }: { model: CoverLetterStep }) {
  const { tc, lastSaved, lastSavedText } = model;
  return (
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
  );
}

export function CoverLetterSidebar({ model }: { model: CoverLetterStep }) {
  return (
    <Card className="p-6 h-fit sticky top-6 space-y-4">
      <CoverLetterTips model={model} />
      <CoverLetterPrivacy model={model} />
      <CoverLetterSaveStatus model={model} />
    </Card>
  );
}
