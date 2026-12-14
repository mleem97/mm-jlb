import { Label } from "@/components/ui/label";
import { useTranslations } from "@/i18n/client";
import { FONT_OPTIONS, type DesignControlsProps } from "./designControls";
import { DesignSelectField } from "./DesignSelectField";

export function DesignTypographyControls({ layoutConfig, setLayoutConfig }: DesignControlsProps) {
  const t = useTranslations("step7");
  return (
    <div className="space-y-4 border-t pt-4">
      <h3 className="text-sm font-semibold">{t("typography")}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <DesignSelectField
          id="fontFamily"
          label={t("font")}
          value={layoutConfig.fontFamily}
          options={FONT_OPTIONS}
          onChange={(fontFamily) => { setLayoutConfig({ fontFamily }); }}
        />
        <div className="space-y-2">
          <Label htmlFor="fontSize">{t("fontSizeLabel", { size: layoutConfig.fontSize })}</Label>
          <input
            id="fontSize"
            type="range"
            min={10}
            max={14}
            step={1}
            value={layoutConfig.fontSize}
            onChange={(event) => { setLayoutConfig({ fontSize: Number(event.target.value) }); }}
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>10pt</span>
            <span>14pt</span>
          </div>
        </div>
      </div>
    </div>
  );
}
