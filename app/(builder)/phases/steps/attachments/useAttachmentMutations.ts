"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";
import type { useTranslations } from "@/i18n/client";
import { applicationDb } from "@/lib/db/applicationDb";
import type { ApplicationStore } from "@/store/types";
import type { AttachmentCategory } from "@/types/attachment";
import { withMapValue, withoutMapKey } from "./immutableMap";

export function useAttachmentMutations(
  { updateAttachment, removeAttachment }: Pick<ApplicationStore, "updateAttachment" | "removeAttachment">,
  t: ReturnType<typeof useTranslations>,
) {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [customTitles, setCustomTitles] = useState<ReadonlyMap<string, string>>(() => new Map());
  const handleCategoryChange = useCallback(async (id: string, category: AttachmentCategory) => {
    try {
      const changed = await applicationDb.attachments.update(id, { category });
      if (changed === 0) throw new Error("Missing attachment");
      updateAttachment(id, { category });
      toast.success(t("categoryUpdated"));
    } catch {
      toast.error(t("categoryUpdateFailed"));
    }
  }, [updateAttachment, t]);
  const handleDelete = useCallback(async (id: string) => {
    try {
      await applicationDb.attachments.delete(id);
      removeAttachment(id);
      setDeleteId(null);
      setCustomTitles((previous) => withoutMapKey(previous, id));
      toast.success(t("attachmentRemoved"));
    } catch {
      toast.error(t("deleteFailed"));
    }
  }, [removeAttachment, t]);
  const handleTitleChange = useCallback((id: string, title: string) => {
    setCustomTitles((previous) => withMapValue(previous, id, title));
  }, []);

  return { deleteId, setDeleteId, customTitles, handleCategoryChange, handleDelete, handleTitleChange };
}
