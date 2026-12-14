"use client";

import { GripVertical } from "lucide-react";
import { m as motion } from "motion/react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatYearMonth } from "@/lib/utils/gapDetection";
import type { WorkExperience } from "@/types/workExperience";
import { EntryCardActions } from "../form-controls/entry-card-actions";

// ─── Sortable Position Card ───────────────────────────────
export function SortablePositionCard({
  position,
  onEdit,
  onDelete,
}: {
  position: WorkExperience;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: position.id });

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
      <Card className="p-4 flex items-start gap-3 group hover:shadow-md transition-shadow">
        {/* Drag Handle */}
        <button
          type="button"
          className="mt-1 cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground touch-none"
          {...attributes}
          {...listeners}
          aria-label="Position verschieben"
        >
          <GripVertical className="w-5 h-5" />
        </button>

        <PositionDetails position={position} />
        <EntryCardActions
          id={position.id}
          onEdit={onEdit}
          onDelete={onDelete}
          editLabel="Position bearbeiten"
          deleteLabel="Position löschen"
        />
      </Card>
    </motion.div>
  );
}

function PositionDetails({ position }: { position: WorkExperience }) {
  const dateRange = position.isCurrentJob
    ? `${formatYearMonth(position.startDate)} — Heute`
    : position.endDate
      ? `${formatYearMonth(position.startDate)} — ${formatYearMonth(position.endDate)}`
      : formatYearMonth(position.startDate);

  return (
    <div className="flex-1 min-w-0">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="font-semibold truncate">{position.jobTitle}</h4>
          <p className="text-sm text-muted-foreground truncate">{position.company}</p>
        </div>
        {position.isCurrentJob && (
          <Badge variant="success" className="shrink-0">Aktuell</Badge>
        )}
      </div>
      <p className="text-xs text-muted-foreground mt-1">{dateRange}</p>
      {position.location && (
        <p className="text-xs text-muted-foreground">{position.location}</p>
      )}
      {position.tasks.length > 0 && (
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
          {position.tasks.slice(0, 2).join(" · ")}
          {position.tasks.length > 2 && ` (+${position.tasks.length - 2} weitere)`}
        </p>
      )}
    </div>
  );
}
