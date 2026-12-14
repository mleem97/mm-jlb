"use client";

import { GripVertical, Pencil, Trash2 } from "lucide-react";
import { m as motion } from "motion/react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatYearMonth } from "@/lib/utils/gapDetection";
import type { Education } from "@/types/education";
import { getEducationBadgeVariant } from "./constants";

// ─── Sortable Education Card ──────────────────────────────
export function SortableEducationCard({
  education,
  onEdit,
  onDelete,
}: {
  education: Education;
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
  } = useSortable({ id: education.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const dateRange = education.endDate
    ? `${formatYearMonth(education.startDate)} — ${formatYearMonth(education.endDate)}`
    : `${formatYearMonth(education.startDate)} — Heute`;

  const subtitle = [education.degree, education.fieldOfStudy]
    .filter(Boolean)
    .join(" — ");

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
          aria-label="Abschluss verschieben"
        >
          <GripVertical className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="font-semibold truncate">{education.institution}</h4>
              {subtitle && (
                <p className="text-sm text-muted-foreground truncate">{subtitle}</p>
              )}
            </div>
            <Badge variant={getEducationBadgeVariant(education.type)} className="shrink-0">
              {education.type}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-1">{dateRange}</p>
          {education.grade && (
            <p className="text-xs text-muted-foreground">Note: {education.grade}</p>
          )}
          {education.description && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
              {education.description}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => { onEdit(education.id); }}
            aria-label="Abschluss bearbeiten"
          >
            <Pencil className="w-4 h-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => { onDelete(education.id); }}
            aria-label="Abschluss löschen"
          >
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
