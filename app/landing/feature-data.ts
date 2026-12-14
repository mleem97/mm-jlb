import { Download, FileText, Lock, Shield, Sparkles, Zap } from "lucide-react";

export const LANDING_FEATURES = [
  {
    icon: FileText,
    titleKey: "feature1Title",
    descriptionKey: "feature1Description",
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10"
  },
  {
    icon: Shield,
    titleKey: "feature2Title",
    descriptionKey: "feature2Description",
    color: "text-sky-500",
    bgColor: "bg-sky-500/10"
  },
  {
    icon: Download,
    titleKey: "feature3Title",
    descriptionKey: "feature3Description",
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10"
  },
  {
    icon: Sparkles,
    titleKey: "feature4Title",
    descriptionKey: "feature4Description",
    color: "text-sky-500",
    bgColor: "bg-sky-500/10"
  },
  {
    icon: Lock,
    titleKey: "feature5Title",
    descriptionKey: "feature5Description",
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10"
  },
  {
    icon: Zap,
    titleKey: "feature6Title",
    descriptionKey: "feature6Description",
    color: "text-sky-500",
    bgColor: "bg-sky-500/10"
  }
] as const;

export type LandingFeature = (typeof LANDING_FEATURES)[number];
