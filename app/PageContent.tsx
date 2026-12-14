"use client";

import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import { CallToActionSection } from "./landing/CallToActionSection";
import { FeaturesSection } from "./landing/FeaturesSection";
import { HeroSection } from "./landing/HeroSection";
import { PrivacySection } from "./landing/PrivacySection";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <HeroSection />
      <FeaturesSection />
      <PrivacySection />
      <CallToActionSection />
      <SiteFooter />
    </div>
  );
}
