"use client";

import {
  Eye,
  ZoomIn,
  ZoomOut
} from "lucide-react";
import { AnimatePresence, m as motion } from "motion/react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import { LivePreview } from "./LivePreview";

export function LayoutPreviewPanel() {
  const t = useTranslations("step7");
  const layoutConfig = useApplicationStore((state) => state.layoutConfig);
  const [zoom, setZoom] = useState(100);
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
    >
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Eye className="h-5 w-5 text-primary" />
        {t("previewTitle")}
      </h2>
      <Card className="p-6">
        {/* Zoom controls */}
        <div className="flex items-center gap-2 mb-4">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => { setZoom(75); }}
            className={zoom === 75 ? "ring-2 ring-primary" : ""}
          >
            <ZoomOut className="h-3 w-3 mr-1" />
            75%
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => { setZoom(100); }}
            className={zoom === 100 ? "ring-2 ring-primary" : ""}
          >
            100%
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => { setZoom(125); }}
            className={zoom === 125 ? "ring-2 ring-primary" : ""}
          >
            <ZoomIn className="h-3 w-3 mr-1" />
            125%
          </Button>
        </div>

        {/* Preview container */}
        <div
          className="overflow-auto bg-muted/30 rounded-lg p-6 flex justify-center"
          style={{
            minHeight: 300,
            maxHeight: 600,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={layoutConfig.templateId}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <LivePreview zoom={zoom} />
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="text-xs text-muted-foreground mt-3 text-center">
          {t("previewDisclaimer")}
        </p>
      </Card>
    </motion.section>
  );
}
