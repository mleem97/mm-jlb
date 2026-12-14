"use client";

import { useState, useSyncExternalStore } from "react";
import { ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTranslations } from "@/i18n/client";

const STORAGE_KEY = "jlb-privacy-accepted";
const CHANGE_EVENT = "jlb:privacy:change";

function getNoticeVisibility(): boolean {
  try {
    return !window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Visitors can still read and dismiss the notice without persistent storage.
    return true;
  }
}

function getServerNoticeVisibility(): boolean {
  // Check browser preferences after hydration, keeping the initial markup stable.
  return false;
}

function subscribeToPrivacyPreference(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function PrivacyNotice() {
  const t = useTranslations("privacy");
  const [dismissed, setDismissed] = useState(false);
  const visible = useSyncExternalStore(
    subscribeToPrivacyPreference,
    getNoticeVisibility,
    getServerNoticeVisibility,
  );

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Dismiss for this page even if the preference cannot be saved.
    }
    setDismissed(true);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  if (!visible || dismissed) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-title"
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 backdrop-blur-sm"
    >
      <div className="mx-4 w-full max-w-md rounded-lg border border-border bg-card p-6 shadow-xl">
        <div className="mb-4 flex items-center gap-3">
          <ShieldCheck className="h-6 w-6 text-primary" />
          <h2 id="privacy-title" className="text-lg font-semibold">
            {t("title")}
          </h2>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          {t("notice")}
        </p>

        <div className="mb-6">
          <Badge variant="secondary" className="gap-1.5">
            <ShieldCheck className="h-3 w-3" />
            {t("badge")}
          </Badge>
        </div>

        <Button onClick={accept} className="w-full">
          {t("accept")}
        </Button>
      </div>
    </div>
  );
}
