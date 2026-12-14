"use client";

import { useState } from "react";
import { History, Trash2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useTranslations } from "@/i18n/client";
import { useSavedState } from "@/components/features/saved-state/useSavedState";

interface SavedStateDialogProps {
  onContinue: () => void;
  onNewStart: () => void;
}

export function SavedStateDialog({ onContinue, onNewStart }: SavedStateDialogProps) {
  const t = useTranslations("savedState");
  const [dismissed, setDismissed] = useState(false);
  const savedInfo = useSavedState(t("unknownUser"), t("unknownDate"));
  const continueDraft = () => { setDismissed(true); onContinue(); };
  const startNew = () => { setDismissed(true); onNewStart(); };
  return (
    <AlertDialog open={Boolean(savedInfo) && !dismissed} onOpenChange={(open) => { if (!open) continueDraft(); }}>
      <AlertDialogContent className="max-w-md space-y-3">
        <div className="flex justify-center">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-indigo-500/10">
            <History aria-hidden="true" className="size-8 text-indigo-500" />
          </div>
        </div>
        <AlertDialogTitle className="text-center text-xl font-bold">{t("title")}</AlertDialogTitle>
        <AlertDialogDescription className="text-center">{t("description", { name: savedInfo?.name ?? "" })}</AlertDialogDescription>
        {savedInfo && <p className="text-center text-xs text-muted-foreground">{t("lastSaved")}: {savedInfo.date}</p>}
        <div className="space-y-3">
          <Button onClick={continueDraft} className="h-11 w-full gap-2 bg-indigo-600 text-white hover:bg-indigo-700">
            <ArrowRight aria-hidden="true" className="size-4" />{t("continue")}
          </Button>
          <Button variant="outline" onClick={startNew} className="h-11 w-full gap-2 text-destructive hover:text-destructive">
            <Trash2 aria-hidden="true" className="size-4" />{t("newStart")}
          </Button>
        </div>
        <p className="text-center text-xs text-muted-foreground">{t("hint")}</p>
      </AlertDialogContent>
    </AlertDialog>
  );
}
