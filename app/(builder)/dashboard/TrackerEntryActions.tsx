import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Pencil, StickyNote, Trash2 } from "lucide-react";
import Link from "next/link";

interface Props {
  company: string;
  noteOpen: boolean;
  noteId: string;
  onToggleNote: () => void;
  onDelete: () => void;
}

export function TrackerEntryActions({ company, noteOpen, noteId, onToggleNote, onDelete }: Props) {
  return (
    <div className="flex items-center gap-1 shrink-0">
      <Button variant="ghost" size="sm" asChild className="h-8 w-8 p-0">
        <Link href="/phases/persoenliche-daten" title="Aktuellen Entwurf öffnen" aria-label="Aktuellen Entwurf öffnen"><Pencil className="h-3.5 w-3.5" /></Link>
      </Button>
      <Button variant="ghost" size="sm" onClick={onToggleNote} className={`h-8 w-8 p-0 ${noteOpen ? "bg-muted" : ""}`} title="Notiz" aria-label={`Notiz zu ${company}`} aria-expanded={noteOpen} aria-controls={noteId}>
        <StickyNote className="h-3.5 w-3.5" />
      </Button>
      <AlertDialog>
        <AlertDialogTrigger asChild><Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive hover:text-destructive" title="Löschen" aria-label={`Bewerbung bei ${company} löschen`}><Trash2 className="h-3.5 w-3.5" /></Button></AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Bewerbung löschen?</AlertDialogTitle>
            <AlertDialogDescription>Der Eintrag für die Bewerbung bei <strong>{company}</strong> wird unwiderruflich gelöscht.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Abbrechen</AlertDialogCancel>
            <AlertDialogAction onClick={onDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Löschen</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
