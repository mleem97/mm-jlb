"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, SkipForward } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/i18n/client";

interface StepNavigationProps { backHref: string; nextHref: string; allowSkip?: boolean; onNext?: () => void }

export function StepNavigation({ backHref, nextHref, allowSkip, onNext }: StepNavigationProps) {
  const router = useRouter();
  const t = useTranslations("common");
  function next() { onNext?.(); router.push(nextHref); }
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-6 border-t">
      <Button type="button" variant="outline" onClick={() => { router.push(backHref); }} className="gap-2">
        <ChevronLeft className="w-4 h-4" />{t("back")}
      </Button>
      <div className="flex flex-col md:flex-row items-center gap-3">
        {allowSkip && (
          <button type="button" onClick={next}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <SkipForward className="w-3.5 h-3.5" />Überspringen
          </button>
        )}
        <Button type="button" size="lg" onClick={next} className="gap-2">
          {t("next")}<ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
