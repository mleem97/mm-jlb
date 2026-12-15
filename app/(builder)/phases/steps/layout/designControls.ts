import type { ApplicationStore } from "@/store/types";
import type { FontFamily, HeaderStyle, PhotoPosition } from "@/types/layoutConfig";

export type DesignControlsProps = Pick<ApplicationStore, "layoutConfig" | "setLayoutConfig">;

export const FONT_OPTIONS: { value: FontFamily; label: string; }[] = [
  { value: "Inter", label: "Inter" },
  { value: "Roboto", label: "Roboto" },
  { value: "Merriweather", label: "Merriweather" },
  { value: "Open Sans", label: "Open Sans" },
  { value: "Lato", label: "Lato" },
];

export const PHOTO_POSITION_OPTIONS: { value: PhotoPosition; key: string; }[] = [
  { value: "top-right", key: "topRight" },
  { value: "top-left", key: "topLeft" },
  { value: "sidebar", key: "sidebar" },
];

export const HEADER_STYLE_OPTIONS: { value: HeaderStyle; key: string; }[] = [
  { value: "centered", key: "centered" },
  { value: "left-aligned", key: "leftAligned" },
  { value: "minimal", key: "minimal" },
];
