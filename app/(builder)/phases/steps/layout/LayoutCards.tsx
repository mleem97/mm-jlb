"use client";

import { Badge } from "@/components/ui/badge";
import { useTranslations } from "@/i18n/client";
import type { colorPalettes } from "@/lib/data/colorPalettes";
import type { templates } from "@/lib/data/templates";
import { Check } from "lucide-react";
import { m as motion } from "motion/react";
import { TemplateMiniPreview } from "./TemplateMiniPreview";

interface DocCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  checked: boolean;
  recommended?: boolean;
  onChange: (checked: boolean) => void;
}

export function DocCard({ icon, title, description, checked, recommended, onChange }: DocCardProps) {
  const tc = useTranslations("common");
  return (
    <motion.button
      type="button"
      onClick={() => { onChange(!checked); }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={`relative flex items-start gap-4 rounded-xl border-2 p-5 text-left transition-colors w-full ${checked
        ? "border-primary bg-primary/5"
        : "border-muted-foreground/20 bg-card hover:border-muted-foreground/40"
        }`}
    >
      <div
        className={`shrink-0 rounded-lg p-2.5 ${checked ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
          }`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm">{title}</span>
          {recommended && (
            <Badge variant="secondary" className="text-xs">
              {tc("recommended")}
            </Badge>
          )}
        </div>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </div>
      <div
        className={`shrink-0 flex h-5 w-5 items-center justify-center rounded border-2 transition-colors ${checked ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30"
          }`}
      >
        {checked && <Check className="h-3 w-3" />}
      </div>
    </motion.button>
  );
}

interface TemplateCardProps {
  template: (typeof templates)[number];
  selected: boolean;
  onClick: () => void;
}

export function TemplateCard({ template, selected, onClick }: TemplateCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`relative flex flex-col rounded-xl border-2 overflow-hidden text-left transition-colors ${selected
        ? "border-primary shadow-lg ring-2 ring-primary/20"
        : "border-muted-foreground/20 hover:border-muted-foreground/40"
        }`}
    >
      <div className="relative">
        <TemplateMiniPreview template={template} />
        {selected && (
          <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full p-1">
            <Check className="h-3 w-3" />
          </div>
        )}
      </div>
      {/* Info */}
      <div className="p-4 space-y-2">
        <h4 className="font-semibold text-sm">{template.name}</h4>
        <p className="text-xs text-muted-foreground leading-relaxed">{template.description}</p>
        <div className="flex flex-wrap gap-1 pt-1">
          {template.features.map((f) => (
            <Badge key={f} variant="outline" className="text-[10px] px-1.5 py-0">
              {f}
            </Badge>
          ))}
        </div>
      </div>
    </motion.button>
  );
}

// ─── Color Palette Button ──────────────────────────────────
interface PaletteButtonProps {
  palette: (typeof colorPalettes)[number];
  active: boolean;
  onClick: () => void;
}

export function PaletteButton({ palette, active, onClick }: PaletteButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2 rounded-lg border-2 px-3 py-2 text-left transition-colors text-xs ${active ? "border-primary bg-primary/5" : "border-muted-foreground/20 hover:border-muted-foreground/40"
        }`}
    >
      <div className="flex gap-1">
        <div className="h-5 w-5 rounded" style={{ backgroundColor: palette.primary }} />
        <div className="h-5 w-5 rounded" style={{ backgroundColor: palette.secondary }} />
      </div>
      <span className="font-medium">{palette.name}</span>
    </button>
  );
}
