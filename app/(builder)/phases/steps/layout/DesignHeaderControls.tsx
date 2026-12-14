import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useTranslations } from "@/i18n/client";
import { HEADER_STYLE_OPTIONS, PHOTO_POSITION_OPTIONS, type DesignControlsProps } from "./designControls";
import { DesignSelectField } from "./DesignSelectField";

export function DesignHeaderControls({ layoutConfig, setLayoutConfig }: DesignControlsProps) {
  const t = useTranslations("step7");
  return (
    <div className="space-y-4 border-t pt-4">
      <h3 className="text-sm font-semibold">{t("headerAndPhoto")}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <DesignSelectField
          id="headerStyle"
          label={t("headerStyle")}
          value={layoutConfig.headerStyle}
          options={HEADER_STYLE_OPTIONS.map((option) => ({ value: option.value, label: t(option.key) }))}
          onChange={(headerStyle) => { setLayoutConfig({ headerStyle }); }}
        />
        <DesignSelectField
          id="photoPosition"
          label={t("photoPosition")}
          value={layoutConfig.photoPosition}
          options={PHOTO_POSITION_OPTIONS.map((option) => ({ value: option.value, label: t(option.key) }))}
          onChange={(photoPosition) => { setLayoutConfig({ photoPosition }); }}
          disabled={!layoutConfig.showPhoto}
          className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50"
        />
      </div>
      <div className="flex items-center gap-2 pt-1">
        <Checkbox
          id="showPhoto"
          checked={layoutConfig.showPhoto}
          onCheckedChange={(checked) => { setLayoutConfig({ showPhoto: checked }); }}
        />
        <Label htmlFor="showPhoto" className="cursor-pointer">{t("showPhoto")}</Label>
      </div>
    </div>
  );
}
