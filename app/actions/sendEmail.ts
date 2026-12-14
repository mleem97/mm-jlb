"use server";

import nodemailer from "nodemailer";
import { isIP } from "node:net";
import { z } from "zod";
import {
  MAX_EMAIL_ATTACHMENT_BYTES,
  MAX_EMAIL_ATTACHMENT_BASE64_LENGTH,
  MAX_EMAIL_ATTACHMENTS,
} from "@/lib/email/limits";

export interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
  secure: boolean;
}

export interface EmailData {
  to: string;
  subject: string;
  body: string;
}

export interface EmailAttachment {
  filename: string;
  content: string; // base64 encoded
  contentType: string;
}

export interface SendEmailResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

const smtpSchema = z.object({
  host: z.string().trim().min(1).max(253).transform((host) => host.replace(/^\[([^\]]+)\]$/, "$1")).refine((host) => (
    isIP(host) !== 0 || host.replace(/\.$/, "").split(".").every((label) => /^[a-z0-9_-]{1,63}$/i.test(label))
  )),
  port: z.number().int().min(1).max(65535),
  user: z.string().trim().min(1).max(320).regex(/^[^\r\n\0]+$/),
  pass: z.string().min(1).max(4096),
  secure: z.boolean(),
});

const emailSchema = z.object({
  to: z.string().trim().max(320).pipe(z.email()),
  subject: z.string().trim().min(1).max(200).regex(/^[^\r\n\0]+$/),
  body: z.string().max(50_000),
});

const attachmentSchema = z.object({
  filename: z.string().trim().min(1).max(255).regex(/^[^/\\\r\n\0]+$/),
  content: z.string().min(4).max(MAX_EMAIL_ATTACHMENT_BASE64_LENGTH),
  contentType: z.string().trim().min(3).max(100).regex(/^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+$/i),
});

function createSmtpTransport(smtp: SmtpConfig) {
  return nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: { user: smtp.user, pass: smtp.pass },
    connectionTimeout: 15_000,
    greetingTimeout: 10_000,
    socketTimeout: 60_000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
}

function safeSmtpError(error: unknown): string {
  const code = error && typeof error === "object" && "code" in error ? error.code : undefined;
  if (code === "EAUTH") return "SMTP-Anmeldung fehlgeschlagen. Bitte prüfe Benutzername und Passwort.";
  if (code === "ETLS") return "Die sichere SMTP-Verbindung konnte nicht hergestellt werden. Bitte prüfe Port und TLS-Einstellung.";
  if (["ETIMEDOUT", "ECONNECTION", "ESOCKET", "EDNS", "ENOTFOUND", "ECONNREFUSED"].includes(String(code))) {
    return "Der SMTP-Server ist nicht erreichbar oder antwortet nicht rechtzeitig. Bitte prüfe Adresse und Port.";
  }
  if (code === "EENVELOPE") return "Absender oder Empfänger wurden vom SMTP-Server abgelehnt.";
  return "Die SMTP-Anfrage ist fehlgeschlagen. Bitte prüfe die Einstellungen und versuche es erneut.";
}

function decodeAttachments(attachments: EmailAttachment[]) {
  let totalBytes = 0;
  return attachments.map((attachment) => {
    const encoded = attachment.content;
    if (encoded.length % 4 !== 0) throw new Error("Ein Anhang enthält ungültige Base64-Daten.");
    const padding = encoded.endsWith("==") ? 2 : encoded.endsWith("=") ? 1 : 0;
    totalBytes += encoded.length / 4 * 3 - padding;
    if (totalBytes > MAX_EMAIL_ATTACHMENT_BYTES) {
      throw new Error("Anhänge dürfen zusammen höchstens 10 MiB groß sein.");
    }
    const content = Buffer.from(encoded, "base64");
    // Buffer.from is permissive: require canonical Base64 before passing bytes to SMTP.
    if (content.toString("base64") !== encoded) throw new Error("Ein Anhang enthält ungültige Base64-Daten.");
    return { filename: attachment.filename, content, contentType: attachment.contentType };
  });
}

export async function testSmtpConnection(smtp: SmtpConfig): Promise<SendEmailResult> {
  const parsed = smtpSchema.safeParse(smtp);
  if (!parsed.success) return { success: false, error: "Ungültige SMTP-Einstellungen. Bitte prüfe Server, Port und Zugangsdaten." };

  let transporter: ReturnType<typeof createSmtpTransport> | undefined;
  try {
    transporter = createSmtpTransport(parsed.data);
    await transporter.verify();
    return { success: true };
  } catch (error) {
    return { success: false, error: safeSmtpError(error) };
  } finally {
    transporter?.close();
  }
}

export async function sendApplicationEmail(
  smtp: SmtpConfig,
  email: EmailData,
  attachments: EmailAttachment[],
): Promise<SendEmailResult> {
  const parsedSmtp = smtpSchema.safeParse(smtp);
  const parsedEmail = emailSchema.safeParse(email);
  const parsedAttachments = z.array(attachmentSchema).max(MAX_EMAIL_ATTACHMENTS).safeParse(attachments);
  if (!parsedSmtp.success) return { success: false, error: "Ungültige SMTP-Einstellungen. Bitte prüfe Server, Port und Zugangsdaten." };
  if (!parsedEmail.success) return { success: false, error: "Bitte prüfe Empfänger, Betreff (maximal 200 Zeichen) und Nachricht (maximal 50.000 Zeichen)." };
  if (!parsedAttachments.success) return { success: false, error: "Ungültige Anhänge. Erlaubt sind bis zu 10 Dateien mit insgesamt höchstens 10 MiB." };

  let decodedAttachments: ReturnType<typeof decodeAttachments>;
  try {
    decodedAttachments = decodeAttachments(parsedAttachments.data);
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : "Ungültige Anhänge." };
  }

  let transporter: ReturnType<typeof createSmtpTransport> | undefined;
  try {
    transporter = createSmtpTransport(parsedSmtp.data);
    // sendMail establishes and authenticates its own connection; a prior verify would do it twice.
    const info = await transporter.sendMail({
      from: { name: parsedSmtp.data.user, address: parsedSmtp.data.user },
      to: parsedEmail.data.to,
      subject: parsedEmail.data.subject,
      text: parsedEmail.data.body,
      attachments: decodedAttachments,
    });

    return {
      success: true,
      messageId: info.messageId,
    };
  } catch (error) {
    return { success: false, error: safeSmtpError(error) };
  } finally {
    transporter?.close();
  }
}
