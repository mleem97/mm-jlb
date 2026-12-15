"use client";

import {
  Palette
} from "lucide-react";
import { m as motion } from "motion/react";

import { useTranslations } from "@/i18n/client";
import { templates } from "@/lib/data/templates";
import { useApplicationStore } from "@/store/applicationStore";
import type { TemplateId } from "@/types/layoutConfig";
import { TemplateCard } from "./LayoutCards";

export function TemplateSelectionSection() {
  const t = useTranslations("step7");
  const layoutConfig = useApplicationStore((state) => state.layoutConfig);
  const setLayoutConfig = useApplicationStore((state) => state.setLayoutConfig);
  const handleTemplateSelect = (templateId: TemplateId) => { setLayoutConfig({ templateId }); };
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Palette className="h-5 w-5 text-primary" />
        {t("selectTemplate")}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((tpl) => (
          <TemplateCard
            key={tpl.id}
            template={tpl}
            selected={layoutConfig.templateId === tpl.id}
            onClick={() => { handleTemplateSelect(tpl.id); }}
          />
        ))}
      </div>
    </motion.section>
  );
}
