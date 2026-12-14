import type { AIConfig } from "@/lib/ai/config";
import { buildSystemPrompt, buildUserPrompt } from "@/lib/ai/prompts";
import type { ApplicationState } from "@/types/application";
import type { CoverLetter, CoverLetterTonality } from "@/types/coverLetter";

interface GenerationPreferences {
  aiMotivation: string;
  aiStrengths: string;
  aiSpecialQualification: string;
  aiTonality: CoverLetterTonality;
}

type PromptData = Pick<ApplicationState, "personalData" | "jobPosting" | "workExperience" | "skills" | "education">;
type GenerationRequest = {
  ok: true;
  userPrompt: string;
  body: AIConfig & { systemPrompt: string; userPrompt: string };
} | { ok: false; error: "apiKeyMissing" | "fillJobInfoFirst" };

export function completionBody(config: AIConfig): AIConfig {
  return { provider: config.provider, apiKey: config.apiKey, model: config.model, baseURL: config.baseURL };
}

export function savedGeneratedText(letter: CoverLetter | null): string {
  if (letter?.mode !== "ai") return "";
  return letter.fullText ?? [letter.introduction, letter.mainBody, letter.closing].filter(Boolean).join("\n\n");
}

/** Validate required input and build request data without reading or changing browser state. */
export function prepareGenerationRequest(config: AIConfig, preferences: GenerationPreferences, state: PromptData): GenerationRequest {
  if (!config.apiKey && config.provider !== "ollama") return { ok: false, error: "apiKeyMissing" };
  const posting = state.jobPosting;
  if (!posting?.jobTitle || !posting.companyName) return { ok: false, error: "fillJobInfoFirst" };
  const userPrompt = buildUserPrompt({
    firstName: state.personalData.firstName,
    lastName: state.personalData.lastName,
    jobTitle: posting.jobTitle,
    companyName: posting.companyName,
    contactPerson: posting.contactPerson,
    jobDescription: posting.jobDescriptionText,
    motivation: preferences.aiMotivation || undefined,
    strengths: preferences.aiStrengths || undefined,
    specialQualification: preferences.aiSpecialQualification || undefined,
    workExperience: state.workExperience.map((experience) =>
      `${experience.jobTitle} bei ${experience.company} (${experience.startDate}–${experience.endDate ?? "heute"})`),
    skills: state.skills.map((skill) => skill.name),
    education: state.education.map((education) =>
      `${education.degree} ${education.fieldOfStudy ?? ""} - ${education.institution} (${education.startDate}–${education.endDate ?? "heute"})`),
  });
  return {
    ok: true,
    userPrompt,
    body: { ...completionBody(config), systemPrompt: buildSystemPrompt(preferences.aiTonality), userPrompt },
  };
}
