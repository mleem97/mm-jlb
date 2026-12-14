"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { useTranslations } from "@/i18n/client";
import { applicationDb } from "@/lib/db/applicationDb";
import type { Attachment } from "@/types/attachment";

export function useAttachmentPreview() {
  const t = useTranslations("step8");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const imageUrlRef = useRef<string | null>(null);
  const mountedRef = useRef(false);
  const releaseImage = useCallback(() => {
    if (imageUrlRef.current) URL.revokeObjectURL(imageUrlRef.current);
    imageUrlRef.current = null;
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      releaseImage();
    };
  }, [releaseImage]);

  // ─── Preview ──────────────────────────────────────────────
  const handlePreview = useCallback(async (attachment: Attachment) => {
    try {
      const record = await applicationDb.attachments.get(attachment.id);
      if (!mountedRef.current) return;
      if (!record?.blob) {
        toast.error(t("fileNotFound"));
        return;
      }

      if (attachment.fileType === "image") {
        releaseImage();
        // Ownership moves to imageUrlRef; replacement, close and unmount all release it.
        const url = URL.createObjectURL(record.blob);
        imageUrlRef.current = url;
        setPreviewUrl(url);
      } else {
        const url = URL.createObjectURL(record.blob);
        try {
          if (attachment.fileType === "pdf") window.open(url, "_blank", "noopener,noreferrer");
          else {
            const link = document.createElement("a");
            link.href = url;
            link.download = attachment.fileName;
            link.click();
          }
        } finally {
          // A separate PDF viewer needs the URL while loading, including after this page unmounts.
          if (attachment.fileType === "pdf") setTimeout(() => { URL.revokeObjectURL(url); }, 60_000);
          else URL.revokeObjectURL(url);
        }
      }
    } catch {
      toast.error(t("previewFailed"));
    }
  }, [releaseImage, t]);

  const closePreview = useCallback(() => {
    releaseImage();
    setPreviewUrl(null);
  }, [releaseImage]);

  return { previewUrl, handlePreview, closePreview };
}
