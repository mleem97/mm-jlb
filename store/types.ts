import type { ApplicationState, PersonalData } from "@/types/application";
import type { WorkExperience } from "@/types/workExperience";
import type { Education } from "@/types/education";
import type { Skill, Language } from "@/types/skills";
import type { Certificate } from "@/types/certificate";
import type { Project } from "@/types/project";
import type { JobPosting } from "@/types/jobPosting";
import type { CoverLetter, CoverLetterMeta } from "@/types/coverLetter";
import type { Attachment } from "@/types/attachment";
import type { DocumentSelection } from "@/types/documentSelection";
import type { LayoutConfig } from "@/types/layoutConfig";
import type { ApplicationImportData } from "@/types/import";
import type { ExportConfig, TrackerEntry } from "@/types/exportConfig";

export interface ApplicationStore extends ApplicationState {
  saveError: string | null;

  // Application Name
  setApplicationName: (name: string) => void;

  // Personal Data
  setPersonalData: (data: Partial<PersonalData>) => void;

  // Work Experience
  addWorkExperience: (exp: WorkExperience) => void;
  updateWorkExperience: (id: string, data: Partial<WorkExperience>) => void;
  removeWorkExperience: (id: string) => void;
  reorderWorkExperience: (fromIndex: number, toIndex: number) => void;

  // Education
  addEducation: (edu: Education) => void;
  updateEducation: (id: string, data: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  reorderEducation: (fromIndex: number, toIndex: number) => void;

  // Skills & Languages
  addSkill: (skill: Skill) => void;
  updateSkill: (id: string, data: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  addLanguage: (lang: Language) => void;
  updateLanguage: (id: string, data: Partial<Language>) => void;
  removeLanguage: (id: string) => void;

  // Certificates & Projects
  addCertificate: (cert: Certificate) => void;
  updateCertificate: (id: string, data: Partial<Certificate>) => void;
  removeCertificate: (id: string) => void;
  addProject: (proj: Project) => void;
  updateProject: (id: string, data: Partial<Project>) => void;
  removeProject: (id: string) => void;

  // Job Posting & Cover Letter
  setJobPosting: (data: JobPosting | null) => void;
  setCoverLetter: (data: CoverLetter | null) => void;
  setCoverLetterMeta: (data: CoverLetterMeta | null) => void;

  // Document Selection & Layout
  setDocumentSelection: (data: Partial<DocumentSelection>) => void;
  setLayoutConfig: (data: Partial<LayoutConfig>) => void;

  // Attachments
  addAttachment: (att: Attachment) => void;
  updateAttachment: (id: string, data: Partial<Attachment>) => void;
  removeAttachment: (id: string) => void;
  reorderAttachments: (fromIndex: number, toIndex: number) => void;

  // Export Config & Tracker
  setExportConfig: (data: Partial<ExportConfig>) => void;
  addTrackerEntry: (entry: TrackerEntry) => void;
  updateTrackerEntry: (id: string, data: Partial<TrackerEntry>) => void;
  removeTrackerEntry: (id: string) => void;

  // Navigation
  nextStep: () => void;
  prevStep: () => void;

  // Import / Export / Persistence
  importApplicationData: (data: ApplicationImportData) => void;
  resetApplication: () => void;
  saveToIndexedDB: () => Promise<void>;
}

export type StoreGet = () => ApplicationStore;
export type StoreSet = import("zustand").StoreApi<ApplicationStore>["setState"];
