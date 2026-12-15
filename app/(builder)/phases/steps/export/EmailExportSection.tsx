"use client";

import {
  ChevronDown,
  ChevronUp,
  Mail
} from "lucide-react";
import { AnimatePresence, m as motion } from "motion/react";
import { useId, useState } from "react";

import { EmailComposer } from "@/components/features/EmailComposer";
import { Card } from "@/components/ui/card";
import { useTranslations } from "@/i18n/client";

export function EmailExportSection() {
  const t = useTranslations("step9");
  const [emailExpanded, setEmailExpanded] = useState(false);
  const contentId = useId();
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
    >
      <button
        type="button"
        onClick={() => { setEmailExpanded(!emailExpanded); }}
        aria-expanded={emailExpanded}
        aria-controls={contentId}
        className="flex items-center justify-between w-full text-left"
      >
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Mail className="h-5 w-5" />
          {t("sendByEmail")}
        </h2>
        {emailExpanded ? (
          <ChevronUp className="h-5 w-5 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-5 w-5 text-muted-foreground" />
        )}
      </button>

      <AnimatePresence>
        {emailExpanded && (
          <motion.div
            id={contentId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="p-6 mt-4">
              <EmailComposer />
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>

  );
}
