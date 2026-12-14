import type { Metadata } from "next";
import WelcomeClient from "@/app/(builder)/phases/welcome/WelcomeClient";

export const metadata: Metadata = { title: "Bewerbung starten oder importieren" };

export default function IntroPage() {
  return <WelcomeClient />;
}
