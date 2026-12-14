"use client";

import { m as motion } from "motion/react";

import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import { PrivacyController, PrivacyLocalData, PrivacyCookies, PrivacyContact, PrivacyLegalBasis, PrivacySharing, PrivacyHosting, PrivacyRights, PrivacyRetention, PrivacySecurity, PrivacyPolicyChanges } from "./PrivacySections";
import { ObfuscatedText } from "@/components/ObfuscatedText";
import { Card, CardContent } from "@/components/ui/card";

export default function DatenschutzPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <section className="pt-28 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold tracking-tight"
          >
            Datenschutzerklärung
          </motion.h1>
          <p className="mt-4 text-muted-foreground text-lg animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
            Informationen zum Datenschutz gemäß DSGVO (Stand: Februar 2026).
          </p>
        </div>
      </section>

      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <Card className="border-border/50">
            <CardContent className="p-6 space-y-4">
              <PrivacyController />
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6 space-y-4">
              <PrivacyLocalData />
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6 space-y-4">
              <PrivacyCookies />
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6 space-y-4">
              <PrivacyContact />
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6 space-y-4">
              <PrivacyLegalBasis />
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6 space-y-4">
              <PrivacySharing />
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6 space-y-4">
              <PrivacyHosting />
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-border/50 p-4">
                  <h3 className="text-sm font-semibold mb-2">Vercel (App-Hosting)</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <ObfuscatedText
                      encoded="VmVyY2VsIEluYy4KNDQwIE4gQmFycmFuY2EgQXZlbnVlICM0MTMzCkNvdmluYSwgQ0EgOTE3MjMKVW5pdGVkIFN0YXRlcw=="
                      multiline
                      revealLabel="Adresse anzeigen"
                    />
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                    <ObfuscatedText
                      label="E-Mail:"
                      encoded="cHJpdmFjeUB2ZXJjZWwuY29t"
                      asLinkType="mailto"
                      revealLabel="E-Mail anzeigen"
                    />
                    <br />
                    Support:
                    <a
                      href="https://vercel.com/help"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-1 text-indigo-500 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background rounded-sm"
                    >
                      Vercel Support
                    </a>
                  </p>
                </div>
                <div className="rounded-xl border border-border/50 p-4">
                  <h3 className="text-sm font-semibold mb-2">Cloudflare (DNS)</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <ObfuscatedText
                      encoded="Q2xvdWRmbGFyZSwgSW5jLgoxMDEgVG93bnNlbmQgU3QuClNhbiBGcmFuY2lzY28sIENBIDk0MTA3ClVTQQ=="
                      multiline
                      revealLabel="Adresse anzeigen"
                    />
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                    <ObfuscatedText
                      label="E-Mail:"
                      encoded="ZHBvQGNsb3VkZmxhcmUuY29t"
                      asLinkType="mailto"
                      revealLabel="E-Mail anzeigen"
                    />
                    <br />
                    Support:
                    <a
                      href="https://dash.cloudflare.com/?to=/:account/support"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-1 text-indigo-500 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background rounded-sm"
                    >
                      Cloudflare Support
                    </a>
                  </p>
                </div>
                <div className="rounded-xl border border-border/50 p-4">
                  <h3 className="text-sm font-semibold mb-2">Hetzner Online GmbH</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <ObfuscatedText
                      encoded="SW5kdXN0cmllc3RyLiAyNQo5MTcxMCBHdW56ZW5oYXVzZW4KRGV1dHNjaGxhbmQ="
                      multiline
                      revealLabel="Adresse anzeigen"
                    />
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                    <ObfuscatedText
                      label="E-Mail:"
                      encoded="aW5mb0BoZXR6bmVyLmNvbQ=="
                      asLinkType="mailto"
                      revealLabel="E-Mail anzeigen"
                    />
                    <br />
                    <ObfuscatedText
                      label="Telefon:"
                      encoded="KzQ5ICgwKSA5ODMxIDUwNS0w"
                      asLinkType="tel"
                      revealLabel="Telefon anzeigen"
                    />
                  </p>
                </div>
                <div className="rounded-xl border border-border/50 p-4">
                  <h3 className="text-sm font-semibold mb-2">MVNet Solutions UG (haftungsbeschränkt)</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <ObfuscatedText
                      encoded="R2VzY2jDpGZ0c2bDvGhyZXI6IERhbmlsbyBFcmljaCBTdMOkbmRlcgpQZXN0YWxvenppc3RyYcOfZSAxMgoxNzMwOSBQYXNld2FsawpEZXV0c2NobGFuZA=="
                      multiline
                      revealLabel="Adresse anzeigen"
                    />
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                    <ObfuscatedText
                      label="E-Mail:"
                      encoded="bWFpbEBtdm5ldHNvbHV0aW9ucy5kZQ=="
                      asLinkType="mailto"
                      revealLabel="E-Mail anzeigen"
                    />
                    <br />
                    <ObfuscatedText
                      label="Poststelle:"
                      encoded="cG9zdHN0ZWxsZUBtdm5ldHNvbHV0aW9ucy5kZQ=="
                      asLinkType="mailto"
                      revealLabel="E-Mail anzeigen"
                    />
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6 space-y-4">
              <PrivacyRights />
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6 space-y-4">
              <PrivacyRetention />
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6 space-y-4">
              <PrivacySecurity />
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6 space-y-4">
              <PrivacyPolicyChanges />
            </CardContent>
          </Card>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}