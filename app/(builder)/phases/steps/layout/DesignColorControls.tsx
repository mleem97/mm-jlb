import { Label } from "@/components/ui/label";
import { useTranslations } from "@/i18n/client";
import { colorPalettes } from "@/lib/data/colorPalettes";
import { PaletteButton } from "./LayoutCards";
import type { DesignControlsProps } from "./designControls";

function LayoutColorField({ id, label, color, onChange }: {
  id: string;
  label: string;
  color: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="color"
          value={color}
          onChange={(event) => { onChange(event.target.value); }}
          className="h-9 w-14 rounded border border-input cursor-pointer"
        />
        <span className="text-xs text-muted-foreground font-mono">{color}</span>
      </div>
    </div>
  );
}

export function DesignColorControls({ layoutConfig, setLayoutConfig }: DesignControlsProps) {
  const t = useTranslations("step7");
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold">{t("colors")}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <LayoutColorField id="primaryColor" label={t("primaryColor")} color={layoutConfig.primaryColor}
          onChange={(primaryColor) => { setLayoutConfig({ primaryColor }); }} />
        <LayoutColorField id="secondaryColor" label={t("secondaryColor")} color={layoutConfig.secondaryColor}
          onChange={(secondaryColor) => { setLayoutConfig({ secondaryColor }); }} />
      </div>
      <div>
        <Label className="mb-2 block">{t("colorPalettes")}</Label>
        <div className="flex flex-wrap gap-2">
          {colorPalettes.map((palette) => (
            <PaletteButton
              key={palette.name}
              palette={palette}
              active={layoutConfig.primaryColor === palette.primary && layoutConfig.secondaryColor === palette.secondary}
              onClick={() => { setLayoutConfig({ primaryColor: palette.primary, secondaryColor: palette.secondary }); }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
