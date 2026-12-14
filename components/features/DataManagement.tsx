"use client";

import { useState, type MouseEvent } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useApplicationStore } from "@/store/applicationStore";
import { applicationDb } from "@/lib/db/applicationDb";
import { clearApplicationLocalStorage } from "@/lib/utils/browserStorage";
import { useTranslations } from "@/i18n/client";

export function DataManagement() {
  const t = useTranslations("data");
  const [confirmText, setConfirmText] = useState("");
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const resetApplication = useApplicationStore((s) => s.resetApplication);

  const handleDelete = async (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    if (isDeleting || confirmText !== t("deleteConfirmInput")) return;
    setIsDeleting(true);
    let failed = false;

    // Reset first so a pending autosave cannot write the old profile back.
    try {
      resetApplication();
    } catch {
      failed = true;
    }

    try {
      await applicationDb.transaction("rw", applicationDb.applications, applicationDb.attachments, async () => {
        await applicationDb.applications.clear();
        await applicationDb.attachments.clear();
      });
    } catch {
      failed = true;
    }

    // Still remove credentials when IndexedDB fails; report incomplete deletion.
    try {
      clearApplicationLocalStorage(localStorage);
    } catch {
      failed = true;
    }

    setIsDeleting(false);
    if (failed) {
      toast.error(t("deleteFailed"));
      return;
    }

    setOpen(false);
    setConfirmText("");
    toast.success(t("deleted"));

    // Redirect to intro
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- A full reload drops in-memory API/SMTP credentials after deletion.
    window.location.href = "/intro";
  };

  return (
    <AlertDialog open={open} onOpenChange={(nextOpen) => {
      if (isDeleting) return;
      setOpen(nextOpen);
      if (!nextOpen) setConfirmText("");
    }}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" className="gap-2">
          <Trash2 className="h-4 w-4" />
          {t("deleteAll")}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("deleteTitle")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t("deleteDescription")}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="py-4">
          <label
            htmlFor="confirm-delete"
            className="text-sm text-muted-foreground"
          >
            {t("deleteConfirmLabel")}
          </label>
          <Input
            id="confirm-delete"
            value={confirmText}
            disabled={isDeleting}
            onChange={(e) => { setConfirmText(e.target.value); }}
            placeholder={t("deleteConfirmInput")}
            className="mt-2"
          />
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting} onClick={() => { setConfirmText(""); }}>
            {t("cancel")}
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={isDeleting || confirmText !== t("deleteConfirmInput")}
            onClick={(event) => { void handleDelete(event); }}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90 disabled:opacity-50"
          >
            {isDeleting ? t("deleting") : t("deleteFinal")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
