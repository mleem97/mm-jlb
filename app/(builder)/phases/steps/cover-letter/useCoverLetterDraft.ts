"use client";

import type { CoverLetter, CoverLetterMode, CoverLetterTonality } from "@/types/coverLetter";
import { useCallback, useState } from "react";

interface LetterText { introduction: string; mainBody: string; closing: string; }
interface LetterDraft extends LetterText {
  mode: CoverLetterMode;
  aiMotivation: string;
  aiStrengths: string;
  aiSpecialQualification: string;
  aiTonality: CoverLetterTonality;
}

export function useCoverLetterDraft(letter: CoverLetter | null) {
  const [draft, setDraft] = useState<LetterDraft>(() => ({
    mode: letter?.mode ?? "manual",
    aiMotivation: letter?.generationParams?.motivation ?? "",
    aiStrengths: letter?.generationParams?.strengths ?? "",
    aiSpecialQualification: letter?.generationParams?.specialQualification ?? "",
    aiTonality: letter?.generationParams?.tonality ?? "modern-professionell",
    introduction: letter?.introduction ?? "", mainBody: letter?.mainBody ?? "", closing: letter?.closing ?? "",
  }));
  const updateDraft = useCallback((patch: Partial<LetterDraft>) => {
    setDraft((previous) => ({ ...previous, ...patch }));
  }, []);
  const setText = useCallback((text: LetterText) => { updateDraft(text); }, [updateDraft]);
  return {
    ...draft, setText,
    setMode: (mode: CoverLetterMode) => { updateDraft({ mode }); },
    setAiMotivation: (aiMotivation: string) => { updateDraft({ aiMotivation }); },
    setAiStrengths: (aiStrengths: string) => { updateDraft({ aiStrengths }); },
    setAiSpecialQualification: (aiSpecialQualification: string) => { updateDraft({ aiSpecialQualification }); },
    setAiTonality: (aiTonality: CoverLetterTonality) => { updateDraft({ aiTonality }); },
    setIntroduction: (introduction: string) => { updateDraft({ introduction }); },
    setMainBody: (mainBody: string) => { updateDraft({ mainBody }); },
    setClosing: (closing: string) => { updateDraft({ closing }); },
  };
}
