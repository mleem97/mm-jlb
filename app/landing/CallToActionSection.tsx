"use client";

import Link from "next/link";
import { m as motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/i18n/client";

export function CallToActionSection() {
  const t = useTranslations("landing");

  return (
    <section id="cta" className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-muted/30 to-background">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            {t("ctaTitle")}
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            {t("ctaDescription")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              asChild
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 h-12 text-base"
            >
              <Link href="/builder">
                {t("ctaOpenEditor")}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <ul className="text-xs text-muted-foreground flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <li>{t("ctaLicense")}</li>
              <li aria-hidden="true">•</li>
              <li>{t("ctaNoCost")}</li>
              <li aria-hidden="true">•</li>
              <li>{t("ctaNoRegistration")}</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
