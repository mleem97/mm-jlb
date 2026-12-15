import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { WorkExperienceForm } from "@/app/(builder)/phases/steps/work-experience/work-experience-form";
import { EducationForm } from "@/app/(builder)/phases/steps/education/education-form";
import { ProjectForm } from "@/app/(builder)/phases/steps/certificates-projects/project-form";
import { CertificateForm } from "@/app/(builder)/phases/steps/certificates-projects/certificate-form";
import Step1PersonalData from "@/app/(builder)/phases/steps/Step1PersonalData";
import { useApplicationStore } from "@/store/applicationStore";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("motion/react", () => import("./motion-mock"));
vi.mock("@/i18n/client", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/app/(builder)/phases/steps/personal-data/personal-photo", () => ({ PersonalPhoto: () => null }));
vi.mock("@/lib/db/applicationDb", () => ({ applicationDb: { applications: { put: vi.fn().mockResolvedValue("current") } } }));
vi.mock("zustand/middleware", async (importOriginal) => {
  const actual = await importOriginal<typeof import("zustand/middleware")>();
  return { ...actual, persist: (config: Parameters<typeof actual.persist>[0]) => config };
});

beforeEach(() => { vi.clearAllMocks(); useApplicationStore.getState().resetApplication(); });
afterEach(() => { cleanup(); useApplicationStore.getState().resetApplication(); });

describe("wizard form regression", () => {
  it("keeps personal and optional input values through rerenders and uses natural focus order", async () => {
    useApplicationStore.setState({ personalData: { firstName: "Max", lastName: "Muster", email: "max@example.com", phone: "+49 12345678",
      address: { street: "Musterweg 12", zip: "10115", city: "Berlin", country: "Deutschland" } } });
    const { container } = render(<Step1PersonalData />);
    expect(container.querySelector("[autofocus]")).toBeNull();
    expect(Array.from(container.querySelectorAll("[tabindex]")).some((node) => Number(node.getAttribute("tabindex")) > 0)).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: /Weitere Angaben/ }));
    fireEvent.change(screen.getByLabelText("birthPlace"), { target: { value: "Hannover" } });
    fireEvent.change(screen.getByLabelText("firstName *"), { target: { value: "Marvin" } });
    expect(screen.getByLabelText("birthPlace")).toHaveValue("Hannover");
    fireEvent.click(screen.getByRole("button", { name: /Weitere Angaben/ }));
    fireEvent.click(screen.getByRole("button", { name: /Weitere Angaben/ }));
    expect(screen.getByLabelText("birthPlace")).toHaveValue("Hannover");
    await waitFor(() => { expect(screen.getByRole("button", { name: "next" })).toBeEnabled(); });
    fireEvent.click(screen.getByRole("button", { name: "next" }));
    await waitFor(() => { expect(push).toHaveBeenCalledWith("/phases/berufserfahrung"); });
    expect(useApplicationStore.getState().personalData).toMatchObject({ firstName: "Marvin", birthPlace: "Hannover" });
  });

  it("preserves every edited work field and disables/clears the end date for a current job", async () => {
    const save = vi.fn();
    render(<WorkExperienceForm editingId="work" onSave={save} onCancel={vi.fn()} position={{ id: "work", company: "Acme",
      jobTitle: "Engineer", startDate: "2020-03", endDate: "2024-12", isCurrentJob: false, location: "Berlin",
      tasks: ["Build", "Review"], achievements: ["+20%"], description: "Details" }} />);
    fireEvent.change(screen.getByLabelText("employer *"), { target: { value: "Updated GmbH" } });
    fireEvent.click(screen.getByRole("checkbox", { name: "current" }));
    expect(screen.getByLabelText("Enddatum: Monat")).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "save" }));
    await waitFor(() => { expect(save).toHaveBeenCalled(); });
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ company: "Updated GmbH", jobTitle: "Engineer", startDate: "2020-03",
      endDate: "", isCurrentJob: true, location: "Berlin", tasks: "Build\nReview", achievements: "+20%", description: "Details" }), "work");
  });

  it("edits education without losing degree, subject, dates, grade or description", async () => {
    const save = vi.fn();
    render(<EducationForm editingId="education" onSave={save} onCancel={vi.fn()} education={{ id: "education", type: "Master",
      institution: "Universität", degree: "M.Sc.", fieldOfStudy: "Informatik", startDate: "2015-10", endDate: "2017-09",
      grade: "1,7", description: "Thesis" }} />);
    fireEvent.change(screen.getByLabelText("grade"), { target: { value: "1,3" } });
    fireEvent.click(screen.getByRole("button", { name: "save" }));
    await waitFor(() => { expect(save).toHaveBeenCalledWith(expect.objectContaining({ type: "Master", institution: "Universität",
      degree: "M.Sc.", fieldOfStudy: "Informatik", startDate: "2015-10", endDate: "2017-09", grade: "1,3", description: "Thesis" }), "education"); });
  });

  it("retains project fields and enforces the description limit through the real form resolver", async () => {
    const save = vi.fn();
    render(<ProjectForm editingId="project" onSave={save} onCancel={vi.fn()} project={{ id: "project", name: "Shop",
      description: "Redesign", url: "https://example.com", startDate: "2022-01", endDate: "2023-02", technologies: ["React", "TypeScript"], role: "Lead" }} />);
    fireEvent.change(screen.getByLabelText("projectDescription *"), { target: { value: "x".repeat(501) } });
    fireEvent.click(screen.getByRole("button", { name: "save" }));
    await waitFor(() => { expect(screen.getByText("Beschreibung darf maximal 500 Zeichen haben")).toBeInTheDocument(); });
    expect(save).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText("projectDescription *"), { target: { value: "Verbessertes Redesign" } });
    fireEvent.click(screen.getByRole("button", { name: "save" }));
    await waitFor(() => { expect(save).toHaveBeenCalledWith(expect.objectContaining({ description: "Verbessertes Redesign", url: "https://example.com",
      startDate: "2022-01", endDate: "2023-02", technologies: "React, TypeScript", role: "Lead" }), "project"); });
  });

  it("fills certificate suggestions by keyboard while retaining dates and credential fields", async () => {
    const save = vi.fn().mockResolvedValue(undefined);
    render(<CertificateForm editingId="certificate" onSave={save} onCancel={vi.fn()} certificate={{ id: "certificate", name: "Cloud",
      issuingOrganization: "Acme", issueDate: "2024-01", expiryDate: "2025-01", credentialId: "ID-123", credentialUrl: "https://example.com" }} />);
    const name = screen.getByRole("combobox", { name: "certName *" });
    fireEvent.change(name, { target: { value: "CISSP" } });
    fireEvent.keyDown(name, { key: "ArrowDown" });
    fireEvent.keyDown(name, { key: "Enter" });
    expect(screen.getByLabelText("issuer *")).toHaveValue("ISC²");
    fireEvent.change(screen.getByLabelText("Credential URL (optional)"), { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "save" }));
    await waitFor(() => { expect(save).toHaveBeenCalledWith(expect.objectContaining({ name: "CISSP", issuingOrganization: "ISC²",
      issueDate: "2024-01", expiryDate: "2025-01", credentialId: "ID-123", credentialUrl: "" }), "certificate", { kind: "none" }); });
  });
});
