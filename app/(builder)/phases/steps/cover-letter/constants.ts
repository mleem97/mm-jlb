import type { CoverLetterTonality } from "@/types/coverLetter";
import { Briefcase, CalendarDays, PenLine } from "lucide-react";

export const SUB_STEPS = [
  { id: 1, key: "subStepJobInfo", icon: Briefcase },
  { id: 2, key: "subStepCoverLetter", icon: PenLine },
  { id: 3, key: "subStepMandatory", icon: CalendarDays },
] as const;

export const NOTICE_PERIOD_OPTIONS = [
  "sofort",
  "2 Wochen",
  "4 Wochen",
  "6 Wochen",
  "3 Monate",
  "6 Monate",
  "Sonstiges",
] as const;

export const TONALITY_OPTIONS: { value: CoverLetterTonality; key: string; }[] = [
  { value: "formell", key: "formal" },
  { value: "modern-professionell", key: "modernProfessional" },
  { value: "kreativ", key: "creative" },
];

export const SMART_TIPS = [
  [
    { titleKey: "tipCompanyAddressTitle", tipKey: "tipCompanyAddress" },
    { titleKey: "tipJobDescriptionTitle", tipKey: "tipJobDescription" },
  ],
  [
    { titleKey: "tipMaxPageTitle", tipKey: "tipMaxPage" },
    { titleKey: "tipNoClichesTitle", tipKey: "tipNoClichesDesc" },
  ],
  [
    { titleKey: "tipSalaryRangeTitle", tipKey: "tipSalaryRange" },
    { titleKey: "tipMandatoryTitle", tipKey: "tipMandatory" },
  ],
] as const;

export const MAX_CHARS = 3000;

export const selectClassName =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
