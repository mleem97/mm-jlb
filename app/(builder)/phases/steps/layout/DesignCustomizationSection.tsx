"use client";

import { Eye } from "lucide-react";
import { m as motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import { DesignColorControls } from "./DesignColorControls";
import { DesignTypographyControls } from "./DesignTypographyControls";
import { DesignHeaderControls } from "./DesignHeaderControls";

export function DesignCustomizationSection() {
  const t = useTranslations("step7");
  const layoutConfig = useApplicationStore((state) => state.layoutConfig);
  const setLayoutConfig = useApplicationStore((state) => state.setLayoutConfig);
  const controls = { layoutConfig, setLayoutConfig };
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
        <DesignColorControls {...controls} />
        <DesignTypographyControls {...controls} />
        <DesignHeaderControls {...controls} />
      </Card>
    </motion.section>
  );
}
