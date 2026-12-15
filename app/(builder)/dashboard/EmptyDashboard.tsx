import { Button } from "@/components/ui/button";
import { Inbox, Plus } from "lucide-react";
import { m as motion } from "motion/react";

export function EmptyDashboard({ onNew }: { onNew: () => void; }) {
  return (
    <div className="max-w-2xl mx-auto text-center space-y-6">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }} className="flex justify-center">
        <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center"><Inbox className="w-12 h-12 text-muted-foreground" /></div>
      </motion.div>
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 0.5 }} className="space-y-2">
        <h1 className="text-2xl font-bold">Noch keine Bewerbungen</h1>
        <p className="text-muted-foreground">Erstelle deine erste Bewerbung und sie erscheint hier in deiner Übersicht.</p>
      </motion.div>
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }}>
        <Button onClick={onNew} size="lg" className="gap-2"><Plus className="h-4 w-4" />Erste Bewerbung starten</Button>
      </motion.div>
    </div>
  );
}
