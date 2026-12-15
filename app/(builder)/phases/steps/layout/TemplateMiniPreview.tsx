import type { templates } from "@/lib/data/templates";
import {
  ClassicMiniPreview,
  ModernMiniPreview,
  CreativeMiniPreview,
  TechMiniPreview,
  ExecutiveMiniPreview,
  AcademicMiniPreview,
  FallbackMiniPreview
} from "./TemplateMiniLayouts";

export function TemplateMiniPreview({ template }: { template: (typeof templates)[number] }) {
  const colors = template.previewColors;
  switch (template.id) {
    case "classic": return <ClassicMiniPreview {...colors} />;
    case "modern": return <ModernMiniPreview {...colors} />;
    case "creative": return <CreativeMiniPreview {...colors} />;
    case "tech": return <TechMiniPreview {...colors} />;
    case "executive": return <ExecutiveMiniPreview {...colors} />;
    case "academic": return <AcademicMiniPreview {...colors} />;
    default: return <FallbackMiniPreview {...colors} />;
  }
}
