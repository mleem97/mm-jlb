import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useApplicationStore } from "@/store/applicationStore";
import type { TrackerEntry } from "@/types/exportConfig";
import { CheckCircle2, XCircle } from "lucide-react";
import { AnimatePresence, m as motion } from "motion/react";
import { useId, useState, type Ref } from "react";
import { toast } from "sonner";
import { getTrackerStatus } from "../phases/steps/export/trackerStatus";
import { formatEntryDate } from "./filterEntries";
import { TrackerEntryActions } from "./TrackerEntryActions";

export function TrackerEntryCard({ entry, ref }: { entry: TrackerEntry; ref?: Ref<HTMLDivElement>; }) {
  const updateEntry = useApplicationStore((state) => state.updateTrackerEntry);
  const removeEntry = useApplicationStore((state) => state.removeTrackerEntry);
  const [noteDraft, setNoteDraft] = useState<string | null>(null);
  const noteId = useId();
  const status = getTrackerStatus(entry.status);
  function saveNote() {
    if (noteDraft === null) return;
    updateEntry(entry.id, { notes: noteDraft });
    setNoteDraft(null);
    toast.success("Notiz gespeichert");
  }
  return (
    <motion.div ref={ref} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.2 }}>
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex-1 min-w-0 space-y-0.5"><p className="font-medium truncate">{entry.companyName}</p><p className="text-sm text-muted-foreground truncate">{entry.jobTitle}</p></div>
          <div className="text-sm text-muted-foreground shrink-0">{formatEntryDate(entry.appliedAt)}</div>
          <Badge variant="secondary" className={`shrink-0 ${status.color}`}>
            {entry.status === "zusage" && <CheckCircle2 className="h-3 w-3 mr-1" />}
            {entry.status === "absage" && <XCircle className="h-3 w-3 mr-1" />}{status.label}
          </Badge>
          <TrackerEntryActions company={entry.companyName} noteOpen={noteDraft !== null} noteId={noteId} onToggleNote={() => { setNoteDraft(noteDraft === null ? (entry.notes ?? "") : null); }} onDelete={() => {
            removeEntry(entry.id);
            toast.success("Bewerbung gelöscht");
          }} />
        </div>
        <AnimatePresence>
          {noteDraft !== null && (
            <motion.div id={noteId} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }}>
              <div className="pt-3 mt-3 border-t space-y-2">
                <Textarea aria-label={`Notiz zur Bewerbung bei ${entry.companyName}`} value={noteDraft} onChange={(event) => { setNoteDraft(event.target.value); }} placeholder="Notiz zur Bewerbung..." rows={3} className="text-sm" />
                <div className="flex justify-end gap-2"><Button variant="ghost" size="sm" onClick={() => { setNoteDraft(null); }}>Abbrechen</Button><Button size="sm" onClick={saveNote}>Speichern</Button></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}
