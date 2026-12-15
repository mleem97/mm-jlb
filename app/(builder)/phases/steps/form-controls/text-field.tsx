"use client";

import type { FieldValues, FieldPath, UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface TextFieldProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: FieldPath<T>;
  label: string;
  id?: string;
  placeholder?: string;
  required?: boolean;
  rows?: number;
  note?: string;
}

export function TextField<T extends FieldValues>({ form, name, label, id = name,
  placeholder, required, rows, note }: TextFieldProps<T>) {
  const { error } = form.getFieldState(name, form.formState);
  const inputProps = {
    id, placeholder, ...form.register(name),
    className: error ? "border-destructive" : "",
    "aria-required": required,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : note ? `${id}-note` : undefined,
  };
  return (
    <div>
      <Label htmlFor={id}>{label}{required ? " *" : ""}</Label>
      {rows ? <Textarea {...inputProps} rows={rows} /> : <Input {...inputProps} />}
      {error && <p id={`${id}-error`} className="text-xs text-destructive mt-1">{error.message}</p>}
      {note && <p id={`${id}-note`} className="text-xs text-muted-foreground mt-1">{note}</p>}
    </div>
  );
}
