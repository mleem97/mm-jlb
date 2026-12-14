import type { BaseSyntheticEvent } from "react";
import { toast } from "sonner";

/** React event handlers cannot observe a rejected resolver or async form submission. */
export function submitForm(handler: (event?: BaseSyntheticEvent) => Promise<void>) {
  return (event: BaseSyntheticEvent): void => {
    void handler(event).catch(() => {
      toast.error("Das Formular konnte nicht gespeichert werden. Bitte erneut versuchen.");
    });
  };
}
