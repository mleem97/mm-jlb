"use client";

import Link from "next/link";
import { m as motion } from "motion/react";
import { ArrowRight, FileText, Sparkles } from "lucide-react";
import { SiGithub as Github } from "react-icons/si";
import Silk from "@/components/Silk";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslations } from "@/i18n/client";

function HeroActions() {
  const t = useTranslations("landing");

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <Button
        asChild
        size="lg"
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 h-12 text-base group"
      >
        <Link href="/builder">
          {t("ctaStart")}
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </Button>
      <Button
        asChild
        variant="outline"
        size="lg"
        className="h-12 px-8 text-base border-gunmetal/20"
      >
        <a href="https://github.com/mleem97/mm-jlb" target="_blank" rel="noopener noreferrer">
          <Github className="w-4 h-4 mr-2" />
          {t("ctaGithub")}
        </a>
      </Button>
    </div>
  );
}

function HeroIntro() {
  const t = useTranslations("landing");

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 text-indigo-600 text-sm font-medium mb-6 border border-indigo-500/20">
        <Sparkles className="w-4 h-4" />
        {t("badge")}
      </span>
      <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6">
        {t("heroTitle")}{" "}
        <span className="bg-linear-to-r from-indigo-500 via-sky-500 to-indigo-500 bg-clip-text text-transparent">
          {t("heroTitleHighlight")}
        </span>
      </h1>
      <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
        {t("heroDescription")}
      </p>
      <HeroActions />
    </motion.div>
  );
}

function HeroPreview() {
  const t = useTranslations("landing");

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="mt-16 relative"
    >
      <div className="absolute inset-0 bg-linear-to-r from-indigo-500/20 to-sky-500/20 blur-3xl rounded-full" />
      <Card className="relative border border-border/50 shadow-2xl overflow-hidden bg-card/50 backdrop-blur">
        <CardContent className="p-0">
          <div className="aspect-video bg-linear-to-br from-muted via-background to-muted flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-linear-to-br from-indigo-500 to-sky-500 flex items-center justify-center shadow-lg">
                <FileText className="w-10 h-10 text-white" />
              </div>
              <p className="text-muted-foreground">{t("previewLabel")}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function HeroSection() {
  return (
    <section id="start" className="relative overflow-hidden pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10">
        <div className="h-full w-full opacity-70">
          <Silk color="#6D7EF7" scale={1.2} speed={4} noiseIntensity={1.2} rotation={0.35} />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-background/70 via-background/40 to-background" />
      </div>
      <div className="max-w-5xl mx-auto text-center">
        <HeroIntro />

        {/* Preview Card */}
        <HeroPreview />
      </div>
    </section>
  );
}
