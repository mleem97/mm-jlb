import type { AttachmentCategory } from "@/types/attachment";

export const CURRENT_STEP = 8;
export const TOTAL_STEPS = 9;

export const CATEGORY_OPTIONS: { value: AttachmentCategory; key: string; }[] = [
  { value: "zeugnis", key: "types.zeugnis" },
  { value: "zertifikat", key: "types.zertifikat" },
  { value: "referenz", key: "types.referenz" },
  { value: "arbeitsprobe", key: "types.arbeitsprobe" },
  { value: "sonstiges", key: "types.sonstiges" },
];

export const ACCEPT_STRING =
  "application/pdf,image/jpeg,image/png,image/webp,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export function categoryLabelKey(value: string) {
  return CATEGORY_OPTIONS.find((option) => option.value === value)?.key ?? "types.sonstiges";
}
