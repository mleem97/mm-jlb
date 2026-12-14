import type { EducationFormData } from "@/lib/schemas/educationFormSchema";
import type { Education } from "@/types/education";
import type { WorkExperience } from "@/types/workExperience";
import { optionalValue } from "../form-controls/optional-value";

export function educationDefaults(education?: Education): EducationFormData {
  return {
    type: education?.type ?? "Bachelor", institution: education?.institution ?? "",
    degree: education?.degree ?? "", fieldOfStudy: education?.fieldOfStudy ?? "",
    startDate: education?.startDate ?? "", endDate: education?.endDate ?? "",
    grade: education?.grade ?? "", description: education?.description ?? "",
  };
}

export function toEducation(data: EducationFormData): Omit<Education, "id"> {
  return {
    type: data.type, institution: data.institution, startDate: data.startDate,
    endDate: optionalValue(data.endDate), degree: optionalValue(data.degree),
    fieldOfStudy: optionalValue(data.fieldOfStudy), grade: optionalValue(data.grade),
    description: optionalValue(data.description),
  };
}

function monthNumber(value: string) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) return undefined;
  return Number(value.slice(0, 4)) * 12 + Number(value.slice(5, 7));
}

export function totalWorkYears(entries: readonly WorkExperience[], now = new Date()) {
  const currentMonth = now.getFullYear() * 12 + now.getMonth() + 1;
  const months = entries.reduce((sum, entry) => {
    const start = monthNumber(entry.startDate);
    const end = entry.isCurrentJob || entry.endDate === undefined ? currentMonth : monthNumber(entry.endDate);
    return start === undefined || end === undefined ? sum : sum + Math.max(0, end - start);
  }, 0);
  return Math.floor(months / 12);
}
