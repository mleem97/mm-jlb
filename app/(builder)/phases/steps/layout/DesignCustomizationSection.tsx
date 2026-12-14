"use client";

import {
  Eye
} from "lucide-react";
import { m as motion } from "motion/react";

import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useTranslations } from "@/i18n/client";
import { colorPalettes } from "@/lib/data/colorPalettes";
import { useApplicationStore } from "@/store/applicationStore";
import type { FontFamily, HeaderStyle, PhotoPosition } from "@/types/layoutConfig";
import { PaletteButton } from "./LayoutCards";

const FONT_OPTIONS: { value: FontFamily; label: string; }[] = [
  { value: "Inter", label: "Inter" },
  { value: "Roboto", label: "Roboto" },
  { value: "Merriweather", label: "Merriweather" },
  { value: "Open Sans", label: "Open Sans" },
  { value: "Lato", label: "Lato" },
];

const PHOTO_POSITION_OPTIONS: { value: PhotoPosition; key: string; }[] = [
  { value: "top-right", key: "topRight" },
  { value: "top-left", key: "topLeft" },
  { value: "sidebar", key: "sidebar" },
];

const HEADER_STYLE_OPTIONS: { value: HeaderStyle; key: string; }[] = [
  { value: "centered", key: "centered" },
  { value: "left-aligned", key: "leftAligned" },
  { value: "minimal", key: "minimal" },
];

export function DesignCustomizationSection() {
  const t = useTranslations("step7");
  const layoutConfig = useApplicationStore((state) => state.layoutConfig);
  const setLayoutConfig = useApplicationStore((state) => state.setLayoutConfig);
  const handlePaletteSelect = (palette: (typeof colorPalettes)[number]) => {
    setLayoutConfig({ primaryColor: palette.primary, secondaryColor: palette.secondary });
  };
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
    >
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Eye className="h-5 w-5 text-primary" />
        {t("designCustomization")}
      </h2>
      <Card className="p-6 space-y-6">
        {/* Colors */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold">{t("colors")}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="primaryColor">{t("primaryColor")}</Label>
              <div className="flex items-center gap-2">
                <input
                  id="primaryColor"
                  type="color"
                  value={layoutConfig.primaryColor}
                  onChange={(e) => { setLayoutConfig({ primaryColor: e.target.value }); }}
                  className="h-9 w-14 rounded border border-input cursor-pointer"
                />
                <span className="text-xs text-muted-foreground font-mono">
                  {layoutConfig.primaryColor}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="secondaryColor">{t("secondaryColor")}</Label>
              <div className="flex items-center gap-2">
                <input
                  id="secondaryColor"
                  type="color"
                  value={layoutConfig.secondaryColor}
                  onChange={(e) => { setLayoutConfig({ secondaryColor: e.target.value }); }}
                  className="h-9 w-14 rounded border border-input cursor-pointer"
                />
                <span className="text-xs text-muted-foreground font-mono">
                  {layoutConfig.secondaryColor}
                </span>
              </div>
            </div>
          </div>

          {/* Palette presets */}
          <div>
            <Label className="mb-2 block">{t("colorPalettes")}</Label>
            <div className="flex flex-wrap gap-2">
              {colorPalettes.map((palette) => (
                <PaletteButton
                  key={palette.name}
                  palette={palette}
                  active={
                    layoutConfig.primaryColor === palette.primary &&
                    layoutConfig.secondaryColor === palette.secondary
                  }
                  onClick={() => { handlePaletteSelect(palette); }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Typography */}
        <div className="space-y-4 border-t pt-4">
          <h3 className="text-sm font-semibold">{t("typography")}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fontFamily">{t("font")}</Label>
              <select
                id="fontFamily"
                value={layoutConfig.fontFamily}
                onChange={(event) => {
                  const option = FONT_OPTIONS.find((item) => item.value === event.target.value);
                  if (option) setLayoutConfig({ fontFamily: option.value });
                }}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {FONT_OPTIONS.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="fontSize">
                {t("fontSizeLabel", { size: layoutConfig.fontSize })}
              </Label>
              <input
                id="fontSize"
                type="range"
                min={10}
                max={14}
                step={1}
                value={layoutConfig.fontSize}
                onChange={(e) => { setLayoutConfig({ fontSize: Number(e.target.value) }); }}
                className="w-full accent-primary"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>10pt</span>
                <span>14pt</span>
              </div>
            </div>
          </div>
        </div>

        {/* Header & Photo */}
        <div className="space-y-4 border-t pt-4">
          <h3 className="text-sm font-semibold">{t("headerAndPhoto")}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="headerStyle">{t("headerStyle")}</Label>
              <select
                id="headerStyle"
                value={layoutConfig.headerStyle}
                onChange={(event) => {
                  const option = HEADER_STYLE_OPTIONS.find((item) => item.value === event.target.value);
                  if (option) setLayoutConfig({ headerStyle: option.value });
                }}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {HEADER_STYLE_OPTIONS.map((h) => (
                  <option key={h.value} value={h.value}>
                    {t(h.key)}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="photoPosition">{t("photoPosition")}</Label>
              <select
                id="photoPosition"
                value={layoutConfig.photoPosition}
                onChange={(event) => {
                  const option = PHOTO_POSITION_OPTIONS.find((item) => item.value === event.target.value);
                  if (option) setLayoutConfig({ photoPosition: option.value });
                }}
                disabled={!layoutConfig.showPhoto}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50"
              >
                {PHOTO_POSITION_OPTIONS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {t(p.key)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <Checkbox
              id="showPhoto"
              checked={layoutConfig.showPhoto}
              onCheckedChange={(checked) => { setLayoutConfig({ showPhoto: checked }); }}
            />
            <Label htmlFor="showPhoto" className="cursor-pointer">
              {t("showPhoto")}
            </Label>
          </div>
        </div>
      </Card>
    </motion.section>
  );
}
