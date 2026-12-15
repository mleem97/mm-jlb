import type { Metadata } from "next";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import Step1PersonalData from "@/app/(builder)/phases/steps/Step1PersonalData";

export const metadata: Metadata = { title: "Persönliche Daten" };

export default function Step1Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <section className="px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <Step1PersonalData />
      </section>
      <SiteFooter />
    </main>
  );
}
