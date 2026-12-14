"use client";

import type { FormEventHandler, ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { m } from "motion/react";
import { useTranslations } from "@/i18n/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface EntryFormProps {
  title: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onCancel: () => void;
  children: ReactNode;
  disabled?: boolean;
}

export function EntryForm({ title, onSubmit, onCancel, children, disabled }: EntryFormProps) {
  const t = useTranslations("common");
  return (
    <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.2 }}>
      <Card className="p-8">
        <h3 className="text-lg font-semibold mb-6">{title}</h3>
        <form onSubmit={onSubmit} className="space-y-6">
          <fieldset disabled={disabled} className="space-y-6">
            {children}
            <div className="flex flex-col md:flex-row md:items-center md:justify-end gap-3 pt-4 border-t">
              <Button type="button" variant="outline" onClick={onCancel}>{t("cancel")}</Button>
              <Button type="submit" className="gap-2"><CheckCircle2 className="w-4 h-4" />{t("save")}</Button>
            </div>
          </fieldset>
        </form>
      </Card>
    </m.div>
  );
}
