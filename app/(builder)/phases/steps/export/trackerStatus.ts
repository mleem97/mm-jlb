import type { TrackerStatus } from "@/types/exportConfig";

export const TRACKER_STATUS_OPTIONS = [
  { value: "entwurf", label: "Entwurf", labelKey: "statusDraft", color: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300" },
  { value: "gesendet", label: "Gesendet", labelKey: "statusSent", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300" },
  { value: "antwort", label: "Antwort", labelKey: "statusReply", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300" },
  { value: "absage", label: "Absage", labelKey: "statusRejection", color: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300" },
  { value: "zusage", label: "Zusage", labelKey: "statusAccepted", color: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300" },
] as const satisfies readonly { value: TrackerStatus; label: string; labelKey: string; color: string; }[];

export function getTrackerStatus(value: string) {
  return TRACKER_STATUS_OPTIONS.find((option) => option.value === value) ?? TRACKER_STATUS_OPTIONS[0];
}
