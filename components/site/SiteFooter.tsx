"use client";
import Link from "next/link";


import { FileText } from "lucide-react";
import { useTranslations } from "@/i18n/client";

export default function SiteFooter({ inFlow = false }: { inFlow?: boolean }) {
  const t = useTranslations("footer");

  return (
    <footer className={`${inFlow ? "" : "sticky bottom-0 z-50 "}w-full border-t border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60`}>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          
          {/* Branding & Copyright */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-linear-to-br from-indigo-500 to-sky-500">
                <FileText className="h-3 w-3 text-white" />
              </div>
              <span className="font-semibold text-foreground">Job Letter Builder</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {t("copyright", { company: "Meyer Media" })}
            </p>
          </div>

          {/* Links: About */}
          <div className="space-y-3 text-sm">
            <div className="font-semibold text-foreground">{t("about")}</div>
            <div className="flex flex-col gap-2 text-muted-foreground">
              <Link href="/about" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">{t("aboutUs")}</Link>
              <Link href="/functions" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">{t("functions")}</Link>
              <Link href="/features" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">{t("features")}</Link>
            </div>
          </div>

          {/* Links: Ressourcen */}
          <div className="space-y-3 text-sm">
            <div className="font-semibold text-foreground">{t("resources")}</div>
            <div className="flex flex-col gap-2 text-muted-foreground">
              <Link href="/templates" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">{t("templates")}</Link>
              <Link href="/faq" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">{t("faq")}</Link>
              <Link href="/changelog" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">{t("changelog")}</Link>
            </div>
          </div>

          {/* Links: Rechtliches */}
          <div className="space-y-3 text-sm">
            <div className="font-semibold text-foreground">{t("legal")}</div>
            <div className="flex flex-col gap-2 text-muted-foreground">
              <Link href="/impressum" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">{t("imprint")}</Link>
              <Link href="/datenschutz" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">{t("privacy")}</Link>
              <Link href="/agb" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">{t("terms")}</Link>
              <Link href="/kontakt" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">{t("contact")}</Link>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}