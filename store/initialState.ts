import type { ApplicationState } from "@/types/application";

/** Fresh nested values keep resets and independent application drafts isolated. */
export function createInitialState(): ApplicationState & { saveError: null } {
  return {
    currentStep: 1, totalSteps: 9, applicationName: "",
    personalData: {
      firstName: "", lastName: "", email: "", phone: "",
      address: { street: "", zip: "", city: "", country: "Deutschland" },
    },
    workExperience: [], education: [], skills: [], languages: [], certificates: [], projects: [],
    jobPosting: null, coverLetter: null, coverLetterMeta: null, attachments: [], trackerEntries: [],
    documentSelection: { includeCoverLetter: true, includeCV: true, includeCoverPage: false },
    layoutConfig: {
      templateId: "classic", primaryColor: "#1a365d", secondaryColor: "#e2e8f0", fontFamily: "Inter",
      fontSize: 12, headerStyle: "centered", photoPosition: "top-right", showPhoto: true,
    },
    exportConfig: { format: "pdf", pdfMode: "bundle", includeAttachments: true },
    lastSaved: null, isValid: false, saveError: null,
  };
}
