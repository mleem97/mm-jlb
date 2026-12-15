import { Card } from "@/components/ui/card";
import { calculateStats } from "@/lib/utils/trackerStats";
import type { TrackerEntry } from "@/types/exportConfig";
import { Briefcase, FileText, MessageSquare, TrendingUp } from "lucide-react";
import { m as motion } from "motion/react";

export function DashboardStats({ entries }: { entries: TrackerEntry[]; }) {
  const stats = calculateStats(entries);
  const cards = [
    { label: "Gesamt", value: stats.total, icon: Briefcase, color: "text-indigo-500" },
    { label: "Offen", value: stats.open, icon: FileText, color: "text-blue-500" },
    { label: "Antworten", value: stats.responses, icon: MessageSquare, color: "text-yellow-500" },
    { label: "Erfolgsquote", value: `${stats.successRate}%`, icon: TrendingUp, color: "text-green-500" },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ label, value, icon: Icon, color }, index) => (
        <motion.div key={label} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: index * 0.05, duration: 0.3 }}>
          <Card className="p-4 flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-muted">
              <Icon className={`h-5 w-5 ${color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold">{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
