import type { TrackerEntry, TrackerStatus } from "@/types/exportConfig";

export type StatusFilter = TrackerStatus | "alle";
export type SortField = "date" | "company";
export interface EntrySort { field: SortField; direction: "asc" | "desc"; }

function entryTime(value: string): number {
  const time = Date.parse(value);
  return Number.isNaN(time) ? 0 : time;
}

export function filterAndSortEntries(
  entries: readonly TrackerEntry[],
  status: StatusFilter,
  sort: EntrySort,
): TrackerEntry[] {
  return entries.filter((entry) => status === "alle" || entry.status === status)
    .toSorted((left, right) => {
      const comparison = sort.field === "date"
        ? entryTime(left.appliedAt) - entryTime(right.appliedAt)
        : left.companyName.localeCompare(right.companyName, "de");
      return sort.direction === "asc" ? comparison : -comparison;
    });
}

export function formatEntryDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Datum unbekannt" : date.toLocaleDateString("de-DE", {
    day: "2-digit", month: "2-digit", year: "numeric",
  });
}
