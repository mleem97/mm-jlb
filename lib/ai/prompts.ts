/**
 * System and user prompts for AI-powered cover letter generation.
 */

export { buildSystemPrompt } from "./systemPrompt";

export interface UserPromptData {
  firstName: string;
  lastName: string;
  jobTitle: string;
  companyName: string;
  contactPerson?: string;
  jobDescription?: string;
  motivation?: string;
  strengths?: string;
  specialQualification?: string;
  workExperience: string[];
  skills: string[];
  education: string[];
}

export function buildUserPrompt(data: UserPromptData): string {
  const parts: string[] = [];

  parts.push(`Bewerber: ${data.firstName} ${data.lastName}`);
  parts.push(`Stelle: ${data.jobTitle} bei ${data.companyName}`);

  if (data.contactPerson) {
    parts.push(`Ansprechpartner: ${data.contactPerson}`);
  }

  if (data.jobDescription) {
    parts.push(`\nStellenbeschreibung:\n${data.jobDescription}`);
  }

  if (data.motivation) {
    parts.push(`\nMotivation des Bewerbers:\n${data.motivation}`);
  }

  if (data.strengths) {
    parts.push(`\nStärken:\n${data.strengths}`);
  }

  if (data.specialQualification) {
    parts.push(`\nBesondere Qualifikation:\n${data.specialQualification}`);
  }

  if (data.workExperience.length > 0) {
    parts.push(`\nBerufserfahrung:\n${data.workExperience.map((e) => `- ${e}`).join("\n")}`);
  }

  if (data.skills.length > 0) {
    parts.push(`\nSkills: ${data.skills.join(", ")}`);
  }

  if (data.education.length > 0) {
    parts.push(`\nAusbildung:\n${data.education.map((e) => `- ${e}`).join("\n")}`);
  }

  parts.push(`\nErstelle jetzt das Anschreiben mit den drei Abschnitten (Einleitung, Hauptteil, Schluss).`);

  return parts.join("\n");
}

/**
 * Parse the AI response into introduction, mainBody, and closing sections.
 */
export function parseGeneratedCoverLetter(text: string): {
  introduction: string;
  mainBody: string;
  closing: string;
} {
  // Try to split by markdown headings
  const introMatch = text.match(/##\s*Einleitung\s*\n([\s\S]*?)(?=##\s*Hauptteil)/i);
  const mainMatch = text.match(/##\s*Hauptteil\s*\n([\s\S]*?)(?=##\s*Schluss)/i);
  const closingMatch = text.match(/##\s*Schluss\s*\n([\s\S]*?)$/i);

  if (introMatch && mainMatch && closingMatch) {
    return {
      introduction: introMatch[1].trim(),
      mainBody: mainMatch[1].trim(),
      closing: closingMatch[1].trim(),
    };
  }

  // Fallback: split by double newlines into roughly 3 parts
  const paragraphs = text.split(/\n{2,}/).filter((p) => p.trim().length > 0);

  if (paragraphs.length >= 3) {
    return {
      introduction: paragraphs[0].trim(),
      mainBody: paragraphs.slice(1, -1).join("\n\n").trim(),
      closing: paragraphs[paragraphs.length - 1].trim(),
    };
  }

  // Last resort: everything goes to mainBody
  return {
    introduction: "",
    mainBody: text.trim(),
    closing: "",
  };
}
