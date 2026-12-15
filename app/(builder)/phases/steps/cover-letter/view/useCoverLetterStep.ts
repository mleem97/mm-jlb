"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "@/i18n/client";
import { formatRelativeTime } from "@/lib/utils/relativeTime";
import { useApplicationStore } from "@/store/applicationStore";

export function useCoverLetterStep() {
  const router = useRouter();
  const { lastSaved } = useApplicationStore();
  const t = useTranslations("step6");
  const tc = useTranslations("common");
  const [activeSubStep, setActiveSubStep] = useState(1);
  const [lastSavedText, setLastSavedText] = useState("");
  useEffect(() => {
    const update = () => { setLastSavedText(formatRelativeTime(lastSaved)); };
    update();
    const interval = setInterval(update, 10_000);
    return () => { clearInterval(interval); };
  }, [lastSaved]);
  const handleSubStepComplete = useCallback(() => {
    setActiveSubStep((previous) => previous < 3 ? previous + 1 : previous);
  }, []);
  const handleBack = useCallback(() => { router.push("/phases/zertifikate"); }, [router]);
  const handleNext = useCallback(() => { router.push("/phases/layout-design"); }, [router]);
  return { t, tc, activeSubStep, setActiveSubStep, lastSaved, lastSavedText, handleSubStepComplete, handleBack, handleNext };
}

export type CoverLetterStep = ReturnType<typeof useCoverLetterStep>;
