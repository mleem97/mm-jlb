"use client";

import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark" | "system";
type ResolvedTheme = "light" | "dark";
type ThemeSnapshot = { theme: Theme; resolvedTheme: ResolvedTheme };

const STORAGE_KEY = "jlb-theme";
const SERVER_SNAPSHOT: ThemeSnapshot = { theme: "system", resolvedTheme: "dark" };
const listeners = new Set<() => void>();
let snapshot = SERVER_SNAPSHOT;
let media: MediaQueryList | undefined;

export function parseTheme(value: unknown): Theme {
  return value === "light" || value === "dark" ? value : "system";
}

function readStoredTheme(): Theme {
  try {
    return parseTheme(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return snapshot.theme;
  }
}

function updateTheme(theme: Theme) {
  const resolvedTheme = theme === "system" ? (media?.matches ? "dark" : "light") : theme;
  document.documentElement.classList.remove("light", "dark");
  document.documentElement.classList.add(resolvedTheme);
  if (theme === snapshot.theme && resolvedTheme === snapshot.resolvedTheme) return;
  snapshot = { theme, resolvedTheme };
  for (const listener of listeners) listener();
}

function onSystemChange() {
  if (snapshot.theme === "system") updateTheme("system");
}

function onStorageChange(event: StorageEvent) {
  if (event.key === STORAGE_KEY || event.key === null) updateTheme(readStoredTheme());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorageChange);
    updateTheme(readStoredTheme());
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      media?.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorageChange);
    }
  };
}

function setTheme(next: Theme) {
  const theme = parseTheme(next);
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Theme changes still work for this session when browser storage is blocked.
  }
  updateTheme(theme);
}

const getSnapshot = () => snapshot;
const getServerSnapshot = () => SERVER_SNAPSHOT;

export function useTheme() {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { ...current, setTheme };
}
