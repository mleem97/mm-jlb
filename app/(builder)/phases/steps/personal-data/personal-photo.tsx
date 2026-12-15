"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import { useTranslations } from "@/i18n/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PhotoCropDialog } from "@/components/features/PhotoCropDialog";
import { usePersonalPhoto } from "./use-personal-photo";

export function PersonalPhoto() {
  const t = useTranslations("step1");
  const tc = useTranslations("common");
  const photo = usePersonalPhoto();
  return (
    <div>
      <Label htmlFor="photo">{t("photo")} ({tc("optional")})</Label>
      <Input id="photo" type="file" accept="image/*" capture="user" onChange={(event) => { void photo.upload(event.currentTarget.files?.[0]); }} />
      {photo.preview ? (
        <div className="mt-3 flex items-end gap-3">
          <Image src={photo.preview} alt="Vorschau Bewerbungsfoto" width={96} height={96} unoptimized
            className="size-24 rounded-lg object-cover border border-border" />
          <Button type="button" variant="destructive" size="sm" onClick={photo.remove} className="gap-1.5">
            <Trash2 className="size-3.5" />{t("photoRemove")}
          </Button>
        </div>
      ) : null}
      <p className="text-xs text-muted-foreground mt-1">Optional für Deckblatt oder Profil. Max 500 KB, wird automatisch komprimiert.</p>
      <PhotoCropDialog imageSrc={photo.rawPhoto} open={photo.cropOpen} onClose={() => { photo.setCropOpen(false); }}
        onComplete={(image) => { void photo.crop(image); }} />
    </div>
  );
}
