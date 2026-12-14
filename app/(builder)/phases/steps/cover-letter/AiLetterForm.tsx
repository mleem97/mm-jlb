"use client";

import { AISettings } from "@/components/features/AISettings";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ChevronRight, FileText, Settings, Sparkles } from "lucide-react";
import { m as motion } from "motion/react";
import { selectClassName, TONALITY_OPTIONS } from "./constants";
import type { useCoverLetterCompose } from "./useCoverLetterCompose";

type Props = Pick<ReturnType<typeof useCoverLetterCompose>, "t" | "aiMotivation" | "setAiMotivation" | "aiStrengths" | "setAiStrengths" | "aiSpecialQualification" | "setAiSpecialQualification" | "aiTonality" | "setAiTonality" | "handleSaveAi" | "showAISettings" | "setShowAISettings" | "generatedText" | "isGenerating" | "aiError" | "handleGenerate">;

export function AiLetterForm({ t, aiMotivation, setAiMotivation, aiStrengths, setAiStrengths, aiSpecialQualification, setAiSpecialQualification, aiTonality, setAiTonality, handleSaveAi, showAISettings, setShowAISettings, generatedText, isGenerating, aiError, handleGenerate }: Props) {
  return (
    <motion.div
      key="ai"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      {/* AI Input Fields */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="aiMotivation">{t("motivation")}</Label>
          <Textarea
            id="aiMotivation"
            placeholder={t("motivationPlaceholder")}
            rows={3}
            value={aiMotivation}
            onChange={(e) => { setAiMotivation(e.target.value); }}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="aiStrengths">{t("strengths")}</Label>
          <Textarea
            id="aiStrengths"
            placeholder={t("strengthsPlaceholder")}
            rows={3}
            value={aiStrengths}
            onChange={(e) => { setAiStrengths(e.target.value); }}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="aiSpecialQualification">
            {t("specialQualification")}
          </Label>
          <Textarea
            id="aiSpecialQualification"
            placeholder={t("specialQualificationPlaceholder")}
            rows={2}
            value={aiSpecialQualification}
            onChange={(e) => { setAiSpecialQualification(e.target.value); }}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="aiTonality">{t("tonality")}</Label>
          <select
            id="aiTonality"
            className={selectClassName}
            value={aiTonality}
            onChange={(event) => {
              const tonality = TONALITY_OPTIONS.find((option) => option.value === event.target.value);
              if (tonality) setAiTonality(tonality.value);
            }}
          >
            {TONALITY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {t(opt.key)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        <Button
          type="button"
          onClick={() => { void handleGenerate(); }}
          className="gap-2"
          variant="secondary"
          disabled={isGenerating}
        >
          <Sparkles className="w-4 h-4" />
          {isGenerating ? t("generating") : t("generate")}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => { setShowAISettings(true); }}
          className="gap-1.5"
        >
          <Settings className="w-4 h-4" />
          {t("aiSettings")}
        </Button>
      </div>

      {/* AI Error Display */}
      {aiError ? (
        <Card className="p-4 border-destructive bg-destructive/5">
          <p className="text-sm text-destructive">{aiError.message}</p>
        </Card>
      ) : null}

      {/* Generated Text or Placeholder */}
      {generatedText || isGenerating ? (
        <Card className="p-6">
          <div className="prose prose-sm max-w-none dark:prose-invert">
            {isGenerating ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Sparkles className="w-4 h-4 animate-pulse" />
                <span className="text-sm">{t("aiGenerating")}</span>
              </div>
            ) : null}
            <div className="whitespace-pre-wrap">{generatedText}</div>
          </div>
        </Card>
      ) : (
        <Card className="p-6 border-dashed">
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground py-8">
            <FileText className="w-10 h-10 mb-3 opacity-40" />
            <p className="text-sm font-medium">
              {t("generatedPreviewTitle")}
            </p>
            <p className="text-xs mt-1">
              {t("generatedPreviewHint")}
            </p>
          </div>
        </Card>
      )}

      {/* AI Settings Dialog */}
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
