import type { SkillCategory, LanguageLevel } from "@/types/skills";

// ─── Constants ─────────────────────────────────────────────
export const LANGUAGE_LEVELS: LanguageLevel[] = [
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
  "Muttersprache",
];

export const LANGUAGE_LEVEL_LABELS: Record<LanguageLevel, string> = {
  A1: "A1 – Anfänger",
  A2: "A2 – Grundlegende Kenntnisse",
  B1: "B1 – Fortgeschrittene Sprachverwendung",
  B2: "B2 – Selbstständige Sprachverwendung",
  C1: "C1 – Fachkundige Sprachkenntnisse",
  C2: "C2 – Annähernd muttersprachlich",
  Muttersprache: "Muttersprache",
};

export const CATEGORY_LABELS: Record<SkillCategory, string> = {
  hard: "Hard Skills",
  digital: "Digitale Skills",
  green: "Green Skills",
  soft: "Soft Skills",
};

export const CATEGORY_ICONS: Record<SkillCategory, string> = {
  hard: "🔧",
  digital: "💻",
  green: "🌱",
  soft: "🤝",
};

const categoryLabels = new Map(Object.entries(CATEGORY_LABELS));
const categoryIcons = new Map(Object.entries(CATEGORY_ICONS));
const languageLabels = new Map(Object.entries(LANGUAGE_LEVEL_LABELS));

export function getSkillCategoryPresentation(category: string) {
  return { label: categoryLabels.get(category) ?? "Skills", icon: categoryIcons.get(category) ?? "🔧" };
}

export function isLanguageLevel(value: string): value is LanguageLevel {
  return languageLabels.has(value);
}

export function getLanguageLevelLabel(level: string) {
  return languageLabels.get(level) ?? level;
}

export const MAX_SOFT_SKILLS = 8;

export const selectClassName =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

// ─── Smart Tips ───────────────────────────────────────────
export const SMART_TIPS = [
  {
    title: "Skills an Stelle anpassen",
    tip: "Passen Sie Ihre Skills an die Stellenausschreibung an — verwenden Sie die gleichen Begriffe.",
  },
  {
    title: "Expertise quantifizieren",
    tip: 'Quantifizieren Sie Expertise — z.\u00a0B. "5 Jahre Python-Erfahrung" oder "SAP-Zertifizierung".',
  },
  {
    title: "Soft Skills fokussieren",
    tip: "Max 8 Soft Skills empfohlen — wählen Sie die relevantesten für die Zielposition.",
  },
] as const;
