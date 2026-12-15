"use client";

import { LegalCard } from "../legal/LegalCard";
import { LegalPageLayout } from "../legal/LegalPageLayout";
import { PrivacyHostingCard } from "./PrivacyHostingCard";
import {
  PrivacyController,
  PrivacyLocalData,
  PrivacyCookies,
  PrivacyContact,
  PrivacyLegalBasis,
  PrivacySharing,
  PrivacyRights,
  PrivacyRetention,
  PrivacySecurity,
  PrivacyPolicyChanges,
} from "./PrivacySections";

export default function DatenschutzPage() {
  return (
    <LegalPageLayout
      title="Datenschutzerklärung"
      subtitle="Informationen zum Datenschutz gemäß DSGVO (Stand: Februar 2026)."
    >
      <LegalCard>
        <PrivacyController />
      </LegalCard>
      <LegalCard>
        <PrivacyLocalData />
      </LegalCard>
      <LegalCard>
        <PrivacyCookies />
      </LegalCard>
      <LegalCard>
        <PrivacyContact />
      </LegalCard>
      <LegalCard>
        <PrivacyLegalBasis />
      </LegalCard>
      <LegalCard>
        <PrivacySharing />
      </LegalCard>
      <PrivacyHostingCard />
      <LegalCard>
        <PrivacyRights />
      </LegalCard>
      <LegalCard>
        <PrivacyRetention />
      </LegalCard>
      <LegalCard>
        <PrivacySecurity />
      </LegalCard>
      <LegalCard>
        <PrivacyPolicyChanges />
      </LegalCard>
    </LegalPageLayout>
  );
}
