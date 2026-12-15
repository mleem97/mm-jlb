import type { useCoverLetterCompose } from "./useCoverLetterCompose";

export type AiLetterFormProps = Pick<ReturnType<typeof useCoverLetterCompose>, "t" | "aiMotivation" | "setAiMotivation" | "aiStrengths" | "setAiStrengths" | "aiSpecialQualification" | "setAiSpecialQualification" | "aiTonality" | "setAiTonality" | "handleSaveAi" | "showAISettings" | "setShowAISettings" | "generatedText" | "isGenerating" | "aiError" | "handleGenerate">;

export type ManualLetterFormProps = Pick<ReturnType<typeof useCoverLetterCompose>, "t" | "tc" | "introduction" | "setIntroduction" | "mainBody" | "setMainBody" | "closing" | "setClosing" | "totalChars" | "handleSaveManual">;
