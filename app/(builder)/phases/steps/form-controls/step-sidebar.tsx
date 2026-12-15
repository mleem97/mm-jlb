"use client";

import { useEffect, useState, type ReactNode } from "react";
import { CheckCircle2, Info } from "lucide-react";
import { Card } from "@/components/ui/card";
import { OnlineStatus } from "@/components/ui/online-status";
import { useTranslations } from "@/i18n/client";
import { formatRelativeTime } from "@/lib/utils/relativeTime";
import { useApplicationStore } from "@/store/applicationStore";
import type { StepTip } from "./use-rotating-tip";

function SavedStatus({ lastSaved }: { lastSaved: Date | null }) {
  const t = useTranslations("common");
  const saveError = useApplicationStore((state) => state.saveError);
  const [relative, setRelative] = useState("");
  useEffect(() => {
    const update = () => { setRelative(formatRelativeTime(lastSaved)); };
    update();
    const interval = setInterval(update, 5000);
    return () => { clearInterval(interval); };
  }, [lastSaved]);
  return (
    <div className="border-t pt-3 flex items-center justify-between gap-2">
      {saveError ? <p role="alert" className="text-xs text-destructive">{saveError}</p> : <p className="text-xs text-muted-foreground">{lastSaved ? `${t("saved")}: ${relative}` : t("save")}</p>}
      <OnlineStatus />
    </div>
  );
}

export function StepSidebar({ tip, lastSaved, children }: { tip: StepTip; lastSaved: Date | null; children?: ReactNode }) {
  return (
    <Card className="p-6 h-fit sticky top-6 space-y-4">
      <div className="flex items-start gap-3">
        <Info className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
        <div>
          <h3 className="font-semibold mb-1">{tip.title}</h3>
          <p className="text-sm text-muted-foreground">{tip.tip}</p>
        </div>
      </div>
      <div className="space-y-2 text-sm">
        {["100% lokal gespeichert", "Keine Server-Übertragung", "Jederzeit löschbar"].map((item) => (
          <div key={item} className="flex items-center gap-2 text-emerald-600">
            <CheckCircle2 className="w-4 h-4" /><span>{item}</span>
          </div>
        ))}
      </div>
      {children}
      <SavedStatus lastSaved={lastSaved} />
    </Card>
  );
}
