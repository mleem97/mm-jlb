import { describe, expect, it } from "vitest";
import { filterAndSortEntries, formatEntryDate } from "@/app/(builder)/dashboard/filterEntries";
import { getTrackerStatus } from "@/app/(builder)/phases/steps/export/trackerStatus";
import type { TrackerEntry } from "@/types/exportConfig";

const entries: TrackerEntry[] = [
  { id: "old", companyName: "Zeta", jobTitle: "Alt", appliedAt: "2025-01-01T12:00:00Z", status: "entwurf" },
  { id: "new", companyName: "Alpha", jobTitle: "Neu", appliedAt: "2026-12-01T12:00:00Z", status: "gesendet" },
  { id: "invalid", companyName: "Beta", jobTitle: "Import", appliedAt: "not-a-date", status: "entwurf" },
];

describe("dashboard entries", () => {
  it("filters and sorts without mutating persisted entry order", () => {
    expect(filterAndSortEntries(entries, "entwurf", { field: "date", direction: "desc" }).map((entry) => entry.id)).toEqual(["old", "invalid"]);
    expect(filterAndSortEntries(entries, "alle", { field: "company", direction: "asc" }).map((entry) => entry.id)).toEqual(["new", "invalid", "old"]);
    expect(entries.map((entry) => entry.id)).toEqual(["old", "new", "invalid"]);
  });

  it("uses safe display fallbacks for malformed persisted values", () => {
    expect(formatEntryDate("not-a-date")).toBe("Datum unbekannt");
    expect(getTrackerStatus("__proto__").value).toBe("entwurf");
    expect(getTrackerStatus("constructor").value).toBe("entwurf");
    expect(getTrackerStatus("zusage").label).toBe("Zusage");
  });
});
