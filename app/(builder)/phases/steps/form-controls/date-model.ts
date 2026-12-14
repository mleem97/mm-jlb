import { MONTHS, YEARS, currentYear } from "./date-options";

export function updateYearMonth(value: string | undefined, part: "month" | "year", next: string) {
  if (next === "") return "";
  const month = value?.slice(5, 7) ?? "";
  const year = value?.slice(0, 4) ?? "";
  if (part === "month") {
    if (!MONTHS.some((option) => option.value === next)) return value ?? "";
    return `${year === "" ? currentYear : year}-${next}`;
  }
  if (!YEARS.some((option) => String(option) === next)) return value ?? "";
  return `${next}-${month === "" ? "01" : month}`;
}
