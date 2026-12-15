"use client";

import { CheckCircle2, Info } from "lucide-react";
import { useTranslations } from "@/i18n/client";
import { Card } from "@/components/ui/card";
import { OnlineStatus } from "@/components/ui/online-status";
import { getPersonalFieldHelp } from "./model";

export function PersonalSidebar({ activeField, progress, savedText }: {
  activeField: string;
  progress: { filled: number; total: number };
  savedText: string;
}) {
  const tc = useTranslations("common");
  const help = getPersonalFieldHelp(activeField);
  return (
    <Card className="p-6 h-fit sticky top-6 space-y-4">
      <div className="flex items-start gap-3">
        <Info className="size-5 text-sky-500 mt-0.5 shrink-0" />
        <div><h3 className="font-semibold mb-1">{help.title}</h3><p className="text-sm text-muted-foreground">{help.tip}</p></div>
      </div>
      <div className="space-y-2 text-sm">
        {["100% lokal gespeichert", "Keine Server-Übertragung", "Jederzeit löschbar"].map((item) => (
          <div key={item} className="flex items-center gap-2 text-emerald-600"><CheckCircle2 className="size-4" /><span>{item}</span></div>
        ))}
      </div>
      <div className="border-t pt-3">
        <p className="text-sm font-medium mb-1">{progress.filled}/{progress.total} Pflichtfelder ausgefüllt</p>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-300" style={{ width: `${(progress.filled / progress.total) * 100}%` }} />
        </div>
      </div>
      <div className="border-t pt-3 flex items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">{savedText ? `${tc("saved")}: ${savedText}` : tc("save")}</p>
        <OnlineStatus />
      </div>
    </Card>
  );
}
