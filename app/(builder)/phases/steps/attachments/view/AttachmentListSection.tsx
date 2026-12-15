import { closestCenter, DndContext } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { AnimatePresence, m as motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MAX_TOTAL_SIZE } from "@/lib/schemas/attachmentSchema";
import { formatFileSize } from "../formatAttachment";
import { SortableAttachmentCard } from "../SortableAttachmentCard";
import type { useAttachmentManager } from "../useAttachmentManager";

type Props = { model: ReturnType<typeof useAttachmentManager> };

export function AttachmentUsage({ model }: Props) {
  const { t, tc, attachments, totalSize, totalSizePercent } = model;
  return (
    <>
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
    </>
  );
}

export function SortableAttachments({ model }: Props) {
  const { sensors, handleDragEnd, attachments, customTitles, handleCategoryChange,
    handlePreview, setDeleteId, handleTitleChange } = model;
  return (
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
  );
}

export function AttachmentListSection({ model }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      <Card>
        <AttachmentUsage model={model} />
        <SortableAttachments model={model} />
      </Card>
    </motion.section>
  );
}
