import type { EducationType } from "@/types/education";

// ─── Constants ─────────────────────────────────────────────


export const EDUCATION_TYPES: EducationType[] = [
  "Promotion",
  "Master",
  "Bachelor",
  "Ausbildung",
  "Abitur",
  "Mittlere Reife",
  "Hauptschulabschluss",
  "Sonstiges",
];

const TYPE_BADGE_VARIANTS: Record<EducationType, "default" | "secondary" | "outline" | "success" | "warning" | "destructive"> = {
  Promotion: "default",
  Master: "default",
  Bachelor: "default",
  Ausbildung: "success",
  Abitur: "secondary",
  "Mittlere Reife": "secondary",
  Hauptschulabschluss: "secondary",
  Sonstiges: "outline",
};

// ─── Smart-Tip content ────────────────────────────────────
export interface SmartTip {
  title: string;
  tip: string;
  conditional?: boolean;
}

export function getSmartTips(totalWorkYears: number): [SmartTip, ...SmartTip[]] {
  const tips: [SmartTip, ...SmartTip[]] = [
    {
      title: "Relevante Schwerpunkte hervorheben",
      tip: "Erwähnen Sie relevante Schwerpunkte und Thesis-Titel, die zur gewünschten Stelle passen.",
    },
    {
      title: "Chronologische Reihenfolge",
      tip: "Ordnen Sie Ihre Abschlüsse vom neuesten zum ältesten — der höchste Abschluss sollte oben stehen.",
    },
    {
      title: "Note angeben",
      tip: "Geben Sie Ihre Abschlussnote an, wenn diese gut ist (z.\u00a0B. 1,7 oder besser).",
    },
  ];

  if (totalWorkYears > 5) {
    tips.push({
      title: "Weniger ist mehr",
      tip: "Bei >5 Jahren Berufserfahrung können Grundschule und niedrigere Abschlüsse weggelassen werden.",
      conditional: true,
    });
  }

  return tips;
}

// ─── Month/Year Select Helpers ────────────────────────────

export { MONTHS, currentYear, YEARS, selectClassName } from "../form-controls/date-options";

const badgeVariants = new Map(Object.entries(TYPE_BADGE_VARIANTS));

export function getEducationBadgeVariant(type: string) {
  return badgeVariants.get(type) ?? "outline";
}
