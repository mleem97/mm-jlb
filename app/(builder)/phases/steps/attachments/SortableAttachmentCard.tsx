"use client";

import {
  useSortable
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Eye,
  GripVertical,
  Trash2
} from "lucide-react";
import { m as motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useTranslations } from "@/i18n/client";
import type { Attachment, AttachmentCategory } from "@/types/attachment";

import { CATEGORY_OPTIONS } from "./constants";
import { fileTypeIcon, formatFileSize } from "./formatAttachment";

export function SortableAttachmentCard({
  attachment,
  customTitle,
  onCategoryChange,
  onPreview,
  onDelete,
  onTitleChange,
}: {
  attachment: Attachment;
  customTitle: string;
  onCategoryChange: (id: string, category: AttachmentCategory) => void;
  onPreview: (attachment: Attachment) => void;
  onDelete: (id: string) => void;
  onTitleChange: (id: string, title: string) => void;
}) {
  const t = useTranslations("step8");
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: attachment.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isDragging ? 0.5 : 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="p-4 flex items-center gap-3 group hover:shadow-md transition-shadow">
        {/* Drag Handle */}
        <button
          type="button"
          className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground touch-none"
          {...attributes}
          {...listeners}
          aria-label={t("moveAttachment")}
        >
          <GripVertical className="w-5 h-5" />
        </button>

        {/* File Icon */}
        {fileTypeIcon(attachment.fileType)}

        {/* Content */}
        <div className="flex-1 min-w-0">
          <Input
            value={customTitle}
            onChange={(e) => { onTitleChange(attachment.id, e.target.value); }}
            className="h-7 text-sm font-medium border-transparent hover:border-border focus:border-primary px-1"
            aria-label={t("attachmentTitle")}
          />
          <p className="text-xs text-muted-foreground px-1">
            {formatFileSize(attachment.fileSize)} · {attachment.fileType.toUpperCase()}
          </p>
        </div>

        {/* Category Selector */}
        <select
          value={attachment.category}
          onChange={(e) => {
            const option = CATEGORY_OPTIONS.find((item) => item.value === e.target.value);
            if (option) onCategoryChange(attachment.id, option.value);
          }}
          className="text-xs border rounded-md px-2 py-1 bg-background"
          aria-label={t("selectCategory")}
        >
          {CATEGORY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {t(opt.key)}
            </option>
          ))}
        </select>

        {/* Actions */}
        <div className="flex items-center gap-1 shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => { onPreview(attachment); }}
            aria-label={t("imagePreview")}
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => { onDelete(attachment.id); }}
            aria-label={t("deleteAttachment")}
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
