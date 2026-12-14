"use client";

import {
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent
} from "@dnd-kit/core";
import {
  sortableKeyboardCoordinates
} from "@dnd-kit/sortable";
import { useRouter } from "next/navigation";
import { useCallback, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import { useTranslations } from "@/i18n/client";
import { applicationDb } from "@/lib/db/applicationDb";
import {
  MAX_TOTAL_SIZE
} from "@/lib/schemas/attachmentSchema";
import { useApplicationStore } from "@/store/applicationStore";
import type { AttachmentCategory } from "@/types/attachment";

import { CURRENT_STEP, TOTAL_STEPS } from "./constants";
import { withMapValue, withoutMapKey } from "./immutableMap";
import { uploadAttachmentFiles } from "./uploadAttachments";

import { useAttachmentPreview } from "./useAttachmentPreview";

export function useAttachmentManager() {
  const router = useRouter();
  const t = useTranslations("step8");
  const tc = useTranslations("common");

  const {
    attachments,
    addAttachment,
    updateAttachment,
    removeAttachment,
    reorderAttachments,
    lastSaved,
  } = useApplicationStore();

  const { previewUrl, handlePreview, closePreview } = useAttachmentPreview();

  // Local state
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<ReadonlyMap<string, number>>(() => new Map());
  const uploadInFlight = useRef(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [customTitles, setCustomTitles] = useState<ReadonlyMap<string, string>>(() => new Map());
  const [indexAsSeparatePage, setIndexAsSeparatePage] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // DnD sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // ─── Computed ───────────────────────────────────────────
  const totalSize = useMemo(
    () => attachments.reduce((sum, a) => sum + a.fileSize, 0),
    [attachments],
  );

  const totalSizePercent = useMemo(
    () => Math.min((totalSize / MAX_TOTAL_SIZE) * 100, 100),
    [totalSize],
  );

  const progressPercent = Math.round(
    (CURRENT_STEP / TOTAL_STEPS) * 100,
  );

  // Serial processing makes the total-size check include every accepted file.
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
      toast.error(t("uploadError", { name: "" }));
    } finally {
      uploadInFlight.current = false;
    }
  }, [addAttachment, t]);

  // ─── Drop handlers ──────────────────────────────────────
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      if (e.dataTransfer.files.length > 0) {
        void processFiles(e.dataTransfer.files);
      }
    },
    [processFiles],
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        void processFiles(e.target.files);
        e.target.value = "";
      }
    },
    [processFiles],
  );

  // ─── Category change ─────────────────────────────────────
  const handleCategoryChange = useCallback(
    async (id: string, category: AttachmentCategory) => {
      try {
        const changed = await applicationDb.attachments.update(id, { category });
        if (changed === 0) throw new Error("Missing attachment");
        updateAttachment(id, { category });
        toast.success(t("categoryUpdated"));
      } catch {
        toast.error(t("categoryUpdateFailed"));
      }
    },
    [updateAttachment, t],
  );

  // ─── Delete ───────────────────────────────────────────────
  const handleDelete = useCallback(
    async (id: string) => {
      try {
        await applicationDb.attachments.delete(id);
        removeAttachment(id);
        setDeleteId(null);
        setCustomTitles((previous) => withoutMapKey(previous, id));
        toast.success(t("attachmentRemoved"));
      } catch {
        toast.error(t("deleteFailed"));
      }
    },
    [removeAttachment, t],
  );

  // ─── DnD ──────────────────────────────────────────────────
  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (over && active.id !== over.id) {
        const oldIndex = attachments.findIndex((a) => a.id === active.id);
        const newIndex = attachments.findIndex((a) => a.id === over.id);
        if (oldIndex !== -1 && newIndex !== -1) {
          reorderAttachments(oldIndex, newIndex);
          toast.success(t("orderUpdated"));
        }
      }
    },
    [attachments, reorderAttachments, t],
  );

  // ─── Title change ────────────────────────────────────────
  const handleTitleChange = useCallback((id: string, title: string) => {
    setCustomTitles((previous) => withMapValue(previous, id, title));
  }, []);

  // ─── Navigation ──────────────────────────────────────────
  const handleNext = useCallback(() => {
    router.push("/phases/export");
  }, [router]);

  return {
    t,
    tc,
    attachments,
    lastSaved,
    isDragOver,
    uploadProgress,
    deleteId,
    setDeleteId,
    previewUrl,
    customTitles,
    indexAsSeparatePage,
    setIndexAsSeparatePage,
    fileInputRef,
    sensors,
    totalSize,
    totalSizePercent,
    progressPercent,
    handleDragOver,
    handleDragEnter,
    handleDragLeave,
    handleDrop,
    handleFileSelect,
    handleCategoryChange,
    handlePreview,
    closePreview,
    handleDelete,
    handleDragEnd,
    handleTitleChange,
    handleNext,
  };
}
