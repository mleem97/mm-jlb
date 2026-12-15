import { z } from "zod";
import type { PersonalData } from "@/types/application";

const optionalUrl = z.string().url("Bitte eine gültige URL angeben").optional().or(z.literal(""));

export const personalDataSchema = z.object({
  firstName: z
    .string()
    .min(2, "Mindestens 2 Zeichen")
    .regex(/^[a-zA-ZäöüÄÖÜß\s-]+$/, "Nur Buchstaben"),
  lastName: z
    .string()
    .min(2, "Mindestens 2 Zeichen")
    .regex(/^[a-zA-ZäöüÄÖÜß\s-]+$/, "Nur Buchstaben"),
  email: z.string().email("Gültige E-Mail-Adresse erforderlich"),
  phone: z
    .string()
    .regex(/^\+?[0-9\s\-()]{7,20}$/, "Gültige Telefonnummer (international erlaubt)"),
  street: z.string().min(5, "Straße und Hausnummer angeben"),
  zip: z.string().regex(/^\d{5}$/, "Gültige 5-stellige PLZ"),
  city: z.string().min(2, "Stadt angeben"),
  country: z.string().min(2, "Land angeben"),
  birthDate: z.string().optional(),
  birthPlace: z.string().optional(),
  nationality: z.string().optional(),
  linkedInUrl: optionalUrl,
  portfolioUrl: optionalUrl,
});

export type PersonalDataForm = z.infer<typeof personalDataSchema>;

// ─── Context-sensitive help tips ─────────────────────────────
const fieldHelpTips: Record<string, { title: string; tip: string }> = {
  firstName: {
    title: "Vorname",
    tip: "Verwende deinen offiziellen Vornamen, wie er in deinem Ausweis steht.",
  },
  lastName: {
    title: "Nachname",
    tip: "Dein Familienname. Doppelnamen mit Bindestrich sind erlaubt.",
  },
  email: {
    title: "E-Mail-Adresse",
    tip: "Nutze eine seriöse Adresse (z.\u00a0B. vorname.nachname@...). Vermeide Spaß-Adressen.",
  },
  phone: {
    title: "Telefonnummer",
    tip: "Internationale Formate sind erlaubt, z.\u00a0B. +49\u00a0170\u00a01234567 oder +1\u00a0555\u00a0123-4567.",
  },
  street: {
    title: "Straße & Hausnummer",
    tip: "Vollständige Adresse angeben, z.B. „Musterstraße 42a",
  },
  zip: {
    title: "Postleitzahl",
    tip: "Gib die 5-stellige PLZ deines Wohnorts ein.",
  },
  city: {
    title: "Stadt",
    tip: "Dein aktueller Wohnort. Wird im Anschreiben und Lebenslauf verwendet.",
  },
  country: {
    title: "Land",
    tip: "Wähle dein Wohnsitzland aus. Standard ist Deutschland.",
  },
  birthDate: {
    title: "Geburtsdatum",
    tip: "In Deutschland noch üblich, aber nicht gesetzlich vorgeschrieben.",
  },
  birthPlace: {
    title: "Geburtsort",
    tip: "Optional — kann im Lebenslauf erscheinen.",
  },
  nationality: {
    title: "Staatsangehörigkeit",
    tip: "Optional. Kann bei internationalen Bewerbungen relevant sein.",
  },
  linkedInUrl: {
    title: "LinkedIn URL",
    tip: "Dein öffentliches LinkedIn-Profil. Achte darauf, dass es aktuell ist.",
  },
  portfolioUrl: {
    title: "Portfolio URL",
    tip: "Link zu deiner Website oder Portfolio. Besonders für kreative und digitale Berufe empfohlen.",
  },
  default: {
    title: "Warum brauchen wir diese Daten?",
    tip: "Diese Informationen erscheinen auf deinem Anschreiben und Lebenslauf.",
  },
};


const helpByField = new Map(Object.entries(fieldHelpTips));

export function getPersonalFieldHelp(field: string) {
  return helpByField.get(field) ?? fieldHelpTips.default;
}

/** An empty optional input is omitted deliberately, rather than treated as null. */
export function optionalPersonalValue(value: string | undefined) {
  return value === "" ? undefined : value;
}

export function getPersonalFormDefaults(personalData: PersonalData): PersonalDataForm {
  return {
    firstName: personalData.firstName, lastName: personalData.lastName,
    email: personalData.email, phone: personalData.phone,
    street: personalData.address.street, zip: personalData.address.zip,
    city: personalData.address.city,
    country: personalData.address.country === "" ? "Deutschland" : personalData.address.country,
    birthDate: personalData.birthDate ?? "", birthPlace: personalData.birthPlace ?? "",
    nationality: personalData.nationality ?? "", linkedInUrl: personalData.linkedInUrl ?? "",
    portfolioUrl: personalData.portfolioUrl ?? "",
  };
}

export function toPersonalData(data: PersonalDataForm): Partial<PersonalData> {
  return {
    firstName: data.firstName, lastName: data.lastName,
    email: data.email, phone: data.phone,
    address: { street: data.street, zip: data.zip, city: data.city, country: data.country },
    birthDate: optionalPersonalValue(data.birthDate),
    birthPlace: optionalPersonalValue(data.birthPlace),
    nationality: optionalPersonalValue(data.nationality),
    linkedInUrl: optionalPersonalValue(data.linkedInUrl),
    portfolioUrl: optionalPersonalValue(data.portfolioUrl),
  };
}

export function getPersonalProgress(values: Partial<PersonalDataForm>) {
  const requiredValues = [values.firstName, values.lastName, values.email, values.phone,
    values.street, values.zip, values.city, values.country];
  return {
    filled: requiredValues.filter((value) => typeof value === "string" && value.trim().length > 0).length,
    total: requiredValues.length,
  };
}
