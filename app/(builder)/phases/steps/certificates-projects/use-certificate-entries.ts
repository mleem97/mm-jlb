"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import type { CertificateFormData } from "@/lib/schemas/certificateProjectFormSchema";
import { attachmentFailure, type CertificateAttachmentDraft } from "./attachment-storage";
import { saveCertificateEntry, deleteCertificateEntry } from "./certificate-actions";

export function useCertificateEntries() {
  const t = useTranslations("common");
  const certificates = useApplicationStore((state) => state.certificates);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  async function save(data: CertificateFormData, id: string, draft: CertificateAttachmentDraft) {
    try {
      await saveCertificateEntry(data, id, draft);
      setEditingId(null);
      toast.success(t("success"));
    } catch (error) {
      toast.error(attachmentFailure(error, "Das Zertifikat konnte nicht gespeichert werden."));
    }
  }
  async function remove() {
    if (deleteId === null || deleting) return;
    setDeleting(true);
    try {
      await deleteCertificateEntry(deleteId);
      setDeleteId(null);
      toast.success(t("success"));
    } catch (error) {
      toast.error(attachmentFailure(error, "Das Zertifikat konnte nicht gelöscht werden."));
    } finally { setDeleting(false); }
  }
  return { entries: certificates, editingId, setEditingId, deleteId, setDeleteId, deleting, save, remove,
    editing: certificates.find((certificate) => certificate.id === editingId) };
}
