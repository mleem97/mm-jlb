"use client";

import { useSyncExternalStore } from "react";
import { getProviderModels, isAIProvider, type AIProvider } from "@/lib/ai/providerCatalog";

const STORAGE_PREFIX = "jlb:ai";
const CHANGE_EVENT = "jlb:ai:change";

export interface AIConfig {
  provider: AIProvider;
  model: string;
  apiKey: string;
  baseURL: string;
}

const defaultConfig: AIConfig = {
  provider: "openai",
  model: "gpt-4o-mini",
  apiKey: "",
  baseURL: "",
};

let memoryConfig = defaultConfig;
let snapshot = defaultConfig;
let storageWriteFailed = false;

function normalizeConfig(config: AIConfig): AIConfig {
  const provider = isAIProvider(config.provider)
    ? config.provider
    : defaultConfig.provider;
  const models = getProviderModels(provider);
  const model = models.some((entry) => entry.value === config.model)
    ? config.model
    : models[0].value;
  return { ...config, provider, model };
}

function readConfig(): AIConfig {
  if (typeof window === "undefined") return defaultConfig;
  if (storageWriteFailed) return memoryConfig;

  try {
    return normalizeConfig({
      provider: (window.localStorage.getItem(`${STORAGE_PREFIX}:provider`) as AIProvider) ?? defaultConfig.provider,
      model: window.localStorage.getItem(`${STORAGE_PREFIX}:model`) ?? defaultConfig.model,
      apiKey: window.localStorage.getItem(`${STORAGE_PREFIX}:apiKey`) ?? "",
      baseURL: window.localStorage.getItem(`${STORAGE_PREFIX}:baseURL`) ?? "",
    });
  } catch {
    // Keep settings usable for this page when browser storage is unavailable.
    return memoryConfig;
  }
}

function getSnapshot(): AIConfig {
  const next = readConfig();
  if (
    next.provider !== snapshot.provider || next.model !== snapshot.model ||
    next.apiKey !== snapshot.apiKey || next.baseURL !== snapshot.baseURL
  ) {
    snapshot = next;
  }
  return snapshot;
}

function getServerSnapshot(): AIConfig {
  return defaultConfig;
}

function subscribe(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key.startsWith(`${STORAGE_PREFIX}:`)) {
      storageWriteFailed = false;
      onChange();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function updateConfig(updates: Partial<AIConfig>) {
  const next = normalizeConfig({ ...getSnapshot(), ...updates });
  memoryConfig = next;
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}:provider`, next.provider);
    window.localStorage.setItem(`${STORAGE_PREFIX}:model`, next.model);
    window.localStorage.setItem(`${STORAGE_PREFIX}:apiKey`, next.apiKey);
    window.localStorage.setItem(`${STORAGE_PREFIX}:baseURL`, next.baseURL);
    storageWriteFailed = false;
  } catch {
    storageWriteFailed = true;
    // The in-memory fallback keeps all subscribers in sync for this page.
  }
  // The native storage event only notifies other tabs, so notify this tab too.
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useAIConfig() {
  const config = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { config, updateConfig };
}
