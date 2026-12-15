"use client";

import { m as motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { CompletionSummaryDetails, CompletionTimestamp } from "./CompletionSummaryDetails";
import { useCompletionSummary } from "./useCompletionSummary";

export function CompletionSummary() {
  const summary = useCompletionSummary();
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.0, duration: 0.5 }}
    >
      <Card className="p-6 space-y-4">
        <h2 className="text-lg font-semibold">{summary.t("summary")}</h2>
        <CompletionSummaryDetails {...summary} />
        <CompletionTimestamp t={summary.t} completionDate={summary.completionDate} />
      </Card>
    </motion.div>
  );
}
