import ReactPDF from "@react-pdf/renderer";

import type { ApplicationState } from "@/types/application";

import { triggerDownload } from "@/lib/export/jsonExport";

import { addPdfMetadata } from "@/lib/export/pdfPostProcess";

import { ApplicationPdfDocument } from "@/lib/export/pdf/ApplicationPdfDocument";

const { pdf } = ReactPDF;

export async function exportAsPdf(
  state: ApplicationState,
): Promise<Blob> {
  const doc = <ApplicationPdfDocument state={state} />;
  const blob = await pdf(doc).toBlob();

  const fullName = [
    state.personalData.firstName,
    state.personalData.lastName,
  ]
    .filter(Boolean)
    .join(" ");
  const jobTitle = state.jobPosting?.jobTitle ?? "";
  const companyName = state.jobPosting?.companyName ?? "";
  const skillKeywords = state.skills.map((s) => s.name);

  const metadata = {
    title: jobTitle
      ? `Bewerbung - ${jobTitle} - ${fullName}`
      : `Lebenslauf - ${fullName}`,
    author: fullName,
    subject: companyName
      ? `Bewerbung für ${jobTitle} bei ${companyName}`
      : `Lebenslauf von ${fullName}`,
    keywords: [jobTitle, companyName, ...skillKeywords].filter(Boolean),
    creator: "Job Letter Builder (mm-jlb)",
  };

  return addPdfMetadata(blob, metadata);
}

export async function downloadPdf(
  state: ApplicationState,
): Promise<void> {
  const blob = await exportAsPdf(state);
  const lastName = (state.personalData.lastName || "Bewerbung").replace(
    /[^a-zA-Z0-9äöüÄÖÜß_-]/g,
    "_",
  );
  const company = (
    state.jobPosting?.companyName || "Firma"
  ).replace(/[^a-zA-Z0-9äöüÄÖÜß_-]/g, "_");
  const fileName = `Bewerbung_${lastName}_${company}.pdf`;
  triggerDownload(blob, fileName);
}
