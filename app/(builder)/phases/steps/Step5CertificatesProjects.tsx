"use client";

import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";
import { SMART_TIPS } from "./certificates-projects/constants";
import { CertificateSection, ProjectSection } from "./certificates-projects/entry-sections";
import { useCertificateEntries } from "./certificates-projects/use-certificate-entries";
import { useProjectEntries } from "./certificates-projects/use-project-entries";
import { DeleteConfirmation } from "./form-controls/delete-confirmation";
import { StepNavigation } from "./form-controls/step-navigation";
import { StepProgress } from "./form-controls/step-progress";
import { StepSidebar } from "./form-controls/step-sidebar";
import { useDraftWarning } from "./form-controls/use-draft-warning";
import { useRotatingTip } from "./form-controls/use-rotating-tip";

export default function Step5CertificatesProjects() {
  const t = useTranslations("step5");
  const lastSaved = useApplicationStore((state) => state.lastSaved);
  const certificates = useCertificateEntries();
  const projects = useProjectEntries();
  const tip = useRotatingTip(SMART_TIPS);
  const editing = certificates.editingId !== null || projects.editingId !== null;
  useDraftWarning(editing);
  return (
    <div className="max-w-5xl mx-auto p-6">
      <StepProgress step={5} title={t("title")} percent={56} />
      <div className="grid lg:grid-cols-[300px_1fr] gap-8">
        <StepSidebar tip={tip} lastSaved={lastSaved}>
          <div className="border-t pt-3 space-y-1">
            <p className="text-sm font-medium">{certificates.entries.length} Zertifikat{certificates.entries.length !== 1 ? "e" : ""} erfasst</p>
            <p className="text-sm font-medium">{projects.entries.length} Projekt{projects.entries.length !== 1 ? "e" : ""} erfasst</p>
          </div>
          <div className="border-t pt-3"><p className="text-xs text-muted-foreground">
            Dieser Schritt ist optional. Sie können ihn überspringen, wenn Sie keine Zertifikate oder Projekte hinzufügen möchten.
          </p></div>
        </StepSidebar>
        <div className="space-y-10">
          <CertificateSection model={certificates} disabled={projects.editingId !== null} />
          <ProjectSection model={projects} disabled={certificates.editingId !== null} />
          {!editing && <StepNavigation backHref="/phases/skills" nextHref="/phases/anschreiben" allowSkip />}
        </div>
      </div>
      <DeleteConfirmation open={certificates.deleteId !== null} pending={certificates.deleting}
        onClose={() => { certificates.setDeleteId(null); }} onConfirm={() => { void certificates.remove(); }}
        description="Diese Aktion kann nicht rückgängig gemacht werden. Das Zertifikat und ein eventuell angehängter Nachweis werden unwiderruflich entfernt." />
      <DeleteConfirmation open={projects.deleteId !== null} onClose={() => { projects.setDeleteId(null); }}
        onConfirm={projects.remove} description="Dieses Projekt wird unwiderruflich aus Ihrem Profil entfernt." />
    </div>
  );
}
