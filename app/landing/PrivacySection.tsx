"use client";

import { m as motion } from "motion/react";
import { ChevronRight, Download, FileText, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslations } from "@/i18n/client";

function PrivacyMessage() {
  const t = useTranslations("landing");

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 text-sky-600 text-sm font-medium mb-6 border border-sky-500/20">
        <Lock className="w-4 h-4" />
        {t("privacyBadge")}
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold mb-6">
        {t("privacyTitle")}
      </h2>
      <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
        {t("privacyDescription")}
      </p>
      <ul className="space-y-3">
        {[t("privacyPoint1"), t("privacyPoint2"), t("privacyPoint3"), t("privacyPoint4")].map((item) => (
          <li key={item} className="flex items-center gap-3 text-sm">
            <div className="w-5 h-5 rounded-full bg-indigo-500/10 flex items-center justify-center shrink-0">
              <ChevronRight className="w-3 h-3 text-indigo-500" />
            </div>
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function PrivacyIllustration() {
  const t = useTranslations("landing");

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="relative"
    >
      <div className="absolute inset-0 bg-linear-to-r from-sky-500/20 to-indigo-500/20 blur-3xl rounded-full" />
      <Card className="relative border border-border/50 shadow-xl">
        <CardContent className="p-8">
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-indigo-500" />
              </div>
              <div className="flex-1">
                <div className="h-2 bg-muted rounded w-3/4 mb-2" />
                <div className="h-2 bg-muted rounded w-1/2" />
              </div>
              <div className="text-xs text-green-500 font-medium">{t("local")}</div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
              <div className="w-10 h-10 rounded-full bg-sky-500/10 flex items-center justify-center">
                <Download className="w-5 h-5 text-sky-500" />
              </div>
              <div className="flex-1">
                <div className="h-2 bg-muted rounded w-2/3 mb-2" />
                <div className="h-2 bg-muted rounded w-1/3" />
              </div>
              <div className="text-xs text-green-500 font-medium">{t("export")}</div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg border-2 border-dashed border-indigo-500/30 bg-indigo-500/5">
              <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-medium text-sm">{t("noServer")}</p>
                <p className="text-xs text-muted-foreground">{t("clientSide")}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function PrivacySection() {
  return (
    <section id="privacy" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <PrivacyMessage />
          <PrivacyIllustration />
        </div>
      </div>
    </section>
  );
}
