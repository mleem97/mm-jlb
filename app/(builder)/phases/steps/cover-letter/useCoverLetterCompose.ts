"use client";

import { useCallback } from "react";
import { toast } from "sonner";

import { useTranslations } from "@/i18n/client";
import {
  coverLetterFormSchema
} from "@/lib/schemas/coverLetterFormSchema";
import { useApplicationStore } from "@/store/applicationStore";

import { useCoverLetterDraft } from "./useCoverLetterDraft";
import { useCoverLetterGeneration } from "./useCoverLetterGeneration";

export function useCoverLetterCompose(onComplete: () => void) {
  const { coverLetter, setCoverLetter } = useApplicationStore();
  const t = useTranslations("step6");
  const tc = useTranslations("common");
  const draft = useCoverLetterDraft(coverLetter);
  const { introduction, mainBody, closing, aiMotivation, aiStrengths, aiSpecialQualification, aiTonality } = draft;

  const totalChars = introduction.length + mainBody.length + closing.length;

  const handleSaveManual = useCallback(() => {
    const result = coverLetterFormSchema.safeParse({
      mode: "manual",
      introduction,
      mainBody,
      closing,
    });

    if (!result.success) {
      const firstIssue = result.error.issues[0];
      toast.error(firstIssue?.message ?? t("fillRequired"));
      return;
    }

    setCoverLetter({
      mode: "manual",
      introduction,
      mainBody,
      closing,
      fullText: `${introduction}\n\n${mainBody}\n\n${closing}`,
    });
    toast.success(t("coverLetterSaved"));
    onComplete();
  }, [introduction, mainBody, closing, setCoverLetter, onComplete, t]);

  const handleSaveAi = useCallback(() => {
    setCoverLetter({
      mode: "ai",
      introduction,
      mainBody,
      closing,
      generationParams: {
        motivation: aiMotivation || undefined,
        strengths: aiStrengths || undefined,
        specialQualification: aiSpecialQualification || undefined,
        tonality: aiTonality,
      },
    });
    toast.success(t("aiParamsSaved"));
    onComplete();
  }, [
    aiMotivation,
    aiStrengths,
    aiSpecialQualification,
    aiTonality,
    introduction,
    mainBody,
    closing,
    setCoverLetter,
    onComplete,
    t,
  ]);

  const generation = useCoverLetterGeneration(draft, coverLetter);

  return { t, tc, ...draft, totalChars, handleSaveManual, handleSaveAi, ...generation };
}
