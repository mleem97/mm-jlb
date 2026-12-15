"use client";

import { LegalPageLayout } from "../legal/LegalPageLayout";
import {
  TermsScope,
  TermsFormation,
  TermsServices,
  TermsPayment,
  TermsClientDuties,
  TermsLiability,
  TermsConfidentiality,
  TermsTermination,
  TermsFinalProvisions,
} from "./TermsSections";

export default function AgbPage() {
  return (
    <LegalPageLayout
      title="Allgemeine Geschäftsbedingungen"
      subtitle="Gültig ab dem 01.01.2025"
    >
      <TermsScope />
      <TermsFormation />
      <TermsServices />
      <TermsPayment />
      <TermsClientDuties />
      <TermsLiability />
      <TermsConfidentiality />
      <TermsTermination />
      <TermsFinalProvisions />
    </LegalPageLayout>
  );
}
