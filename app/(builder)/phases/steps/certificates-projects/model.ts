import type { CertificateFormData, ProjectFormData } from "@/lib/schemas/certificateProjectFormSchema";
import type { Certificate } from "@/types/certificate";
import type { Project } from "@/types/project";
import { optionalValue } from "../form-controls/optional-value";

export function projectDefaults(project?: Project): ProjectFormData {
  return {
    name: project?.name ?? "", description: project?.description ?? "", url: project?.url ?? "",
    startDate: project?.startDate ?? "", endDate: project?.endDate ?? "",
    technologies: project?.technologies.join(", ") ?? "", role: project?.role ?? "",
  };
}

export function certificateDefaults(certificate?: Certificate): CertificateFormData {
  return {
    name: certificate?.name ?? "", issuingOrganization: certificate?.issuingOrganization ?? "",
    issueDate: certificate?.issueDate ?? "", expiryDate: certificate?.expiryDate ?? "",
    credentialId: certificate?.credentialId ?? "", credentialUrl: certificate?.credentialUrl ?? "",
  };
}

export function toCertificate(data: CertificateFormData, attachmentId?: string): Omit<Certificate, "id"> {
  return {
    name: data.name, issuingOrganization: data.issuingOrganization, issueDate: data.issueDate,
    expiryDate: optionalValue(data.expiryDate), credentialId: optionalValue(data.credentialId),
    credentialUrl: optionalValue(data.credentialUrl), attachmentId,
  };
}

export function toProject(data: ProjectFormData): Omit<Project, "id"> {
  return {
    name: data.name, description: data.description, startDate: data.startDate,
    endDate: optionalValue(data.endDate), url: optionalValue(data.url), role: optionalValue(data.role),
    technologies: (data.technologies ?? "").split(",").map((technology) => technology.trim()).filter(Boolean),
  };
}
