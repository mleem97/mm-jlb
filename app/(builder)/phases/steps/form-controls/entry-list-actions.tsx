"use client";

import type { ReactNode } from "react";
import { Plus, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface EntryListActionsProps {
  empty: boolean;
  title: string;
  description: string;
  addLabel: string;
  icon: LucideIcon;
  onAdd: () => void;
  children: ReactNode;
}

export function EntryListActions({ empty, title, description, addLabel, icon: Icon, onAdd, children }: EntryListActionsProps) {
  return (
    <>
      {empty && (
        <Card className="p-12 text-center">
          <Icon className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground mb-6">{description}</p>
          <Button onClick={onAdd} className="gap-2"><Plus className="w-4 h-4" />{addLabel}</Button>
        </Card>
      )}
      {children}
      {!empty && (
        <Button type="button" variant="outline" onClick={onAdd} className="gap-2 w-full">
          <Plus className="w-4 h-4" />{addLabel}
        </Button>
      )}
    </>
  );
}
