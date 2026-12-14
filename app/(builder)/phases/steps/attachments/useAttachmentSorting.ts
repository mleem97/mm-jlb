"use client";

import { KeyboardSensor, PointerSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useCallback } from "react";
import { toast } from "sonner";
import type { useTranslations } from "@/i18n/client";
import type { ApplicationStore } from "@/store/types";
import type { Attachment } from "@/types/attachment";

export function useAttachmentSorting(
  attachments: Attachment[],
  reorderAttachments: ApplicationStore["reorderAttachments"],
  t: ReturnType<typeof useTranslations>,
) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = attachments.findIndex((attachment) => attachment.id === active.id);
    const newIndex = attachments.findIndex((attachment) => attachment.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;
    reorderAttachments(oldIndex, newIndex);
    toast.success(t("orderUpdated"));
  }, [attachments, reorderAttachments, t]);

  return { sensors, handleDragEnd };
}
