import type ReactPDF from "@react-pdf/renderer";
import type { ApplicationState, PersonalData } from "@/types/application";
import type { LayoutConfig } from "@/types/layoutConfig";
import type { CoverLetter, CoverLetterMeta } from "@/types/coverLetter";
import type { JobPosting } from "@/types/jobPosting";

export interface CVProps {
  state: ApplicationState;
  layout: LayoutConfig;
}

export interface CoverLetterProps {
  personalData: PersonalData;
  coverLetter: CoverLetter;
  coverLetterMeta: CoverLetterMeta | null;
  jobPosting: JobPosting | null;
  layout: LayoutConfig;
}

export interface CoverPageProps {
  personalData: PersonalData;
  jobPosting: JobPosting | null;
  layout: LayoutConfig;
}

export type PdfStyles = Parameters<typeof ReactPDF.StyleSheet.create>[0];
