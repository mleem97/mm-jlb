"use client";

import {
  closestCenter,
  DndContext
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";
import {
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  SkipForward
} from "lucide-react";
import { AnimatePresence, m as motion } from "motion/react";
import Link from "next/link";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  MAX_TOTAL_SIZE
} from "@/lib/schemas/attachmentSchema";

import { AttachmentPreview } from "./attachments/AttachmentPreview";
import { CURRENT_STEP, TOTAL_STEPS } from "./attachments/constants";
import { formatFileSize } from "./attachments/formatAttachment";
import { SortableAttachmentCard } from "./attachments/SortableAttachmentCard";
import { useAttachmentManager } from "./attachments/useAttachmentManager";

import { AttachmentDropzone } from "./attachments/AttachmentDropzone";
import { AttachmentIndex } from "./attachments/AttachmentIndex";

export default function Step8Attachments() {
  const {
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
  } = useAttachmentManager();

  // ─── Render ──────────────────────────────────────────────
  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* ─── Progress Bar ─────────────────────────────── */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">
            {tc("stepOf", { current: CURRENT_STEP, total: TOTAL_STEPS })}: {t("title")}
          </span>
          <span className="text-sm text-muted-foreground">{progressPercent}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_300px] gap-8">
        {/* ─── Main Content ──────────────────────────── */}
        <div className="space-y-6">
          <AttachmentDropzone t={t} tc={tc} isDragOver={isDragOver} fileInputRef={fileInputRef} handleDragOver={handleDragOver} handleDragEnter={handleDragEnter} handleDragLeave={handleDragLeave} handleDrop={handleDrop} handleFileSelect={handleFileSelect} uploadProgress={uploadProgress} />
          {/* ─── Attachment List ───────────────────────── */}
          {attachments.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Card>
                <div className="p-5 border-b flex items-center justify-between">
                  <h2 className="text-lg font-semibold">
                    {t("uploadedAttachments", { count: attachments.length })}
                  </h2>
                  <div className="text-sm text-muted-foreground">
                    {tc("total")}: {formatFileSize(totalSize)} / {formatFileSize(MAX_TOTAL_SIZE)}
                  </div>
                </div>

                {/* Total size progress bar */}
                <div className="px-5 pt-4">
                  <Progress
                    value={totalSizePercent}
                    className={`h-2 ${totalSizePercent > 80 ? "*:data-[slot=indicator]:bg-amber-500" : ""}`}
                  />
                  {totalSizePercent > 80 && (
                    <p className="text-xs text-amber-600 mt-1">
                      {t("sizeWarning")}
                    </p>
                  )}
                </div>

                <div className="p-5 space-y-3">
                  <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                  >
                    <SortableContext
                      items={attachments.map((a) => a.id)}
                      strategy={verticalListSortingStrategy}
                    >
                      <AnimatePresence mode="popLayout">
                        {attachments.map((attachment) => (
                          <SortableAttachmentCard
                            key={attachment.id}
                            attachment={attachment}
                            customTitle={
                              customTitles.get(attachment.id) ??
                              attachment.fileName.replace(/\.[^.]+$/, "")
                            }
                            onCategoryChange={(id, category) => { void handleCategoryChange(id, category); }}
                            onPreview={(attachment) => { void handlePreview(attachment); }}
                            onDelete={(id) => { setDeleteId(id); }}
                            onTitleChange={handleTitleChange}
                          />
                        ))}
                      </AnimatePresence>
                    </SortableContext>
                  </DndContext>
                </div>
              </Card>
            </motion.section>
          )}

          {attachments.length > 0 && <AttachmentIndex t={t} attachments={attachments} indexAsSeparatePage={indexAsSeparatePage} setIndexAsSeparatePage={setIndexAsSeparatePage} customTitles={customTitles} />}
        </div>

        {/* ─── Sidebar (Tips) ───────────────────────────── */}
        <aside className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Card className="p-5 space-y-4 border-primary/20">
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-amber-500" />
                {tc("tips")}
              </h3>
              <ul className="space-y-3">
                {["tip1", "tip2", "tip3"].map((tip) => (
                  <li
                    key={tip}
                    className="flex gap-2 text-xs text-muted-foreground leading-relaxed"
                  >
                    <span className="shrink-0 text-amber-500 mt-0.5">•</span>
                    {t(tip)}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>

          {/* Save status */}
          {lastSaved && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-muted-foreground text-center"
            >
              {tc("lastSaved")}:{" "}
              {lastSaved.toLocaleTimeString("de-DE", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </motion.div>
          )}
        </aside>
      </div>

      {/* ─── Navigation ──────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-8 mt-8 border-t"
      >
        <Button asChild variant="outline">
          <Link href="/phases/layout-design">
            <ChevronLeft className="h-4 w-4 mr-1" />
            {tc("back")}
          </Link>
        </Button>

        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" className="text-muted-foreground">
            <Link href="/phases/export">
              <SkipForward className="h-4 w-4 mr-1" />
              {tc("skip")}
            </Link>
          </Button>
          <Button onClick={handleNext}>
            {tc("next")}
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </motion.div>

      {/* ─── Delete Confirmation Dialog ─────────────── */}
      <AlertDialog open={!!deleteId} onOpenChange={() => { setDeleteId(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("deleteTitle")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("deleteDescription")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{tc("cancel")}</AlertDialogCancel>
            <AlertDialogAction
              onClick={(event) => {
                event.preventDefault();
                if (deleteId) void handleDelete(deleteId);
              }}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              {tc("delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AttachmentPreview url={previewUrl} onClose={closePreview} />
    </div>
  );
}
