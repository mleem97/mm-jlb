"use client";

import { ChevronRight } from "lucide-react";
import { m as motion } from "motion/react";
import { Button } from "@/components/ui/button";
import type { ManualLetterFormProps } from "./coverLetterFormTypes";
import { ManualLetterFields } from "./ManualLetterFields";
import { ManualLetterCounter } from "./ManualLetterCounter";

export function ManualLetterForm(props: ManualLetterFormProps) {
  const { tc, handleSaveManual } = props;
  return (
    <motion.div
      key="manual"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      <ManualLetterFields {...props} />
      <ManualLetterCounter {...props} />
      <div className="flex justify-end pt-2">
        <Button type="button" onClick={handleSaveManual} className="gap-2">
          {tc("saveAndContinue")}
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}
