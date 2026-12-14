import { FileText, Settings, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { AiLetterFormProps } from "./coverLetterFormTypes";

export function AiGenerationActions({ t, isGenerating, handleGenerate, setShowAISettings }:
  Pick<AiLetterFormProps, "t" | "isGenerating" | "handleGenerate" | "setShowAISettings">) {
  return (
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
  );
}

export function GeneratedLetterPreview({ t, generatedText, isGenerating }:
  Pick<AiLetterFormProps, "t" | "generatedText" | "isGenerating">) {
  return <>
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
  </>;
}
