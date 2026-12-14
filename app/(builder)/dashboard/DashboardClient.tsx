"use client";

import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import { useApplicationStore } from "@/store/applicationStore";
import { AnimatePresence, m as motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { getTrackerStatus } from "../phases/steps/export/trackerStatus";
import { DashboardFilters } from "./DashboardFilters";
import { DashboardStats } from "./DashboardStats";
import { EmptyDashboard } from "./EmptyDashboard";
import { TrackerEntryCard } from "./TrackerEntryCard";
import { filterAndSortEntries, type EntrySort, type SortField, type StatusFilter } from "./filterEntries";

export default function DashboardClient() {
  const router = useRouter();
  const entries = useApplicationStore((state) => state.trackerEntries);
  const [status, setStatus] = useState<StatusFilter>("alle");
  const [sort, setSort] = useState<EntrySort>({ field: "date", direction: "desc" });
  const filtered = useMemo(() => filterAndSortEntries(entries, status, sort), [entries, status, sort]);
  function toggleSort(field: SortField) {
    setSort((previous) => ({ field, direction: previous.field === field && previous.direction === "desc" ? "asc" : "desc" }));
  }
  function startNew() { router.push("/intro"); }
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <section className="pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        {entries.length === 0 ? <EmptyDashboard onNew={startNew} /> : (
          <div className="max-w-5xl mx-auto space-y-8">
            <motion.div initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="space-y-1">
              <h1 className="text-2xl font-bold">Bewerbungsübersicht</h1>
              <p className="text-sm text-muted-foreground">Alle deine Bewerbungen auf einen Blick</p>
            </motion.div>
            <DashboardStats entries={entries} />
            <DashboardFilters status={status} sort={sort} onStatus={setStatus} onSort={toggleSort} onNew={startNew} />
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">{filtered.map((entry) => <TrackerEntryCard key={entry.id} entry={entry} />)}</AnimatePresence>
              {filtered.length === 0 && <div className="text-center py-8 text-sm text-muted-foreground">Keine Bewerbungen mit dem Status &ldquo;{status === "alle" ? "" : getTrackerStatus(status).label}&rdquo; gefunden.</div>}
            </div>
          </div>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
