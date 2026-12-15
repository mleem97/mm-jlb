"use client";

import { LegalPageLayout } from "../legal/LegalPageLayout";
import { ImprintProviderCard, ImprintTaxCard, ImprintDisputeCard } from "./ImprintSections";

export default function ImpressumPage() {
  return (
    <LegalPageLayout
      title="Impressum"
      subtitle="Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)"
    >
      <ImprintProviderCard />
      <ImprintTaxCard />
      <ImprintDisputeCard />
    </LegalPageLayout>
  );
}
