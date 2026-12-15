import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SerwistProvider } from "@serwist/turbopack/react";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { KeyboardShortcutsProvider } from "@/components/providers/KeyboardShortcutsProvider";
import { PrivacyNotice } from "@/components/features/PrivacyNotice";
import { PWAInstallPrompt } from "@/components/features/PWAInstallPrompt";
import { LocaleProvider } from "@/i18n/client";
import { AnimationProvider } from "@/components/providers/AnimationProvider";

const configuredOrigin = process.env.JLB_PUBLIC_ORIGIN ?? "";
const metadataBase = URL.parse(configuredOrigin.length > 0 ? configuredOrigin : "http://localhost:3000");
if (!metadataBase || !/^https?:$/.test(metadataBase.protocol)) {
  throw new Error("JLB_PUBLIC_ORIGIN must be an absolute HTTP(S) origin.");
}

export const metadata: Metadata = {
  metadataBase,
  title: { default: "Job Letter Builder", template: "%s | Job Letter Builder" },
  description: "Professionelle Bewerbungen erstellen – 100% offline und Datenschutz-freundlich",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#5B6DEE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        <SerwistProvider
          swUrl="/serwist/sw.js"
          disable={process.env.NODE_ENV === "development"}
          options={{ scope: "/" }}
        >
          <LocaleProvider>
            <AnimationProvider>
              <KeyboardShortcutsProvider>
                {children}
                <PrivacyNotice />
                <PWAInstallPrompt />
              </KeyboardShortcutsProvider>
              <Toaster />
            </AnimationProvider>
          </LocaleProvider>
        </SerwistProvider>
      </body>
    </html>
  );
}
