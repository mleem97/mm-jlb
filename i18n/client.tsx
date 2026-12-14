"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";
import defaultMessages from "@/messages/de.json";
import type { Locale } from "./config";
import { defaultLocale } from "./config";

type Messages = Record<string, unknown>;

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  messages: Messages;
  isLoading: boolean;
}

const LocaleContext = createContext<LocaleContextType | null>(null);
const LOCALE_STORAGE_KEY = "jlb:locale";
const LOCALE_CHANGE_EVENT = "jlb:locale:change";
let memoryLocale: Locale = defaultLocale;
let storageWriteFailed = false;

function getLocaleSnapshot(): Locale {
  if (typeof window === "undefined") return defaultLocale;
  if (storageWriteFailed) return memoryLocale;
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return stored === "de" || stored === "en" || stored === "fr"
      ? stored
      : defaultLocale;
  } catch {
    return memoryLocale;
  }
}

function getServerLocaleSnapshot(): Locale {
  return defaultLocale;
}

function subscribeToLocale(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_STORAGE_KEY || event.key === null) {
      storageWriteFailed = false;
      onChange();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(LOCALE_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(LOCALE_CHANGE_EVENT, onChange);
  };
}

function setLocale(newLocale: Locale) {
  memoryLocale = newLocale;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, newLocale);
    storageWriteFailed = false;
  } catch {
    // Language changes still work when browser storage is unavailable.
    storageWriteFailed = true;
  }
  window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
}

// Other languages load on demand; German is also available during SSR.
async function loadMessages(locale: Locale): Promise<Messages> {
  switch (locale) {
    case "de":
      return defaultMessages;
    case "en":
      return (await import("@/messages/en.json")).default;
    case "fr":
      return (await import("@/messages/fr.json")).default;
    default:
      return defaultMessages;
  }
}

// Get nested value from object by dot-notation key
function getNestedValue(obj: unknown, path: string): string | undefined {
  const keys = path.split(".");
  let current: unknown = obj;
  for (const key of keys) {
    if (
      current === null ||
      current === undefined ||
      typeof current !== "object"
    ) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[key];
  }
  return typeof current === "string" ? current : undefined;
}

// Interpolate {variables} in a string
function interpolate(
  template: string,
  values?: Record<string, string | number>,
): string {
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (_, key) => {
    return values[key] !== undefined ? String(values[key]) : `{${key}}`;
  });
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeToLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot,
  );
  const [loadedMessages, setLoadedMessages] = useState<{
    locale: Locale;
    messages: Messages;
  } | null>(null);
  const isLoading = locale !== defaultLocale && loadedMessages?.locale !== locale;
  const messages = locale === defaultLocale || isLoading
    ? defaultMessages
    : loadedMessages?.messages ?? defaultMessages;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if (locale === defaultLocale) return;
    let active = true;
    loadMessages(locale)
      .then((messages) => {
        if (active) setLoadedMessages({ locale, messages });
      })
      .catch(() => {
        // Keep the application readable if a translation chunk fails to load.
        if (active) setLoadedMessages({ locale, messages: defaultMessages });
      });
    return () => {
      active = false;
    };
  }, [locale]);

  const value = useMemo(
    () => ({ locale, setLocale, messages, isLoading }),
    [locale, messages, isLoading],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): {
  locale: Locale;
  setLocale: (locale: Locale) => void;
} {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return { locale: context.locale, setLocale: context.setLocale };
}

export function useTranslations(namespace?: string) {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useTranslations must be used within a LocaleProvider");
  }

  const t = useCallback(
    (key: string, values?: Record<string, string | number>): string => {
      const fullKey = namespace ? `${namespace}.${key}` : key;
      const value = getNestedValue(context.messages, fullKey);
      if (value === undefined) {
        // Fallback: return the key itself in development
        if (process.env.NODE_ENV === "development") {
          console.warn(
            `[i18n] Missing translation: "${fullKey}" for locale "${context.locale}"`,
          );
        }
        return fullKey;
      }
      return interpolate(value, values);
    },
    [context.messages, context.locale, namespace],
  );

  return t;
}
