import type { WorkExperienceFormData } from "@/lib/schemas/workExperienceFormSchema";
import type { GapInfo } from "@/lib/utils/gapDetection";
import type { WorkExperience } from "@/types/workExperience";
import { optionalValue } from "../form-controls/optional-value";

export function workExperienceDefaults(position?: WorkExperience): WorkExperienceFormData {
  return {
    company: position?.company ?? "", jobTitle: position?.jobTitle ?? "",
    startDate: position?.startDate ?? "", endDate: position?.endDate ?? "",
    isCurrentJob: position?.isCurrentJob ?? false, location: position?.location ?? "",
    tasks: position?.tasks.join("\n") ?? "", achievements: position?.achievements.join("\n") ?? "",
    description: position?.description ?? "",
  };
}

export type GapExplanation = { type: GapInfo["explanationType"]; text?: string };

export function getGapKey(gap: Pick<GapInfo, "afterPositionId" | "beforePositionId">) {
  return JSON.stringify([gap.afterPositionId, gap.beforePositionId]);
}

export function explainGaps(gaps: GapInfo[], explanations: ReadonlyMap<string, GapExplanation>): GapInfo[] {
  return gaps.map((gap) => {
    const explanation = explanations.get(getGapKey(gap));
    return explanation ? { ...gap, explanationType: explanation.type, explanation: explanation.text } : gap;
  });
}

export function toWorkExperience(data: WorkExperienceFormData): Omit<WorkExperience, "id"> {
  return {
    company: data.company,
    jobTitle: data.jobTitle,
    startDate: data.startDate,
    endDate: data.isCurrentJob ? undefined : optionalValue(data.endDate),
    isCurrentJob: data.isCurrentJob,
    location: optionalValue(data.location),
    tasks: data.tasks.split("\n").map((task) => task.trim()).filter(Boolean),
    achievements: data.achievements.split("\n").map((achievement) => achievement.trim()).filter(Boolean),
    description: optionalValue(data.description),
  };
}
