"use client";

import { Award, FolderKanban } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { useTranslations } from "@/i18n/client";
import { CollectionSection } from "./collection-section";
import { CertificateCard } from "./certificate-card";
import { CertificateForm } from "./certificate-form";
import { ProjectCard } from "./project-card";
import { ProjectForm } from "./project-form";
import type { useCertificateEntries } from "./use-certificate-entries";
import type { useProjectEntries } from "./use-project-entries";

export function CertificateSection({ model, disabled }: { model: ReturnType<typeof useCertificateEntries>; disabled: boolean }) {
  const t = useTranslations("step5");
  return (
    <CollectionSection title={t("certificates")} icon={Award} emptyTitle={t("noCerts")}
      description="Fügen Sie Zertifikate hinzu, um Ihre Weiterbildungen zu dokumentieren."
      addLabel={t("addCert")} disabled={disabled} empty={model.entries.length === 0}
      onAdd={() => { model.setEditingId("new"); }}
      editor={model.editingId !== null ? <CertificateForm key={model.editingId} certificate={model.editing}
        editingId={model.editingId} onSave={model.save} onCancel={() => { model.setEditingId(null); }} /> : undefined}>
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {model.entries.map((certificate) => <CertificateCard key={certificate.id} certificate={certificate}
            onEdit={model.setEditingId} onDelete={model.setDeleteId} />)}
        </AnimatePresence>
      </div>
    </CollectionSection>
  );
}

export function ProjectSection({ model, disabled }: { model: ReturnType<typeof useProjectEntries>; disabled: boolean }) {
  const t = useTranslations("step5");
  return (
    <CollectionSection title={t("projects")} icon={FolderKanban} emptyTitle={t("noProjects")}
      description="Fügen Sie relevante Projekte hinzu, um Ihre praktische Erfahrung zu zeigen."
      addLabel={t("addProject")} disabled={disabled} empty={model.entries.length === 0}
      onAdd={() => { model.setEditingId("new"); }}
      editor={model.editingId !== null ? <ProjectForm key={model.editingId} project={model.editing}
        editingId={model.editingId} onSave={model.save} onCancel={() => { model.setEditingId(null); }} /> : undefined}>
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {model.entries.map((project) => <ProjectCard key={project.id} project={project}
            onEdit={model.setEditingId} onDelete={model.setDeleteId} />)}
        </AnimatePresence>
      </div>
    </CollectionSection>
  );
}
