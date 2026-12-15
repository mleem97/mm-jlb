"use client";

import { submitForm } from "@/lib/forms/submit";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { m } from "motion/react";
import { useTranslations } from "@/i18n/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { certificateFormSchema, type CertificateFormData } from "@/lib/schemas/certificateProjectFormSchema";
import type { Certificate } from "@/types/certificate";
import type { CertificateAttachmentDraft } from "./attachment-storage";
import { certificateDefaults } from "./model";
import { useCertificateAttachment } from "./use-certificate-attachment";
import { CertificateAttachmentField } from "./certificate-attachment-field";
import { CertificateIdentityFields, CertificateDateFields, CertificateCredentialFields } from "./certificate-fields";

export interface CertificateFormProps {
  certificate?: Certificate;
  editingId: string;
  onSave: (data: CertificateFormData, id: string, attachment: CertificateAttachmentDraft) => Promise<void>;
  onCancel: () => void;
}

export function CertificateForm({ certificate, editingId, onSave, onCancel }: CertificateFormProps) {
  const t = useTranslations("step5");
  const tc = useTranslations("common");
  const attachment = useCertificateAttachment(certificate?.attachmentId);
  const form = useForm<CertificateFormData>({
    resolver: zodResolver(certificateFormSchema), defaultValues: certificateDefaults(certificate), mode: "onChange",
  });
  return (
    <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.2 }}>
      <Card className="p-8">
        <h3 className="text-lg font-semibold mb-6">{editingId !== "new" ? tc("edit") : t("addCert")}</h3>
        <form onSubmit={submitForm(form.handleSubmit((data) => onSave(data, editingId, attachment.draft)))} className="space-y-6">
          <fieldset disabled={form.formState.isSubmitting} className="space-y-6">
            <CertificateIdentityFields form={form} />
            <CertificateDateFields form={form} />
            <CertificateCredentialFields form={form} />
            <CertificateAttachmentField attachment={attachment} disabled={form.formState.isSubmitting} />
            <div className="flex flex-col md:flex-row md:items-center md:justify-end gap-3 pt-4 border-t">
              <Button type="button" variant="outline" onClick={onCancel}>{tc("cancel")}</Button>
              <Button type="submit" className="gap-2"><CheckCircle2 className="w-4 h-4" />{tc("save")}</Button>
            </div>
          </fieldset>
        </form>
      </Card>
    </m.div>
  );
}
