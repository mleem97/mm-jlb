"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import { useAIConfig } from "@/lib/ai/config";
import { parseGeneratedCoverLetter } from "@/lib/ai/prompts";
// Intentional user-triggered AI integration; the route validates access and provider settings.
import { useCompletion } from "@ai-sdk/react"; // nosemgrep: ai.typescript.detect-vercel-ai.detect-vercel-ai
import type { CoverLetter } from "@/types/coverLetter";
import type { useCoverLetterDraft } from "./useCoverLetterDraft";
import { completionBody, prepareGenerationRequest, savedGeneratedText } from "./generationRequest";

export function useCoverLetterGeneration(draft: ReturnType<typeof useCoverLetterDraft>, letter: CoverLetter | null) {
  const t = useTranslations("step6");
  const { config: aiConfig } = useAIConfig();
  const state = useApplicationStore();
  const [showAISettings, setShowAISettings] = useState(false);
  const [generatedText, setGeneratedText] = useState(() => savedGeneratedText(letter));

  const { complete, isLoading: isGenerating, error: aiError } = useCompletion({
    api: "/api/ai/generate",
    streamProtocol: "data",
    body: completionBody(aiConfig),
    onFinish: (_prompt: string, completion: string) => {
      setGeneratedText(completion);
      draft.setText(parseGeneratedCoverLetter(completion));
      toast.success(t("coverLetterGenerated"));
    },
    onError: (error: Error) => { toast.error(error.message || t("aiError")); },
  });

  const handleGenerate = useCallback(async () => {
    try {
      const request = prepareGenerationRequest(aiConfig, draft, state);
      if (!request.ok) {
        toast.error(t(request.error), request.error === "apiKeyMissing" ? {
          action: {
            label: t("settingsLabel"),
            onClick: () => { setShowAISettings(true); },
          },
        } : undefined);
        return;
      }
      await complete(request.userPrompt, { body: request.body });
    } catch {
      toast.error(t("aiError"));
    }
  }, [aiConfig, draft, state, complete, t]);

  return { showAISettings, setShowAISettings, generatedText, isGenerating, aiError, handleGenerate };
}
