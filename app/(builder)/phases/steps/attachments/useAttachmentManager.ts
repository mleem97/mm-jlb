"use client";

import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { useTranslations } from "@/i18n/client";
import { MAX_TOTAL_SIZE } from "@/lib/schemas/attachmentSchema";
import { useApplicationStore } from "@/store/applicationStore";
import { CURRENT_STEP, TOTAL_STEPS } from "./constants";
import { useAttachmentMutations } from "./useAttachmentMutations";
import { useAttachmentPreview } from "./useAttachmentPreview";
import { useAttachmentSorting } from "./useAttachmentSorting";
import { useAttachmentUploads } from "./useAttachmentUploads";

export function useAttachmentManager() {
  const router = useRouter();
  const t = useTranslations("step8");
  const tc = useTranslations("common");
  const store = useApplicationStore();
  const { attachments, lastSaved } = store;
  const preview = useAttachmentPreview();
  const mutations = useAttachmentMutations(store, t);
  const uploads = useAttachmentUploads(store.addAttachment, t);
  const sorting = useAttachmentSorting(attachments, store.reorderAttachments, t);
  const [indexAsSeparatePage, setIndexAsSeparatePage] = useState(true);
  const totalSize = useMemo(
    () => attachments.reduce((sum, attachment) => sum + attachment.fileSize, 0),
    [attachments],
  );
  const handleNext = useCallback(() => { router.push("/phases/export"); }, [router]);

  return {
    t,
    tc,
    attachments,
    lastSaved,
    indexAsSeparatePage,
    setIndexAsSeparatePage,
    totalSize,
    totalSizePercent: Math.min((totalSize / MAX_TOTAL_SIZE) * 100, 100),
    progressPercent: Math.round((CURRENT_STEP / TOTAL_STEPS) * 100),
    handleNext,
    ...preview,
    ...mutations,
    ...uploads,
    ...sorting,
  };
}
