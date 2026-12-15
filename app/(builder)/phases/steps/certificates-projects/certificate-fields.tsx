"use client";

import { useWatch, type UseFormReturn } from "react-hook-form";
import { useTranslations } from "@/i18n/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { CertificateFormData } from "@/lib/schemas/certificateProjectFormSchema";
import { YearMonthField } from "../form-controls/year-month-field";
import { CertificateNameField } from "./certificate-name-field";

interface CertificateFieldsProps { form: UseFormReturn<CertificateFormData> }

export function CertificateIdentityFields({ form }: CertificateFieldsProps) {
  const t = useTranslations("step5");
  const error = form.formState.errors.issuingOrganization;
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <CertificateNameField form={form} />
      <div>
        <Label htmlFor="cert-org">{t("issuer")} *</Label>
        <Input id="cert-org" {...form.register("issuingOrganization")} placeholder="Amazon Web Services"
          aria-invalid={Boolean(error)} aria-describedby={error ? "cert-org-error" : undefined}
          className={error ? "border-destructive" : ""} />
        {error && <p id="cert-org-error" className="text-xs text-destructive mt-1">{error.message}</p>}
      </div>
    </div>
  );
}

export function CertificateDateFields({ form }: CertificateFieldsProps) {
  const [issueDate, expiryDate] = useWatch({ control: form.control, name: ["issueDate", "expiryDate"] });
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div>
        <YearMonthField name="issueDate" label="Ausstellungsdatum" required value={issueDate}
          onChange={(value) => { form.setValue("issueDate", value, { shouldValidate: true, shouldDirty: true }); }}
          error={form.formState.errors.issueDate?.message} />
        <input type="hidden" {...form.register("issueDate")} />
      </div>
      <div>
        <YearMonthField name="expiryDate" label="Ablaufdatum (optional)" value={expiryDate}
          onChange={(value) => { form.setValue("expiryDate", value, { shouldValidate: true, shouldDirty: true }); }}
          error={form.formState.errors.expiryDate?.message} />
        <input type="hidden" {...form.register("expiryDate")} />
      </div>
    </div>
  );
}

export function CertificateCredentialFields({ form }: CertificateFieldsProps) {
  const error = form.formState.errors.credentialUrl;
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div>
        <Label htmlFor="cert-credentialId">Credential ID (optional)</Label>
        <Input id="cert-credentialId" {...form.register("credentialId")} placeholder="ABC-123-XYZ" />
      </div>
      <div>
        <Label htmlFor="cert-credentialUrl">Credential URL (optional)</Label>
        <Input id="cert-credentialUrl" {...form.register("credentialUrl")} placeholder="https://verify.example.com/..."
          aria-invalid={Boolean(error)} aria-describedby={error ? "cert-url-error" : undefined}
          className={error ? "border-destructive" : ""} />
        {error && <p id="cert-url-error" className="text-xs text-destructive mt-1">{error.message}</p>}
      </div>
    </div>
  );
}
