import { Eye, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslations } from "@/i18n/client";
import type { Attachment, AttachmentCategory } from "@/types/attachment";
import { CATEGORY_OPTIONS } from "./constants";
import { fileTypeIcon, formatFileSize } from "./formatAttachment";

export interface AttachmentCardProps {
  attachment: Attachment;
  customTitle: string;
  onCategoryChange: (id: string, category: AttachmentCategory) => void;
  onPreview: (attachment: Attachment) => void;
  onDelete: (id: string) => void;
  onTitleChange: (id: string, title: string) => void;
}

export function AttachmentCardDetails({ attachment, customTitle, onCategoryChange, onTitleChange }:
  Pick<AttachmentCardProps, "attachment" | "customTitle" | "onCategoryChange" | "onTitleChange">) {
  const t = useTranslations("step8");
  return <>
    {fileTypeIcon(attachment.fileType)}
    <div className="flex-1 min-w-0">
      <Input
        value={customTitle}
        onChange={(event) => { onTitleChange(attachment.id, event.target.value); }}
        className="h-7 text-sm font-medium border-transparent hover:border-border focus:border-primary px-1"
        aria-label={t("attachmentTitle")}
      />
      <p className="text-xs text-muted-foreground px-1">
        {formatFileSize(attachment.fileSize)} · {attachment.fileType.toUpperCase()}
      </p>
    </div>
    <select
      value={attachment.category}
      onChange={(event) => {
        const option = CATEGORY_OPTIONS.find((item) => item.value === event.target.value);
        if (option) onCategoryChange(attachment.id, option.value);
      }}
      className="text-xs border rounded-md px-2 py-1 bg-background"
      aria-label={t("selectCategory")}
    >
      {CATEGORY_OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>{t(option.key)}</option>
      ))}
    </select>
  </>;
}

export function AttachmentCardActions({ attachment, onPreview, onDelete }:
  Pick<AttachmentCardProps, "attachment" | "onPreview" | "onDelete">) {
  const t = useTranslations("step8");
  return <div className="flex items-center gap-1 shrink-0">
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={() => { onPreview(attachment); }}
      aria-label={t("imagePreview")}
    >
      <Eye className="w-4 h-4" />
    </Button>
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={() => { onDelete(attachment.id); }}
      aria-label={t("deleteAttachment")}
      className="text-destructive hover:text-destructive"
    >
      <Trash2 className="w-4 h-4" />
    </Button>
  </div>;
}
