"use client";

import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EntryCardActionsProps {
  id: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  editLabel: string;
  deleteLabel: string;
}

export function EntryCardActions({ id, onEdit, onDelete, editLabel, deleteLabel }: EntryCardActionsProps) {
  return (
    <div className="flex items-center gap-1 shrink-0">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => {
          onEdit(id);
        }}
        aria-label={editLabel}
      >
        <Pencil className="w-4 h-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => {
          onDelete(id);
        }}
        aria-label={deleteLabel}
      >
        <Trash2 className="w-4 h-4 text-destructive" />
      </Button>
    </div>
  );
}
