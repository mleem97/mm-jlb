"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { m as motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { useTranslations } from "@/i18n/client";
import { AttachmentCardActions, AttachmentCardDetails, type AttachmentCardProps } from "./AttachmentCardContent";

export function SortableAttachmentCard(props: AttachmentCardProps) {
  const t = useTranslations("step8");
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: props.attachment.id,
  });
  const style = { transform: CSS.Transform.toString(transform), transition };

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
        <button
          type="button"
          className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground touch-none"
          {...attributes}
          {...listeners}
          aria-label={t("moveAttachment")}
        >
          <GripVertical className="w-5 h-5" />
        </button>
        <AttachmentCardDetails attachment={props.attachment} customTitle={props.customTitle}
          onCategoryChange={props.onCategoryChange} onTitleChange={props.onTitleChange} />
        <AttachmentCardActions attachment={props.attachment} onPreview={props.onPreview} onDelete={props.onDelete} />
      </Card>
    </motion.div>
  );
}
