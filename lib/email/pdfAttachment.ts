"use client";

import type { ApplicationState } from "@/types/application";
import type { EmailAttachment } from "./types";
import { MAX_EMAIL_ATTACHMENT_BYTES } from "./limits";

export class PdfAttachmentError extends Error {
  constructor(readonly translationKey: "attachmentTooLarge" | "pdfError") {
    super(translationKey);
  }
}

export async function createPdfAttachment(state: ApplicationState): Promise<EmailAttachment> {
  try {
    const { exportAsPdf } = await import("@/lib/export/pdfExport");
    const blob = await exportAsPdf(state);
    if (blob.size > MAX_EMAIL_ATTACHMENT_BYTES) throw new PdfAttachmentError("attachmentTooLarge");
    const bytes = new Uint8Array(await blob.arrayBuffer());
    const chunks: string[] = [];
    for (let offset = 0; offset < bytes.length; offset += 8192) {
      chunks.push(String.fromCharCode(...bytes.subarray(offset, offset + 8192)));
    }
    const safeName = [state.personalData.firstName, state.personalData.lastName]
      .filter(Boolean).join("_").replace(/[^a-zA-Z0-9äöüÄÖÜß_-]/g, "_").slice(0, 200);
    return { filename: "Bewerbung_" + safeName + ".pdf", content: btoa(chunks.join("")), contentType: "application/pdf" };
  } catch (error) {
    throw error instanceof PdfAttachmentError ? error : new PdfAttachmentError("pdfError");
  }
}
