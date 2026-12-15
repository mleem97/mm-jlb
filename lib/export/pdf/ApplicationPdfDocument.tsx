import ReactPDF from "@react-pdf/renderer";

import type { ApplicationState } from "@/types/application";

import type { CVProps } from "./types";

import { CoverPageSection } from "./CoverPageSection";

import { CoverLetterSection } from "./CoverLetterSection";

import { ClassicCV } from "./templates/ClassicCV";

import { ModernCV } from "./templates/ModernCV";

import { CreativeCV } from "./templates/CreativeCV";

import { TechCV } from "./templates/TechCV";

import { ExecutiveCV } from "./templates/ExecutiveCV";

import { AcademicCV } from "./templates/AcademicCV";

const { Document } = ReactPDF;

function CVTemplateRouter(props: CVProps) {
  switch (props.layout.templateId) {
    case "tech":
      return <TechCV {...props} />;
    case "modern":
      return <ModernCV {...props} />;
    case "creative":
      return <CreativeCV {...props} />;
    case "executive":
      return <ExecutiveCV {...props} />;
    case "academic":
      return <AcademicCV {...props} />;
    case "classic":
    default:
      return <ClassicCV {...props} />;
  }
}

export function ApplicationPdfDocument({ state }: { state: ApplicationState }) {
  const {
    documentSelection,
    layoutConfig,
    personalData,
    coverLetter,
    coverLetterMeta,
    jobPosting,
  } = state;

  return (
    <Document>
      {/* 1. Cover Page (Deckblatt) */}
      {documentSelection.includeCoverPage && (
        <CoverPageSection
          personalData={personalData}
          jobPosting={jobPosting}
          layout={layoutConfig}
        />
      )}

      {/* 2. Cover Letter (Anschreiben) */}
      {documentSelection.includeCoverLetter && coverLetter && (
        <CoverLetterSection
          personalData={personalData}
          coverLetter={coverLetter}
          coverLetterMeta={coverLetterMeta}
          jobPosting={jobPosting}
          layout={layoutConfig}
        />
      )}

      {/* 3. CV (Lebenslauf) */}
      {documentSelection.includeCV && (
        <CVTemplateRouter state={state} layout={layoutConfig} />
      )}
    </Document>
  );
}
