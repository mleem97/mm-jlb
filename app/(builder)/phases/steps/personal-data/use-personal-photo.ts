"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import { compressImage } from "@/lib/utils/imageCompression";

export function readPhotoDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Das Foto konnte nicht gelesen werden."));
    };
    reader.onerror = () => { reject(reader.error ?? new Error("Das Foto konnte nicht gelesen werden.")); };
    reader.onabort = () => { reject(new Error("Das Einlesen des Fotos wurde abgebrochen.")); };
    reader.readAsDataURL(file);
  });
}

export function usePersonalPhoto() {
  const tc = useTranslations("common");
  const t = useTranslations("step1");
  const { personalData, setPersonalData } = useApplicationStore();
  const [rawPhoto, setRawPhoto] = useState("");
  const [cropOpen, setCropOpen] = useState(false);
  async function upload(file?: File | null) {
    if (!file) return;
    try { setRawPhoto(await readPhotoDataUrl(file)); setCropOpen(true); }
    catch { toast.error(tc("error")); }
  }
  async function crop(image: string) {
    setCropOpen(false);
    try {
      const response = await fetch(image);
      if (!response.ok) throw new Error("Das zugeschnittene Foto konnte nicht geladen werden.");
      const file = new File([await response.blob()], "cropped-photo.jpg", { type: "image/jpeg" });
      setPersonalData({ photo: await compressImage(file) });
      toast.success(tc("success"));
    } catch { toast.error(tc("error")); }
  }
  function remove() { setPersonalData({ photo: undefined }); toast.info(t("photoRemove")); }
  return { preview: personalData.photo, rawPhoto, cropOpen, setCropOpen, upload, crop, remove };
}
