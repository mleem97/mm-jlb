import { useId } from "react";
import { RotateCw, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/i18n/client";

interface CropControlsProps {
  zoom: number;
  setZoom: (value: number) => void;
  rotation: number;
  setRotation: (value: number) => void;
  cropShape: "rect" | "round";
  setCropShape: (value: "rect" | "round") => void;
}

export function CropControls({ zoom, setZoom, rotation, setRotation, cropShape, setCropShape }: CropControlsProps) {
  const t = useTranslations("photoCrop");
  const id = useId();
  return (
    <div className="space-y-4 border-t px-6 py-4">
      <div className="flex items-center gap-3">
        <ZoomIn aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <label htmlFor={`${id}-zoom`} className="w-16 shrink-0 text-sm font-medium">{t("zoom")}</label>
        <input id={`${id}-zoom`} type="range" min={1} max={3} step={0.01} value={zoom}
          onChange={(event) => { setZoom(Number(event.target.value)); }} className="h-2 w-full cursor-pointer accent-primary" />
        <output htmlFor={`${id}-zoom`} className="w-12 text-right text-sm text-muted-foreground">{zoom.toFixed(1)}x</output>
      </div>
      <div className="flex items-center gap-3">
        <RotateCw aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <label htmlFor={`${id}-rotation`} className="w-16 shrink-0 text-sm font-medium">{t("rotation")}</label>
        <input id={`${id}-rotation`} type="range" min={-180} max={180} step={1} value={rotation}
          onChange={(event) => { setRotation(Number(event.target.value)); }} className="h-2 w-full cursor-pointer accent-primary" />
        <output htmlFor={`${id}-rotation`} className="w-12 text-right text-sm text-muted-foreground">{rotation}°</output>
      </div>
      <fieldset className="flex items-center gap-3">
        <legend className="mb-2 text-sm font-medium">{t("shape")}</legend>
        <Button type="button" aria-pressed={cropShape === "rect"} variant={cropShape === "rect" ? "default" : "outline"}
          size="sm" onClick={() => { setCropShape("rect"); }}>{t("rect")}</Button>
        <Button type="button" aria-pressed={cropShape === "round"} variant={cropShape === "round" ? "default" : "outline"}
          size="sm" onClick={() => { setCropShape("round"); }}>{t("round")}</Button>
      </fieldset>
    </div>
  );
}
