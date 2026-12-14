"use client";

import {
  CheckCircle2,
  ShieldCheck,
  X
} from "lucide-react";
import { m as motion } from "motion/react";
import { useMemo } from "react";

import { Card } from "@/components/ui/card";
import { runATSCheck } from "@/lib/utils/atsCheck";
import { useApplicationStore } from "@/store/applicationStore";

export function AtsCheckSection() {
  const state = useApplicationStore();
  const atsResult = useMemo(() => runATSCheck(state), [state]);
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.05 }}
    >
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <ShieldCheck className="h-5 w-5 text-primary" />
        ATS-Kompatibilitätsprüfung
      </h2>
      <Card className="p-6 space-y-4">
        {/* Score circle */}
        <div className="flex items-center gap-4">
          <div
            className={`flex flex-col items-center justify-center w-20 h-20 rounded-full border-4 ${atsResult.score >= 80
              ? "border-green-500 text-green-700 dark:text-green-400"
              : atsResult.score >= 50
                ? "border-yellow-500 text-yellow-700 dark:text-yellow-400"
                : "border-red-500 text-red-700 dark:text-red-400"
              }`}
          >
            <span className="text-2xl font-bold">{atsResult.score}</span>
            <span className="text-xs">/100</span>
          </div>
          <div>
            <p className="font-medium">
              {atsResult.score >= 80
                ? "Sehr gute ATS-Kompatibilität"
                : atsResult.score >= 50
                  ? "Verbesserungspotenzial"
                  : "Dringend optimieren"}
            </p>
            <p className="text-sm text-muted-foreground">
              {atsResult.checks.filter((c) => c.passed).length} von{" "}
              {atsResult.checks.length} Prüfungen bestanden
            </p>
          </div>
        </div>
        {/* Check list */}
        <div className="space-y-2">
          {atsResult.checks.map((check) => (
            <div
              key={check.name}
              className={`flex items-start gap-2 text-sm rounded-md px-3 py-2 ${check.severity === "error"
                ? "bg-red-50 dark:bg-red-950/20 text-red-800 dark:text-red-300"
                : check.severity === "warning"
                  ? "bg-amber-50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300"
                  : "bg-gray-50 dark:bg-gray-800/40 text-gray-700 dark:text-gray-300"
                }`}
            >
              {check.passed ? (
                <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
              ) : (
                <X className="h-4 w-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
              )}
              <div>
                <span className="font-medium">{check.name}:</span>{" "}
                {check.message}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </motion.section>

  );
}
