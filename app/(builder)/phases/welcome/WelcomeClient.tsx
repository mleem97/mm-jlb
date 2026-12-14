"use client";

import { SavedStateDialog } from "@/components/features/SavedStateDialog";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import { Progress } from "@/components/ui/progress";
import { Loader2 } from "lucide-react";
import { m as motion } from "motion/react";
import { ImportOptions } from "./ImportOptions";
import { useWelcomeImport } from "./useWelcomeImport";

export default function WelcomeClient() {
  const { state, startNew, continueDraft, importFile } = useWelcomeImport();
  return <>
    <SavedStateDialog onContinue={continueDraft} onNewStart={startNew} />
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="min-h-screen bg-background" aria-busy={state.busy}>
      <SiteHeader />
      <section className="pt-28 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold tracking-tight">Willkommen & Auswahl</motion.h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-4 text-muted-foreground text-lg">Starte ein neues Projekt oder importiere vorhandene Daten.</motion.p>
          {state.busy && <div className="mt-6 max-w-md mx-auto space-y-2" role="status" aria-live="polite">
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /><span>{state.label}</span></div>
            <Progress value={state.progress} className="h-2" aria-label={state.label} />
          </div>}
        </div>
      </section>
      <ImportOptions busy={state.busy} onNew={startNew} onImport={(kind, file) => { void importFile(kind, file); }} />
      <SiteFooter />
    </motion.main>
  </>;
}
