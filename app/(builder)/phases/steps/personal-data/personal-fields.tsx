"use client";

import { useState, type InputHTMLAttributes } from "react";
import type { UseFormReturn } from "react-hook-form";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "@/i18n/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PersonalDataForm } from "./model";
import { PersonalPhoto } from "./personal-photo";

export interface PersonalFieldsProps {
  form: UseFormReturn<PersonalDataForm>;
  onFocus: (field: keyof PersonalDataForm) => void;
}

type PersonalFieldProps = PersonalFieldsProps & {
  name: keyof PersonalDataForm;
  label?: string;
  required?: boolean;
  type?: InputHTMLAttributes<HTMLInputElement>["type"];
  placeholder?: string;
  note?: string;
  maxLength?: number;
};

function PersonalField({ form, onFocus, name, label, required, type, placeholder, note, maxLength }: PersonalFieldProps) {
  const t = useTranslations("step1");
  const { error } = form.getFieldState(name, form.formState);
  return (
    <div>
      <Label htmlFor={name}>{label ?? t(name)}{required ? " *" : ""}</Label>
      <Input id={name} type={type} {...form.register(name)} placeholder={placeholder} maxLength={maxLength}
        onFocus={() => { onFocus(name); }} aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : note ? `${name}-note` : undefined}
        className={error ? "border-destructive" : ""} />
      {error ? <p id={`${name}-error`} className="text-xs text-destructive mt-1">{error.message}</p> : null}
      {note ? <p id={`${name}-note`} className="text-xs text-muted-foreground mt-1">{note}</p> : null}
    </div>
  );
}

export function RequiredPersonalFields(props: PersonalFieldsProps) {
  const t = useTranslations("step1");
  return (
    <>
      <div className="grid md:grid-cols-2 gap-4">
        <PersonalField {...props} name="firstName" placeholder="Max" required />
        <PersonalField {...props} name="lastName" placeholder="Mustermann" required />
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <PersonalField {...props} name="email" type="email" placeholder="max.mustermann@example.com" required
          note="Tipp: Verwende eine seriöse E-Mail-Adresse" />
        <PersonalField {...props} name="phone" type="tel" placeholder="+49 170 1234567" required />
      </div>
      <PersonalField {...props} name="street" placeholder="Musterstraße 42" required />
      <div className="grid md:grid-cols-2 gap-4">
        <PersonalField {...props} name="zip" placeholder="30159" maxLength={5} required />
        <PersonalField {...props} name="city" placeholder="Hannover" required />
      </div>
      <div>
        <Label htmlFor="country">{t("country")} *</Label>
        <select id="country" {...props.form.register("country")} onFocus={() => { props.onFocus("country"); }}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          {["Deutschland", "Österreich", "Schweiz", "Andere"].map((country) => <option key={country} value={country}>{country}</option>)}
        </select>
      </div>
    </>
  );
}

export function OptionalPersonalFields(props: PersonalFieldsProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t pt-6">
      <button type="button" onClick={() => { setOpen((value) => !value); }} aria-expanded={open} aria-controls="optional-personal-data"
        className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">
        <span>Weitere Angaben (optional)</span>
        <ChevronRight className={`size-4 transition-transform ${open ? "rotate-90" : ""}`} />
      </button>
      {open ? (
        <div id="optional-personal-data" className="mt-4 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <PersonalField {...props} name="birthDate" type="date" note="Optional, aber in DE noch üblich" />
            <PersonalField {...props} name="birthPlace" placeholder="Hannover" />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <PersonalField {...props} name="nationality" placeholder="Deutsch" />
            <PersonalField {...props} name="linkedInUrl" label="LinkedIn URL" type="url" placeholder="https://linkedin.com/in/..." />
          </div>
          <PersonalField {...props} name="portfolioUrl" label="Portfolio URL" type="url" placeholder="https://portfolio.example" note="Für digitale Berufe empfohlen" />
          <PersonalPhoto />
        </div>
      ) : null}
    </div>
  );
}
