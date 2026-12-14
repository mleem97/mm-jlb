"use client";

import {
  List
} from "lucide-react";
import { m as motion } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

import { categoryLabelKey } from "./constants";
import { useAttachmentManager } from "./useAttachmentManager";

type Props = Pick<ReturnType<typeof useAttachmentManager>, "t" | "attachments" | "indexAsSeparatePage" | "setIndexAsSeparatePage" | "customTitles">;

export function AttachmentIndex({ t, attachments, indexAsSeparatePage, setIndexAsSeparatePage, customTitles }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
    >
      <Card>
        <div className="p-5 border-b">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <List className="h-5 w-5" />
            {t("attachmentIndex")}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {t("attachmentIndexDesc")}
          </p>
        </div>

        <div className="p-5 space-y-4">
          {/* Toggle */}
          <div className="flex items-center gap-3">
            <Label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="indexMode"
                checked={indexAsSeparatePage}
                onChange={() => { setIndexAsSeparatePage(true); }}
                className="accent-primary"
              />
              <span className="text-sm">{t("indexAsSeparatePage")}</span>
            </Label>
            <Label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="indexMode"
                checked={!indexAsSeparatePage}
                onChange={() => { setIndexAsSeparatePage(false); }}
                className="accent-primary"
              />
              <span className="text-sm">{t("indexInCoverLetter")}</span>
            </Label>
          </div>

          {/* Preview */}
          <Card className="p-4 bg-muted/30 border-dashed">
            <p className="text-xs font-semibold text-muted-foreground uppercase mb-3">
              {t("imagePreview")}
            </p>
            <ol className="space-y-2 list-decimal list-inside">
              {attachments.map((att) => {
                const title =
                  customTitles.get(att.id) ??
                  att.fileName.replace(/\.[^.]+$/, "");
                return (
                  <li key={att.id} className="text-sm flex items-center gap-2">
                    <span className="flex-1">
                      {title}
                    </span>
                    <Badge variant="secondary" className="text-xs shrink-0">
                      {t(categoryLabelKey(att.category))}
                    </Badge>
                    <span className="text-xs text-muted-foreground shrink-0">
                      ({att.fileType.toUpperCase()})
                    </span>
                  </li>
                );
              })}
            </ol>
          </Card>
        </div>
      </Card>
    </motion.section>
  );
}
