import { Button } from "@/components/ui/button";
import { ArrowUpDown, Filter, Plus } from "lucide-react";
import { TRACKER_STATUS_OPTIONS } from "../phases/steps/export/trackerStatus";
import type { EntrySort, SortField, StatusFilter } from "./filterEntries";

interface Props {
  status: StatusFilter;
  sort: EntrySort;
  onStatus: (value: StatusFilter) => void;
  onSort: (field: SortField) => void;
  onNew: () => void;
}

export function DashboardFilters({ status, sort, onStatus, onSort, onNew }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <select value={status} aria-label="Nach Status filtern" onChange={(event) => {
          const selected = TRACKER_STATUS_OPTIONS.find((option) => option.value === event.target.value);
          onStatus(selected?.value ?? "alle");
        }} className="h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <option value="alle">Alle Status</option>
          {TRACKER_STATUS_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </div>
      <div className="flex gap-1">
        <Button variant={sort.field === "date" ? "secondary" : "ghost"} size="sm" onClick={() => { onSort("date"); }} className="gap-1 text-xs" aria-label={`Nach Datum sortieren${sort.field === "date" ? `, ${sort.direction === "asc" ? "aufsteigend" : "absteigend"}` : ""}`}>
          <ArrowUpDown className="h-3 w-3" />Datum
        </Button>
        <Button variant={sort.field === "company" ? "secondary" : "ghost"} size="sm" onClick={() => { onSort("company"); }} className="gap-1 text-xs" aria-label={`Nach Firma sortieren${sort.field === "company" ? `, ${sort.direction === "asc" ? "aufsteigend" : "absteigend"}` : ""}`}>
          <ArrowUpDown className="h-3 w-3" />Firma
        </Button>
      </div>
      <div className="ml-auto">
        <Button variant="outline" size="sm" onClick={onNew} className="gap-1.5"><Plus className="h-3.5 w-3.5" />Neue Bewerbung</Button>
      </div>
    </div>
  );
}
