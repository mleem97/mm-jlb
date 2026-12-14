"use client";

import { Award, ExternalLink, Paperclip, Pencil, Trash2 } from "lucide-react";
import { m as motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatYearMonth } from "@/lib/utils/gapDetection";
import type { Certificate } from "@/types/certificate";

// ─── Certificate Card ──────────────────────────────────────
export function CertificateCard({
  certificate,
  onEdit,
  onDelete,
}: {
  certificate: Certificate;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const dateRange = certificate.expiryDate
    ? `${formatYearMonth(certificate.issueDate)} — ${formatYearMonth(certificate.expiryDate)}`
    : formatYearMonth(certificate.issueDate);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="p-4 flex items-start gap-3 group hover:shadow-md transition-shadow">
        <div className="mt-1 text-primary">
          <Award className="w-5 h-5" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="font-semibold truncate">{certificate.name}</h4>
              <p className="text-sm text-muted-foreground truncate">
                {certificate.issuingOrganization}
              </p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-1">{dateRange}</p>
          {certificate.credentialId && (
            <p className="text-xs text-muted-foreground">
              ID: {certificate.credentialId}
            </p>
          )}
          {certificate.credentialUrl && (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-1"
            >
              <ExternalLink className="w-3 h-3" />
              Nachweis anzeigen
            </a>
          )}
          {certificate.attachmentId && (
            <div className="flex items-center gap-1 text-xs text-emerald-600 mt-1">
              <Paperclip className="w-3 h-3" />
              Datei angehängt
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => { onEdit(certificate.id); }}
            aria-label="Zertifikat bearbeiten"
          >
            <Pencil className="w-4 h-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => { onDelete(certificate.id); }}
            aria-label="Zertifikat löschen"
          >
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
