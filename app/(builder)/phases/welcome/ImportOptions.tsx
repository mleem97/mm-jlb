import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Upload } from "lucide-react";
import { m as motion } from "motion/react";
import type { ReactNode } from "react";
import { FaLinkedin } from "react-icons/fa6";
import { SiXing } from "react-icons/si";
import { ImportFileButton } from "./ImportFileButton";
import type { ImportKind } from "./readImportFile";

function ImportCard({ letter, title, description, delay, children }: { letter: string; title: string; description: string; delay: number; children: ReactNode; }) {
  return <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}>
    <Card className="border-border/50 h-full"><CardContent className="relative p-6 pl-16 space-y-4">
      <span className="absolute left-4 top-6 text-4xl font-bold text-muted-foreground/20" aria-hidden>{letter}</span>
      <h2 className="text-lg font-semibold">{title}</h2><p className="text-sm text-muted-foreground">{description}</p>{children}
    </CardContent></Card>
  </motion.div>;
}

export function ImportOptions({ busy, onNew, onImport }: { busy: boolean; onNew: () => void; onImport: (kind: ImportKind, file: File) => void; }) {
  return <section className="pb-16 px-4 sm:px-6 lg:px-8">
    <div className="max-w-5xl mx-auto grid gap-4 sm:grid-cols-2">
      <ImportCard letter="A" title="Neu beginnen" description="Leeres Projekt starten und alle Daten Schritt für Schritt erfassen." delay={0.1}>
        <Button onClick={onNew} disabled={busy} className="bg-indigo-600 hover:bg-indigo-700">Neu starten</Button>
      </ImportCard>
      <ImportCard letter="B" title="JSON/ZIP importieren" description="Export aus der App (JSON/ZIP) importieren und fortsetzen." delay={0.15}>
        <ImportFileButton label="JSON oder ZIP auswählen" accept="application/json,.json,application/zip,.zip" disabled={busy} onFile={(file) => { onImport("application", file); }} className="gap-2"><Upload className="h-4 w-4" />Datei auswählen</ImportFileButton>
      </ImportCard>
      <ImportCard letter="C" title="LinkedIn / XING importieren" description="ZIP-Export mit CSV-Dateien von LinkedIn oder ZIP/CSV-Export von XING importieren." delay={0.2}>
        <div className="flex flex-wrap gap-3">
          <ImportFileButton label="LinkedIn-Export auswählen" accept=".zip,application/zip" disabled={busy} onFile={(file) => { onImport("linkedin", file); }} className="justify-start gap-2 bg-[#0A66C2] text-white hover:bg-[#0A66C2]/90"><FaLinkedin size={20} aria-hidden />LinkedIn CSV</ImportFileButton>
          <ImportFileButton label="XING-Export auswählen" accept=".zip,.csv,application/zip,text/csv" disabled={busy} onFile={(file) => { onImport("xing", file); }} className="justify-start gap-2 bg-[#006567] text-white hover:bg-[#006567]/90"><SiXing size={20} aria-hidden />XING CSV</ImportFileButton>
        </div>
      </ImportCard>
      <ImportCard letter="D" title="PDF-Lebenslauf übernehmen" description="PDF lokal als Anhang speichern. Die Lebenslaufdaten kannst du anschließend manuell übernehmen und prüfen." delay={0.25}>
        <ImportFileButton label="PDF-Lebenslauf auswählen" accept="application/pdf,.pdf" disabled={busy} onFile={(file) => { onImport("pdf", file); }} className="gap-2"><FileText className="h-4 w-4" />PDF auswählen</ImportFileButton>
      </ImportCard>
    </div>
  </section>;
}
