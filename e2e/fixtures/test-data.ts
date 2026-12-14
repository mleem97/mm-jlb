/**
 * Seed data for E2E tests.
 */

import type { ApplicationState, PersonalData } from "@/types/application";
import type { Education } from "@/types/education";
import type { JobPosting } from "@/types/jobPosting";
import type { WorkExperience } from "@/types/workExperience";

export const testPersonalData: PersonalData = {
  firstName: "Max",
  lastName: "Mustermann",
  email: "max.mustermann@example.com",
  phone: "+49 170 1234567",
  address: {
    street: "Musterstraße 42",
    zip: "30159",
    city: "Hannover",
    country: "Deutschland",
  },
};

export const testJobPosting: JobPosting = {
  companyName: "TechCorp GmbH",
  companyAddress: {
    street: "Techstraße 1",
    zip: "10115",
    city: "Berlin",
  },
  contactPerson: "Frau Schmidt",
  jobTitle: "Senior Frontend-Entwickler",
  referenceNumber: "REF-2026-042",
  source: "linkedin",
  jobDescriptionText:
    "Wir suchen einen erfahrenen Frontend-Entwickler mit React-Kenntnissen für unser Berliner Team.",
};

export const testWorkExperience: WorkExperience = {
  id: "test-exp-1",
  company: "WebDev AG",
  jobTitle: "Frontend-Entwickler",
  startDate: "2020-01",
  endDate: "2024-12",
  description: "Entwicklung von React-Anwendungen",
  isCurrentJob: false,
  tasks: ["Entwicklung von React-Anwendungen"],
  achievements: [],
};

export const testEducation: Education = {
  id: "test-edu-1",
  type: "Bachelor",
  institution: "TU München",
  degree: "Bachelor of Science",
  fieldOfStudy: "Informatik",
  startDate: "2016-10",
  endDate: "2020-03",
};

function buildDocumentSettings(): Pick<
  ApplicationState,
  "documentSelection" | "layoutConfig" | "exportConfig"
> {
  return {
    documentSelection: {
      includeCoverLetter: true,
      includeCV: true,
      includeCoverPage: false,
    },
    layoutConfig: {
      templateId: "classic",
      primaryColor: "#1a365d",
      secondaryColor: "#e2e8f0",
      fontFamily: "Inter",
      fontSize: 12,
      headerStyle: "centered",
      photoPosition: "top-right",
      showPhoto: true,
    },
    exportConfig: {
      format: "pdf",
      pdfMode: "bundle",
      includeAttachments: true,
    },
  };
}

/**
 * Build a Zustand-compatible localStorage payload for seeding the app state.
 */
export function buildStorageState(overrides?: Partial<ApplicationState>) {
  const state: ApplicationState = {
    currentStep: 1,
    totalSteps: 9,
    applicationName: "",
    personalData: testPersonalData,
    workExperience: [testWorkExperience],
    education: [testEducation],
    skills: [
      { id: "s1", name: "React", level: 5, category: "digital" },
      { id: "s2", name: "TypeScript", level: 4, category: "digital" },
    ],
    languages: [
      { id: "l1", name: "Deutsch", level: "Muttersprache" },
      { id: "l2", name: "Englisch", level: "C1" },
    ],
    certificates: [],
    projects: [],
    jobPosting: testJobPosting,
    coverLetter: null,
    coverLetterMeta: null,
    attachments: [],
    ...buildDocumentSettings(),
    trackerEntries: [],
    lastSaved: null,
    isValid: false,
    ...overrides,
  };

  return JSON.stringify({
    state,
    version: 2,
  });
}
