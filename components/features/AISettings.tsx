"use client";

import { Dialog } from "radix-ui";
import { Settings, Shield, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useTranslations } from "@/i18n/client";
import { ServerAccessControl } from "./ServerAccessControl";
import { KeyField } from "./ai/KeyField";
import { ProviderFields } from "./ai/ProviderFields";

interface AISettingsProps {
  open: boolean;
  onClose: () => void;
}

export function AISettings({ open, onClose }: AISettingsProps) {
  const t = useTranslations("ai");
  return <Dialog.Root open={open} onOpenChange={(next) => { if (!next) onClose(); }}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
      <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%_-_2rem)] max-w-lg max-h-[90dvh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border border-border bg-background shadow-2xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div className="flex items-center gap-2">
            <Settings className="size-5 text-primary" />
            <Dialog.Title className="text-lg font-semibold">{t("settings")}</Dialog.Title>
          </div>
          <Dialog.Close asChild><Button type="button" variant="ghost" size="sm" className="size-8 p-0" aria-label={t("done")}><X className="size-4" /></Button></Dialog.Close>
        </div>
        <Dialog.Description className="sr-only">{t("privacyNotice")}</Dialog.Description>
        <div className="space-y-5 px-6 py-4">
          <ServerAccessControl />
          <ProviderFields />
          <KeyField />
          <Card className="border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-800 dark:bg-emerald-950/30">
            <div className="flex gap-2 text-xs text-emerald-800 dark:text-emerald-300">
              <Shield className="mt-0.5 size-4 shrink-0" />
              <div><p className="mb-1 font-medium">{t("privacyTitle")}</p><p>{t("privacyNotice")}</p></div>
            </div>
          </Card>
        </div>
        <div className="flex justify-end border-t bg-muted/30 px-6 py-4"><Dialog.Close asChild><Button type="button">{t("done")}</Button></Dialog.Close></div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}
