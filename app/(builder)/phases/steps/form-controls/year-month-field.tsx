"use client";

import { updateYearMonth } from "./date-model";

import { Label } from "@/components/ui/label";
import { MONTHS, YEARS, selectClassName } from "./date-options";


interface YearMonthFieldProps {
  name: string;
  label: string;
  value: string | undefined;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

export function YearMonthField({ name, label, value, onChange, error, required, disabled }: YearMonthFieldProps) {
  const month = value?.slice(5, 7) ?? "";
  const year = value?.slice(0, 4) ?? "";
  const errorId = error ? `${name}-error` : undefined;
  return (
    <div>
      <Label htmlFor={`${name}-month`}>{label}{required ? " *" : ""}</Label>
      <div className="grid grid-cols-2 gap-2 mt-1">
        <select id={`${name}-month`} aria-label={`${label}: Monat`} aria-describedby={errorId} aria-invalid={Boolean(error)}
          disabled={disabled} className={selectClassName} value={month}
          onChange={(event) => { onChange(updateYearMonth(value, "month", event.currentTarget.value)); }}>
          <option value="">Monat</option>
          {MONTHS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
        <select id={`${name}-year`} aria-label={`${label}: Jahr`} aria-describedby={errorId} aria-invalid={Boolean(error)}
          disabled={disabled} className={selectClassName} value={year}
          onChange={(event) => { onChange(updateYearMonth(value, "year", event.currentTarget.value)); }}>
          <option value="">Jahr</option>
          {YEARS.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </div>
      {error ? <p id={errorId} className="text-xs text-destructive mt-1">{error}</p> : null}
    </div>
  );
}
