"use client";

import type { ReactNode } from "react";
import { m as motion } from "motion/react";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";

interface LegalPageHeadingProps {
  title: string;
  subtitle: string;
}

interface LegalPageLayoutProps extends LegalPageHeadingProps {
  children: ReactNode;
}

function LegalPageHeading({ title, subtitle }: LegalPageHeadingProps) {
  return (
    <section className="pt-28 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl font-bold tracking-tight"
        >
          {title}
        </motion.h1>
        <p className="mt-4 text-muted-foreground text-lg animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

export function LegalPageLayout({ title, subtitle, children }: LegalPageLayoutProps) {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <LegalPageHeading title={title} subtitle={subtitle} />
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {children}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
