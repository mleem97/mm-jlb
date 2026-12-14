"use server";

import { auth, ServerAccessError } from "@/lib/security/serverAccess";
import { deliverApplicationEmail, verifySmtpConnection } from "@/lib/email/smtp";
import type { SmtpConfig, EmailData, EmailAttachment, SendEmailResult } from "@/lib/email/types";

export type { SmtpConfig, EmailData, EmailAttachment, SendEmailResult } from "@/lib/email/types";

function accessFailure(error: unknown): SendEmailResult {
  return {
    success: false,
    error: error instanceof ServerAccessError
      ? error.message : "Die Serverberechtigung konnte nicht geprüft werden. Bitte versuche es erneut.",
  };
}

export async function testSmtpConnection(smtp: SmtpConfig): Promise<SendEmailResult> {
  try {
    await auth();
  } catch (error) {
    return accessFailure(error);
  }
  return verifySmtpConnection(smtp);
}

export async function sendApplicationEmail(
  smtp: SmtpConfig,
  email: EmailData,
  attachments: EmailAttachment[],
): Promise<SendEmailResult> {
  try {
    await auth();
  } catch (error) {
    return accessFailure(error);
  }
  return deliverApplicationEmail(smtp, email, attachments);
}
