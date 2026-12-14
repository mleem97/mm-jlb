"use client";

import type { ReactNode } from "react";
import { Plus, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface CollectionSectionProps {
  title: string;
  icon: LucideIcon;
  emptyTitle: string;
  description: string;
  addLabel: string;
  onAdd: () => void;
  disabled: boolean;
  empty: boolean;
  editor?: ReactNode;
  children: ReactNode;
}

export function CollectionSection({ title, icon: Icon, emptyTitle, description, addLabel,
  onAdd, disabled, empty, editor, children }: CollectionSectionProps) {
  return (
    <section>
      <div className="flex items-center gap-3 mb-4">
        <Icon className="w-6 h-6 text-primary" /><h2 className="text-xl font-bold">{title}</h2>
      </div>
      {editor ?? (
        <>
          {empty ? (
            <Card className="p-10 text-center">
              <Icon className="w-10 h-10 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">{emptyTitle}</h3>
              <p className="text-sm text-muted-foreground mb-6">{description}</p>
              <Button onClick={onAdd} className="gap-2" disabled={disabled}><Plus className="w-4 h-4" />{addLabel}</Button>
            </Card>
          ) : children}
          {!empty && (
            <Button type="button" variant="outline" onClick={onAdd} className="gap-2 w-full mt-3" disabled={disabled}>
              <Plus className="w-4 h-4" />{addLabel}
            </Button>
          )}
        </>
      )}
    </section>
  );
}
