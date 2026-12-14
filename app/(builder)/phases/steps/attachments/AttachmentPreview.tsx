"use client";

import { useTranslations } from "@/i18n/client";
import { X } from "lucide-react";
import Image from "next/image";
import { Dialog } from "radix-ui";

export function AttachmentPreview({ url, onClose }: { url: string | null; onClose: () => void; }) {
  const t = useTranslations("step8");
  const tc = useTranslations("common");
  return (
    <Dialog.Root open={url !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-slate-950/80" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 p-4" aria-describedby={undefined}>
          <Dialog.Title className="sr-only">{t("imagePreview")}</Dialog.Title>
          <Dialog.Close asChild>
            <button type="button" className="absolute right-4 top-4 rounded bg-slate-900 p-2 text-white focus-visible:outline-2 focus-visible:outline-white" aria-label={tc("close")}>
              <X className="size-6" />
            </button>
          </Dialog.Close>
          {url && <Image src={url} alt={t("imagePreview")} width={1600} height={1600} unoptimized className="h-auto w-auto max-h-[85vh] max-w-[90vw] rounded-lg object-contain" />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
