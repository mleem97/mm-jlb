"use client";

import { m as motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslations } from "@/i18n/client";
import { containerVariants, itemVariants } from "./animation";
import { LANDING_FEATURES, type LandingFeature } from "./feature-data";

function LandingFeatureCard({ feature }: { feature: LandingFeature }) {
  const t = useTranslations("landing");

  return (
    <motion.div variants={itemVariants}>
      <Card className="h-full border-border/50 hover:border-indigo-500/30 transition-colors group hover:shadow-lg hover:shadow-indigo-500/5">
        <CardContent className="p-6">
          <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
            <feature.icon className={`w-6 h-6 ${feature.color}`} />
          </div>
          <h3 className="font-semibold text-lg mb-2">{t(feature.titleKey)}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t(feature.descriptionKey)}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function FeaturesSection() {
  const t = useTranslations("landing");

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t("featuresTitle")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("featuresDescription")}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {LANDING_FEATURES.map((feature) => (
            <LandingFeatureCard key={t(feature.titleKey)} feature={feature} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
