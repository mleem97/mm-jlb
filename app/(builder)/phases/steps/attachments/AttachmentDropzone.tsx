"use client";

import {
  Upload
} from "lucide-react";
import { m as motion } from "motion/react";

import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

import { ACCEPT_STRING } from "./constants";
import { useAttachmentManager } from "./useAttachmentManager";

type Props = Pick<ReturnType<typeof useAttachmentManager>, "t" | "tc" | "isDragOver" | "fileInputRef" | "handleDragOver" | "handleDragEnter" | "handleDragLeave" | "handleDrop" | "handleFileSelect" | "uploadProgress">;

export function AttachmentDropzone({ t, tc, isDragOver, fileInputRef, handleDragOver, handleDragEnter, handleDragLeave, handleDrop, handleFileSelect, uploadProgress }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden">
        <div className="p-5 border-b">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Upload className="h-5 w-5" />
            {t("uploadFiles")}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {t("uploadHint")}
          </p>
        </div>

        <div
          onDragOver={handleDragOver}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          className={`m-5 p-10 border-2 border-dashed rounded-xl cursor-pointer transition-colors text-center ${isDragOver
            ? "border-primary bg-primary/5"
            : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50"
            }`}
        >
          <Upload
            className={`h-10 w-10 mx-auto mb-3 ${isDragOver ? "text-primary" : "text-muted-foreground"}`}
          />
          <p className="font-medium">
            {t("dragOrClick")}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            {t("multipleFiles")}
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={ACCEPT_STRING}
          onChange={handleFileSelect}
          className="hidden"
          aria-label={t("selectFile")}
        />

        {/* Upload progress indicators */}
        {uploadProgress.size > 0 && (
          <div className="px-5 pb-5 space-y-2">
            {Array.from(uploadProgress.entries()).map(([id, progress]) => (
              <div key={id} className="space-y-1">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{tc("processing")}</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-1.5" />
              </div>
            ))}
          </div>
        )}
      </Card>
    </motion.section>
  );
}
