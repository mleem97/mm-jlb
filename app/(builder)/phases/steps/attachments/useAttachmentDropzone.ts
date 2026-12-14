"use client";

import { useCallback, useRef, useState, type ChangeEvent, type DragEvent } from "react";

export function useAttachmentDropzone(processFiles: (files: FileList | File[]) => Promise<void>) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleDragOver = useCallback((event: DragEvent) => {
    event.preventDefault();
    setIsDragOver(true);
  }, []);
  const handleDragLeave = useCallback((event: DragEvent) => {
    event.preventDefault();
    setIsDragOver(false);
  }, []);
  const handleDrop = useCallback((event: DragEvent) => {
    event.preventDefault();
    setIsDragOver(false);
    if (event.dataTransfer.files.length > 0) void processFiles(event.dataTransfer.files);
  }, [processFiles]);
  const handleFileSelect = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      void processFiles(event.target.files);
      event.target.value = "";
    }
  }, [processFiles]);

  return {
    isDragOver,
    fileInputRef,
    handleDragOver,
    handleDragEnter: handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileSelect,
  };
}
