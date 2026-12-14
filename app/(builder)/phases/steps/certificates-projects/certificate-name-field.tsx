"use client";

import { useId, useMemo, useState, type KeyboardEvent } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { certificateSuggestions } from "@/lib/data/certificateSuggestions";
import type { CertificateFormData } from "@/lib/schemas/certificateProjectFormSchema";
import { useTranslations } from "@/i18n/client";

type Suggestion = typeof certificateSuggestions[number];

function useCertificateSuggestions(form: UseFormReturn<CertificateFormData>) {
  const name = useWatch({ control: form.control, name: "name" });
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(-1);
  const suggestions = useMemo(() => name.trim().length < 2 ? [] : certificateSuggestions
    .filter((certificate) => certificate.name.toLowerCase().includes(name.toLowerCase())).slice(0, 8), [name]);
  function choose(certificate: Suggestion) {
    form.setValue("name", certificate.name, { shouldDirty: true, shouldValidate: true });
    form.setValue("issuingOrganization", certificate.issuer, { shouldDirty: true, shouldValidate: true });
    setOpen(false);
    setIndex(-1);
  }
  function change(value: string) {
    form.setValue("name", value, { shouldDirty: true, shouldValidate: true });
    setOpen(true);
    setIndex(-1);
  }
  function keyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || !open || suggestions.length === 0) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setIndex((previous) => (previous + direction + suggestions.length) % suggestions.length);
    } else if (event.key === "Escape") setOpen(false);
    else if (event.key === "Enter" && index >= 0) {
      const selected = suggestions.at(index);
      if (selected) { event.preventDefault(); choose(selected); }
    }
  }
  return { suggestions, open: open && suggestions.length > 0, index, setOpen, choose, change, keyDown };
}

function CertificateSuggestions({ state, id }: { state: ReturnType<typeof useCertificateSuggestions>; id: string }) {
  if (!state.open) return null;
  return (
    <div id={id} role="listbox" aria-label="Zertifikat-Vorschläge"
      className="absolute z-50 mt-1 w-full bg-background border border-input rounded-md shadow-lg max-h-48 overflow-auto">
      {state.suggestions.map((certificate, index) => (
        <button key={certificate.name} id={`${id}-${index}`} type="button" role="option" tabIndex={-1}
          aria-selected={state.index === index}
          onMouseDown={(event) => { event.preventDefault(); }}
          onClick={() => { state.choose(certificate); }}
          className={`w-full text-left px-3 py-2 text-sm hover:bg-muted transition-colors ${state.index === index ? "bg-muted" : ""}`}>
          <span className="font-medium">{certificate.name}</span>
          <span className="text-xs text-muted-foreground ml-2">{certificate.issuer}</span>
        </button>
      ))}
    </div>
  );
}

export function CertificateNameField({ form }: { form: UseFormReturn<CertificateFormData> }) {
  const t = useTranslations("step5");
  const state = useCertificateSuggestions(form);
  const listId = useId();
  const registration = form.register("name");
  const error = form.formState.errors.name;
  return (
    <div className="relative">
      <Label htmlFor="cert-name">{t("certName")} *</Label>
      <Input id="cert-name" {...registration} role="combobox" aria-autocomplete="list"
        aria-expanded={state.open} aria-controls={listId}
        aria-activedescendant={state.open && state.index >= 0 ? `${listId}-${state.index}` : undefined}
        aria-invalid={Boolean(error)} aria-describedby={error ? "cert-name-error" : undefined}
        onChange={(event) => { state.change(event.target.value); }}
        onFocus={() => { state.setOpen(true); }} onKeyDown={state.keyDown}
        onBlur={(event) => { void registration.onBlur(event); state.setOpen(false); }}
        placeholder="AWS Solutions Architect" className={error ? "border-destructive" : ""} autoComplete="off" />
      <CertificateSuggestions state={state} id={listId} />
      {error && <p id="cert-name-error" className="text-xs text-destructive mt-1">{error.message}</p>}
    </div>
  );
}
