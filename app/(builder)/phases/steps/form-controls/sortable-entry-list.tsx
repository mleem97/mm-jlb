"use client";

import type { ReactNode } from "react";
import { AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { useTranslations } from "@/i18n/client";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";

interface SortableEntryListProps {
  entries: readonly { id: string }[];
  onReorder: (from: number, to: number) => void;
  children: ReactNode;
}

export function SortableEntryList({ entries, onReorder, children }: SortableEntryListProps) {
  const t = useTranslations("common");
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  function dragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return;
    const from = entries.findIndex((entry) => entry.id === active.id);
    const to = entries.findIndex((entry) => entry.id === over.id);
    if (from < 0 || to < 0) return;
    onReorder(from, to);
    toast.success(t("success"));
  }
  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={dragEnd}>
      <SortableContext items={entries.map((entry) => entry.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-3"><AnimatePresence mode="popLayout">{children}</AnimatePresence></div>
      </SortableContext>
    </DndContext>
  );
}
