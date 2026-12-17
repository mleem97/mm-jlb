import { Archive, CheckCircle2, Database, FileText } from "lucide-react";
import { m as motion } from "motion/react";
import type { useTranslations } from "@/i18n/client";
import type { ApplicationStore } from "@/store/types";
import type { ExportFormat } from "@/types/exportConfig";

type Props = Pick<ApplicationStore, "exportConfig" | "setExportConfig"> & { t: ReturnType<typeof useTranslations> };
const FORMAT_OPTIONS = [
  { value: "pdf", label: "pdf", description: "pdfDescription", icon: FileText },
  { value: "zip", label: "zip", description: "zipDescription", icon: Archive },
  { value: "json", label: "json", description: "jsonDescription", icon: Database },
] as const;

function ExportFormatCard({ value, label, description, icon: Icon, selected, onSelect }: {
  value: ExportFormat;
  label: string;
  description: string;
  icon: typeof FileText;
  selected: boolean;
  onSelect: (value: ExportFormat) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => { onSelect(value); }}
      className={`
                  relative flex flex-col items-center gap-3 rounded-xl border-2 p-6
                  transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-200 cursor-pointer text-center
                  ${selected
                ? "border-primary bg-primary/5 shadow-md"
                : "border-muted hover:border-primary/40 hover:bg-muted/50"
              }
                `}
    >
      <Icon className={`h-8 w-8 ${selected ? "text-primary" : "text-muted-foreground"}`} />
      <div>
        <p className="font-medium">{label}</p>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </div>
      {selected && (
        <motion.div
          layoutId="format-indicator"
          className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary flex items-center justify-center"
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
        </motion.div>
      )}
    </button>
  );
}

export function ExportFormatChoices({ t, exportConfig, setExportConfig }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {FORMAT_OPTIONS.map((option) => (
        <ExportFormatCard
          key={option.value}
          value={option.value}
          icon={option.icon}
          label={t(option.label)}
          description={t(option.description)}
          selected={exportConfig.format === option.value}
          onSelect={(format) => { setExportConfig({ format }); }}
        />
      ))}
    </div>
  );
}
