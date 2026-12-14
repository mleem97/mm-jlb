import type { ApplicationState } from "@/types/application";

const exampleState: ApplicationState = {
    currentStep: 1,
    totalSteps: 9,
    applicationName: "",
    personalData: {
      firstName: "Max",
      lastName: "Mustermann",
      email: "max@example.com",
      phone: "+49 170 1234567",
      address: {
        street: "Musterstraße 1",
        zip: "10115",
        city: "Berlin",
        country: "Deutschland",
      },
    },
    workExperience: [
      {
        id: "we-1",
        company: "TechCorp",
        jobTitle: "Software-Entwickler",
        startDate: "2020-01",
        endDate: "2023-06",
        isCurrentJob: false,
        tasks: ["Backend-Entwicklung"],
        achievements: ["Performance-Optimierung"],
      },
    ],
    education: [
      {
        id: "edu-1",
        type: "Bachelor",
        institution: "TU Berlin",
        degree: "B.Sc. Informatik",
        startDate: "2016-10",
        endDate: "2020-09",
      },
    ],
    skills: [
      { id: "sk-1", name: "TypeScript", category: "hard", level: 4 },
    ],
    languages: [
      { id: "lang-1", name: "Deutsch", level: "Muttersprache" },
    ],
    certificates: [],
    projects: [],
    jobPosting: {
      companyName: "FirmaXY",
      jobTitle: "Frontend-Entwickler",
    },
    coverLetter: null,
    coverLetterMeta: null,
    attachments: [],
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
    trackerEntries: [],
    lastSaved: null,
    isValid: false,
  };

export function createMockState(overrides: Partial<ApplicationState> = {}): ApplicationState {
  return { ...structuredClone(exampleState), ...overrides };
}
