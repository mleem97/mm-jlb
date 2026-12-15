"use client";

import { Dialog } from "radix-ui";
import Cropper from "react-easy-crop";
import { Crop, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/i18n/client";
import { CropControls } from "@/components/features/photo/CropControls";
import { usePhotoCrop } from "@/components/features/photo/usePhotoCrop";

interface PhotoCropDialogProps {
  imageSrc: string;
  open: boolean;
  onClose: () => void;
  onComplete: (croppedImage: string) => void;
}

function CropEditor({ imageSrc, onClose, onComplete }: Omit<PhotoCropDialogProps, "open">) {
  const t = useTranslations("photoCrop");
  const editor = usePhotoCrop(imageSrc, onComplete);
  return (
    <>
      <div className="flex items-center justify-between border-b px-6 py-4">
        <Dialog.Title className="flex items-center gap-2 text-lg font-semibold">
          <Crop aria-hidden="true" className="size-5 text-primary" />{t("title")}
        </Dialog.Title>
        <Dialog.Close asChild>
          <Button variant="ghost" size="icon" aria-label={t("cancel")} className="size-8">
            <X aria-hidden="true" className="size-4" />
          </Button>
        </Dialog.Close>
      </div>
      <Dialog.Description className="sr-only">{t("zoom")} · {t("rotation")} · {t("shape")}</Dialog.Description>
      <div className="relative h-100 bg-black">
        <Cropper image={imageSrc} crop={editor.crop} zoom={editor.zoom} rotation={editor.rotation}
          aspect={3 / 4} cropShape={editor.cropShape} showGrid
          onCropChange={editor.setCrop} onZoomChange={editor.setZoom}
          onRotationChange={editor.setRotation} onCropComplete={editor.onCropComplete} />
      </div>
      <CropControls {...editor} />
      {editor.failed && <p role="alert" className="px-6 text-sm text-destructive">{t("failed")}</p>}
      <div className="flex items-center justify-between border-t bg-muted/30 px-6 py-4">
        <Button type="button" variant="ghost" size="sm" onClick={editor.reset}>{t("reset")}</Button>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={onClose}>{t("cancel")}</Button>
          <Button type="button" onClick={() => { void editor.save(); }}
            disabled={editor.isProcessing || !editor.croppedAreaPixels} className="gap-2">
            <Crop aria-hidden="true" className="size-4" />{editor.isProcessing ? t("processing") : t("crop")}
          </Button>
        </div>
      </div>
    </>
  );
}

export function PhotoCropDialog({ open, onClose, ...props }: PhotoCropDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => { if (!next) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[95dvh] w-[calc(100%_-_2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-xl border border-border bg-background shadow-2xl">
          <CropEditor key={props.imageSrc} {...props} onClose={onClose} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
