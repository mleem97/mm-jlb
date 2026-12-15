import { applicationDb } from "@/lib/db/applicationDb";
import type { CertificateFormData } from "@/lib/schemas/certificateProjectFormSchema";
import { useApplicationStore } from "@/store/applicationStore";
import { persistCertificateAttachment, type CertificateAttachmentDraft } from "./attachment-storage";
import { toCertificate } from "./model";

export async function saveCertificateEntry(data: CertificateFormData, id: string, draft: CertificateAttachmentDraft) {
  const store = useApplicationStore.getState();
  const existing = store.certificates.find((certificate) => certificate.id === id);
  if (id !== "new" && !existing) throw new Error("Das Zertifikat konnte nicht gefunden werden.");
  const previousId = existing?.attachmentId;
  const shared = previousId && store.certificates.some((certificate) => certificate.id !== id && certificate.attachmentId === previousId);
  const attachment = await persistCertificateAttachment(draft, shared ? undefined : previousId, store.attachments);
  if (previousId && previousId !== attachment?.id && !shared) store.removeAttachment(previousId);
  if (attachment) {
    if (store.attachments.some((entry) => entry.id === attachment.id)) store.updateAttachment(attachment.id, attachment);
    else store.addAttachment(attachment);
  }
  const entry = toCertificate(data, attachment?.id);
  if (existing) store.updateCertificate(id, entry);
  else store.addCertificate({ id: crypto.randomUUID(), ...entry });
}

export async function deleteCertificateEntry(id: string) {
  const store = useApplicationStore.getState();
  const certificate = store.certificates.find((entry) => entry.id === id);
  if (!certificate) return;
  const attachmentId = certificate.attachmentId;
  const shared = attachmentId && store.certificates.some((entry) => entry.id !== id && entry.attachmentId === attachmentId);
  if (attachmentId && !shared) {
    await applicationDb.attachments.delete(attachmentId);
    store.removeAttachment(attachmentId);
  }
  store.removeCertificate(id);
}
