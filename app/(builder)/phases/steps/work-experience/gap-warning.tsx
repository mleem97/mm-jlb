"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { m as motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { formatGapDuration, formatYearMonth, type GapInfo } from "@/lib/utils/gapDetection";
import { GAP_EXPLANATION_PRESETS } from "./constants";
import { getGapKey } from "./model";

// ─── Gap Warning ──────────────────────────────────────────
export function GapWarning({
  gap,
  onExplain,
}: {
  gap: GapInfo;
  onExplain: (gapKey: string, type: GapInfo["explanationType"], text?: string) => void;
}) {
  const [showExplain, setShowExplain] = useState(false);
  const [selectedType, setSelectedType] = useState<GapInfo["explanationType"]>(
    gap.explanationType
  );
  const [customText, setCustomText] = useState(gap.explanation ?? "");
  const gapKey = getGapKey(gap);
  const isExplained = !!gap.explanationType;

  function saveExplanation() {
    if (selectedType) {
      onExplain(
        gapKey,
        selectedType,
        selectedType === "Sonstiges" ? customText : undefined
      );
      setShowExplain(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="mx-4"
    >
      <div
        className={`rounded-lg border-2 border-dashed p-3 text-sm ${
          isExplained
            ? "border-emerald-300 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950"
            : "border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-950"
        }`}
      >
        <GapSummary
          gap={gap}
          isExplained={isExplained}
          onToggle={() => {
            setShowExplain(!showExplain);
          }}
        />
        {showExplain && !isExplained && (
          <GapExplanationEditor
            selectedType={selectedType}
            customText={customText}
            onSelectType={setSelectedType}
            onChangeText={setCustomText}
            onSave={saveExplanation}
          />
        )}

        {isExplained && gap.explanation && (
          <p className="mt-1 text-xs text-emerald-700 dark:text-emerald-300">{gap.explanation}</p>
        )}
      </div>
    </motion.div>
  );
}

interface GapSummaryProps {
  gap: GapInfo;
  isExplained: boolean;
  onToggle: () => void;
}

function GapSummary({ gap, isExplained, onToggle }: GapSummaryProps) {
  return (
    <div className="flex items-center gap-2">
      {isExplained ? (
        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
      ) : (
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
      )}
      <span className={isExplained ? "text-emerald-800 dark:text-emerald-200" : "text-amber-800 dark:text-amber-200"}>
        Lücke: {formatGapDuration(gap.months)} ({formatYearMonth(gap.startDate)} — {formatYearMonth(gap.endDate)})
      </span>
      {isExplained && gap.explanationType && (
        <Badge variant="success" className="ml-auto">{gap.explanationType}</Badge>
      )}
      {!isExplained && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="ml-auto text-amber-700 hover:text-amber-900"
          onClick={onToggle}
        >
          Erklären
        </Button>
      )}
    </div>
  );
}

interface GapExplanationEditorProps {
  selectedType: GapInfo["explanationType"];
  customText: string;
  onSelectType: (type: GapInfo["explanationType"]) => void;
  onChangeText: (text: string) => void;
  onSave: () => void;
}

function GapExplanationEditor({
  selectedType,
  customText,
  onSelectType,
  onChangeText,
  onSave,
}: GapExplanationEditorProps) {
  return (
    <div className="mt-3 space-y-2">
      <div className="flex flex-wrap gap-2">
        {GAP_EXPLANATION_PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            aria-pressed={selectedType === preset}
            onClick={() => {
              onSelectType(preset);
            }}
            className={`px-3 py-1 text-xs rounded-full border transition-colors ${
              selectedType === preset
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background hover:bg-accent border-input"
            }`}
          >
            {preset}
          </button>
        ))}
      </div>
      {selectedType === "Sonstiges" && (
        <Input
          aria-label="Eigene Erklärung zur Lücke"
          placeholder="Eigene Erklärung eingeben..."
          value={customText}
          onChange={(e) => {
            onChangeText(e.target.value);
          }}
          className="text-sm"
        />
      )}
      <Button
        type="button"
        size="sm"
        disabled={!selectedType}
        onClick={onSave}
      >
        Speichern
      </Button>
    </div>
  );
}
