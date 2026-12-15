"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { SmtpConfig } from "./types";

const SMTP_STORAGE_KEY = "jlb:smtp:config";
const SMTP_CHANGE_EVENT = "jlb:smtp:change";
const DEFAULT_SMTP_CONFIG: SmtpConfig = {
  host: "", port: 587, user: "", pass: "", secure: false,
};
let memorySmtpSnapshot: string | null = null;
let smtpStorageWriteFailed = false;

function getSmtpSnapshot(): string | null {
  if (typeof window === "undefined") return null;
  if (smtpStorageWriteFailed) return memorySmtpSnapshot;
  try {
    return window.localStorage.getItem(SMTP_STORAGE_KEY);
  } catch {
    return memorySmtpSnapshot;
  }
}

function getServerSmtpSnapshot(): null {
  return null;
}

function parseSmtpConfig(stored: string | null): SmtpConfig {
  if (!stored) return DEFAULT_SMTP_CONFIG;
  try {
    const config: unknown = JSON.parse(stored);
    if (!config || typeof config !== "object") return DEFAULT_SMTP_CONFIG;
    const values = config as Record<string, unknown>;
    return {
      host: typeof values.host === "string" ? values.host : "",
      port: typeof values.port === "number" && Number.isFinite(values.port) ? values.port : 587,
      user: typeof values.user === "string" ? values.user : "",
      pass: typeof values.pass === "string" ? values.pass : "",
      secure: typeof values.secure === "boolean" ? values.secure : false,
    };
  } catch {
    return DEFAULT_SMTP_CONFIG;
  }
}

function subscribeToSmtp(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === SMTP_STORAGE_KEY || event.key === null) {
      smtpStorageWriteFailed = false;
      onChange();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(SMTP_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(SMTP_CHANGE_EVENT, onChange);
  };
}

function saveSmtpConfig(config: SmtpConfig) {
  memorySmtpSnapshot = JSON.stringify(config);
  try {
    window.localStorage.setItem(SMTP_STORAGE_KEY, memorySmtpSnapshot);
    smtpStorageWriteFailed = false;
  } catch {
    // Keep the form usable for this page when browser storage is unavailable.
    smtpStorageWriteFailed = true;
  }
  window.dispatchEvent(new Event(SMTP_CHANGE_EVENT));
}

export function updateSmtpConfig(updates: Partial<SmtpConfig>): void {
  saveSmtpConfig({ ...parseSmtpConfig(getSmtpSnapshot()), ...updates });
}

export function useSmtpConfig() {
  const snapshot = useSyncExternalStore(subscribeToSmtp, getSmtpSnapshot, getServerSmtpSnapshot);
  return useMemo(() => parseSmtpConfig(snapshot), [snapshot]);
}
