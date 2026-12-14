"use client";

import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import type { useTranslations } from "@/i18n/client";
import { applicationDb } from "@/lib/db/applicationDb";
import { useApplicationStore } from "@/store/applicationStore";
import type { ApplicationStore } from "@/store/types";
import { withMapValue, withoutMapKey } from "./immutableMap";
import { uploadAttachmentFiles } from "./uploadAttachments";
import { useAttachmentDropzone } from "./useAttachmentDropzone";

export function useAttachmentUploads(
  addAttachment: ApplicationStore["addAttachment"],
  t: ReturnType<typeof useTranslations>,
) {
  const [uploadProgress, setUploadProgress] = useState<ReadonlyMap<string, number>>(() => new Map());
  const uploadInFlight = useRef(false);
  const processFiles = useCallback(async (files: FileList | File[]) => {
    if (uploadInFlight.current) return;
    uploadInFlight.current = true;
    try {
      await uploadAttachmentFiles(Array.from(files), {
        storage: applicationDb.attachments,
        getAttachments: () => useApplicationStore.getState().attachments,
        addAttachment,
        progress: (id, value) => {
          setUploadProgress((previous) => value === null
            ? withoutMapKey(previous, id)
            : withMapValue(previous, id, value));
        },
        reportError: (file, message) => { toast.error(`${file.name}: ${message}`); },
        reportSuccess: (file) => { toast.success(`${file.name} hinzugefügt`); },
      });
    } catch {
      // The batch helper propagates unexpected failures to this UI boundary.
      toast.error(t("uploadError", { name: "" }));
    } finally {
      uploadInFlight.current = false;
    }
  }, [addAttachment, t]);
  const dropzone = useAttachmentDropzone(processFiles);

  return { uploadProgress, ...dropzone };
}
