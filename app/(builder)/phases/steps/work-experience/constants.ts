// ─── Constants ─────────────────────────────────────────────


export const GAP_EXPLANATION_PRESETS = [
  "Elternzeit",
  "Sabbatical",
  "Weiterbildung",
  "Arbeitssuche",
  "Sonstiges",
] as const;

// ─── Smart-Tip content ────────────────────────────────────
export const smartTips = [
  {
    title: "Erfolge quantifizieren",
    tip: 'Beschreiben Sie Erfolge quantifizierbar (z.\u00a0B. "+20\u00a0% Umsatz", "30\u00a0% schnellere Ladezeiten").',
  },
  {
    title: "Relevanz betonen",
    tip: "Betonen Sie Aufgaben und Erfolge, die zur gewünschten Stelle passen.",
  },
  {
    title: "Lücken erklären",
    tip: "Lücken im Lebenslauf sind normal — erklären Sie sie kurz und ehrlich.",
  },
  {
    title: "Aktionsverben verwenden",
    tip: 'Starten Sie Aufgaben mit starken Verben: "Entwickelte", "Koordinierte", "Optimierte".',
  },
] as const;

// ─── Month/Year Select Helpers ────────────────────────────

export { MONTHS, currentYear, YEARS, selectClassName } from "../form-controls/date-options";
