"use client";

import {
  Trash2
} from "lucide-react";
import { m as motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useTranslations } from "@/i18n/client";
import { useApplicationStore } from "@/store/applicationStore";

import { TRACKER_STATUS_OPTIONS, getTrackerStatus } from "./trackerStatus";

export function ExportTrackerSection() {
  const t = useTranslations("step9");
  const tc = useTranslations("common");
  const { trackerEntries, updateTrackerEntry, removeTrackerEntry } = useApplicationStore();
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
    >
      <h2 className="text-lg font-semibold mb-4">{t("tracker")}</h2>

      {trackerEntries.length === 0 ? (
        <Card className="p-6">
          <p className="text-sm text-muted-foreground text-center">
            {t("trackerEmpty")}
          </p>
        </Card>
      ) : (
        <Card className="divide-y overflow-hidden">
          {trackerEntries.map((entry) => (
            <div
              key={entry.id}
              className="p-4 flex items-center justify-between gap-4"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{entry.companyName}</p>
                <p className="text-xs text-muted-foreground truncate">{entry.jobTitle}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(entry.appliedAt).toLocaleDateString("de-DE")}
                  {entry.exportFormat && (
                    <span className="ml-2 uppercase text-[10px] font-mono">
                      {entry.exportFormat}
                    </span>
                  )}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  aria-label={t("tracker")}
                  value={getTrackerStatus(entry.status).value}
                  onChange={(e) => {
                    const option = TRACKER_STATUS_OPTIONS.find((item) => item.value === e.target.value);
                    if (option) updateTrackerEntry(entry.id, { status: option.value });
                  }}
                  className={`text-xs font-medium rounded-full px-2.5 py-1 border-0 cursor-pointer ${getTrackerStatus(entry.status).color}`}
                >
                  {TRACKER_STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {t(option.labelKey)}
                    </option>
                  ))}
                </select>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  aria-label={tc("delete")}
                  onClick={() => { removeTrackerEntry(entry.id); }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </Card>
      )}
    </motion.section>

  );
}
