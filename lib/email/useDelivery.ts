"use client";

import { useState } from "react";
import { toast } from "sonner";
import { sendApplicationEmail, testSmtpConnection } from "@/app/actions/sendEmail";
import { useApplicationStore } from "@/store/applicationStore";
import { useTranslations } from "@/i18n/client";
import { refreshServerAccess } from "@/lib/security/clientAccess";
import { createPdfAttachment, PdfAttachmentError } from "./pdfAttachment";
import type { SmtpConfig, EmailData } from "./types";

export function useSmtpVerification(smtp: SmtpConfig) {
  const t = useTranslations("email");
  const [testing, setTesting] = useState(false);
  const [verified, setVerified] = useState<SmtpConfig | null>(null);
  const test = async () => {
    setTesting(true);
    setVerified(null);
    try {
      const result = await testSmtpConnection(smtp);
      if (result.success) { setVerified(smtp); toast.success(t("connectionOk")); }
      else { toast.error(t("connectionFailed") + ": " + result.error); void refreshServerAccess(); }
    } catch { toast.error(t("testFailed")); }
    finally { setTesting(false); }
  };
  return { testing, connectionVerified: verified === smtp, test };
}

function draftError(smtp: SmtpConfig, email: EmailData): string | null {
  if (!smtp.host || !smtp.user || !smtp.pass) return "configureFirst";
  if (!email.to) return "enterRecipient";
  if (!email.subject) return "enterSubject";
  return null;
}

export function useEmailDelivery(smtp: SmtpConfig, email: EmailData, showSettings: () => void) {
  const t = useTranslations("email");
  const [sending, setSending] = useState(false);
  const send = async () => {
    const validation = draftError(smtp, email);
    if (validation) { toast.error(t(validation)); if (validation === "configureFirst") showSettings(); return; }
    setSending(true);
    try {
      const state = useApplicationStore.getState();
      const attachment = await createPdfAttachment(state);
      const result = await sendApplicationEmail(smtp, email, [attachment]);
      if (!result.success) { toast.error(t("sendFailed") + ": " + result.error); void refreshServerAccess(); return; }
      state.addTrackerEntry({
        id: crypto.randomUUID(), companyName: state.jobPosting?.companyName || "Unbekannt",
        jobTitle: state.jobPosting?.jobTitle || "Unbekannt", appliedAt: new Date().toISOString(), status: "gesendet", exportFormat: "pdf",
      });
      toast.success(t("sent"), { description: "Message-ID: " + result.messageId });
    } catch (error) {
      toast.error(t(error instanceof PdfAttachmentError ? error.translationKey : "sendError"));
    } finally { setSending(false); }
  };
  return { sending, send };
}
