"use client";

import { DropdownMenu } from "radix-ui";
import { Globe } from "lucide-react";
import { useLocale } from "@/i18n/client";
import type { Locale } from "@/i18n/config";

const options: readonly { locale: Locale; label: string; flag: string }[] = [
  { locale: "de", label: "Deutsch", flag: "🇩🇪" },
  { locale: "en", label: "English", flag: "🇬🇧" },
  { locale: "fr", label: "Français", flag: "🇫🇷" },
];

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();
  const selected = options.find((option) => option.locale === locale) ?? options[0];
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="flex items-center gap-1.5 rounded-full p-2 text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Switch language">
        <Globe aria-hidden="true" className="size-4" /><span className="hidden sm:inline">{selected.flag}</span>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content align="end" sideOffset={4} className="z-50 min-w-40 rounded-lg border border-border bg-popover p-1 shadow-lg">
          <DropdownMenu.RadioGroup value={locale} onValueChange={(value) => {
            const option = options.find((candidate) => candidate.locale === value);
            if (option) setLocale(option.locale);
          }}>
            {options.map((option) => <DropdownMenu.RadioItem key={option.locale} value={option.locale}
              className="flex cursor-default items-center gap-2 rounded-md px-3 py-2 text-sm text-foreground outline-none focus:bg-muted data-[state=checked]:bg-accent data-[state=checked]:font-medium">
              <span aria-hidden="true">{option.flag}</span><span>{option.label}</span>
            </DropdownMenu.RadioItem>)}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
