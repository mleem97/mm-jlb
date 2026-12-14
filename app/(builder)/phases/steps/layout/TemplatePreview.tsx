import type { TemplateId } from "@/types/layoutConfig";
import { AcademicPreview } from "./AcademicPreview";
import { ClassicPreview } from "./ClassicPreview";
import { CreativePreview } from "./CreativePreview";
import { ExecutivePreview } from "./ExecutivePreview";
import { ModernPreview } from "./ModernPreview";
import type { PreviewData } from "./previewData";
import { TechPreview } from "./TechPreview";

export function TemplatePreview({ template, data }: { template: TemplateId; data: PreviewData; }) {
  switch (template) {
    case "modern": return <ModernPreview {...data} />;
    case "creative": return <CreativePreview {...data} />;
    case "tech": return <TechPreview {...data} />;
    case "executive": return <ExecutivePreview {...data} />;
    case "academic": return <AcademicPreview {...data} />;
    default: return <ClassicPreview {...data} />;
  }
}
