"use client";

import { ChevronRight } from "lucide-react";
import { m as motion } from "motion/react";
import { AISettings } from "@/components/features/AISettings";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AiGenerationActions, GeneratedLetterPreview } from "./AiLetterGeneration";
import { AiLetterInputs } from "./AiLetterInputs";
import type { AiLetterFormProps } from "./coverLetterFormTypes";

export function AiLetterForm(props: AiLetterFormProps) {
  const { t, aiError, showAISettings, setShowAISettings, handleSaveAi } = props;
  return (
    <motion.div
      key="ai"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      <AiLetterInputs {...props} />
      <AiGenerationActions {...props} />
      {aiError ? (
        <Card className="p-4 border-destructive bg-destructive/5">
          <p className="text-sm text-destructive">{aiError.message}</p>
        </Card>
      ) : null}
      <GeneratedLetterPreview {...props} />
      <AISettings open={showAISettings} onClose={() => { setShowAISettings(false); }} />
      <div className="flex justify-end pt-2">
        <Button type="button" onClick={handleSaveAi} className="gap-2">
          {t("saveParamsAndContinue")}
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}
