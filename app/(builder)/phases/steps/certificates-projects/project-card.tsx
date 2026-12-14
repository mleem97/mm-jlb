"use client";

import { ExternalLink, FolderKanban } from "lucide-react";
import { m as motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatYearMonth } from "@/lib/utils/gapDetection";
import type { Project } from "@/types/project";
import { EntryCardActions } from "../form-controls/entry-card-actions";

// ─── Project Card ──────────────────────────────────────────
export function ProjectCard({
  project,
  onEdit,
  onDelete,
}: {
  project: Project;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="p-4 flex items-start gap-3 group hover:shadow-md transition-shadow">
        <div className="mt-1 text-primary">
          <FolderKanban className="w-5 h-5" />
        </div>

        <ProjectDetails project={project} />
        <EntryCardActions
          id={project.id}
          onEdit={onEdit}
          onDelete={onDelete}
          editLabel="Projekt bearbeiten"
          deleteLabel="Projekt löschen"
        />
      </Card>
    </motion.div>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  const dateRange = project.endDate
    ? `${formatYearMonth(project.startDate)} — ${formatYearMonth(project.endDate)}`
    : `${formatYearMonth(project.startDate)} — Heute`;

  return (
    <div className="flex-1 min-w-0">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="font-semibold truncate">{project.name}</h4>
          {project.role && (
            <p className="text-sm text-muted-foreground truncate">{project.role}</p>
          )}
        </div>
      </div>
      <p className="text-xs text-muted-foreground mt-1">{dateRange}</p>
      {project.description && (
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
          {project.description}
        </p>
      )}
      {project.technologies.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>
      )}
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-1"
        >
          <ExternalLink className="w-3 h-3" />
          Projekt ansehen
        </a>
      )}
    </div>
  );
}
