"use client";

import {
  Copy,
  Download,
  LayoutDashboard,
  RotateCcw
} from "lucide-react";
import { m as motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";

import { CompletionSummary } from "./complete/CompletionSummary";
import { FeedbackStars } from "./complete/FeedbackStars";
import { SuccessCelebration } from "./complete/SuccessCelebration";

export default function Step10Complete() {
  const router = useRouter();
  const t = useTranslations("step10");
  const resetApplication = useApplicationStore((state) => state.resetApplication);

  const handleNewApplication = useCallback(() => {
    resetApplication();
    router.push("/intro");
  }, [resetApplication, router]);

  const handleDuplicate = useCallback(() => {
    toast.info("Duplizierung kommt bald", {
      description: "Diese Funktion wird in Kürze verfügbar sein.",
    });
  }, []);

  const handleDashboard = useCallback(() => {
    router.push("/dashboard");
  }, [router]);

  const handleReExport = useCallback(() => {
    router.push("/phases/export");
  }, [router]);

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-8">
      <SuccessCelebration />
      <CompletionSummary />

      {/* ── Quick Actions ───────────────────────────── */}
      <motion.div
        className="grid gap-3 sm:grid-cols-2"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <Button
          onClick={handleNewApplication}
          variant="default"
          className="gap-2"
        >
          <RotateCcw className="h-4 w-4" />
          {t("newApplication")}
        </Button>

        <Button onClick={handleDuplicate} variant="outline" className="gap-2">
          <Copy className="h-4 w-4" />
          {t("duplicateApplication")}
        </Button>

        <Button onClick={handleDashboard} variant="outline" className="gap-2">
          <LayoutDashboard className="h-4 w-4" />
          {t("showAllApplications")}
        </Button>

        <Button onClick={handleReExport} variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          {t("reExport")}
        </Button>
      </motion.div>

      {/* ── Feedback ────────────────────────────────── */}
      <motion.div
        className="flex justify-center pt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
      >
        <FeedbackStars />
      </motion.div>
    </div>
  );
}
