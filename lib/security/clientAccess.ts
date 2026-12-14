"use client";

import { useSyncExternalStore } from "react";

export type AccessState = "loading" | "locked" | "authorized" | "unavailable" | "error";
const listeners = new Set<() => void>();
let state: AccessState = "loading";
let generation = 0;
let pendingRefresh: { controller: AbortController; promise: Promise<void> } | null = null;

function updateState(next: AccessState): void {
  if (state === next) return;
  state = next;
  for (const listener of listeners) listener();
}

function parseStatus(data: unknown): AccessState {
  if (!data || typeof data !== "object" || !("configured" in data) || !("authorized" in data)) return "error";
  if (data.configured === false) return "unavailable";
  return data.configured === true && data.authorized === true ? "authorized" : "locked";
}

async function fetchAccessStatus(signal: AbortSignal): Promise<void> {
  const currentGeneration = generation;
  try {
    const response = await fetch("/api/server-access", { cache: "no-store", signal });
    const next = response.ok ? parseStatus(await response.json()) : "error";
    if (generation === currentGeneration) updateState(next);
  } catch {
    if (!signal.aborted && generation === currentGeneration) updateState("error");
  }
}

export function refreshServerAccess(): Promise<void> {
  if (!pendingRefresh) {
    const controller = new AbortController();
    const promise = fetchAccessStatus(controller.signal).finally(() => {
      if (pendingRefresh?.controller === controller) pendingRefresh = null;
    });
    pendingRefresh = { controller, promise };
  }
  return pendingRefresh.promise;
}

function cancelRefresh(): void {
  generation += 1;
  pendingRefresh?.controller.abort();
  pendingRefresh = null;
}

function onWindowFocus(): void {
  void refreshServerAccess();
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  if (listeners.size === 1) {
    window.addEventListener("focus", onWindowFocus);
    void refreshServerAccess();
  }
  return () => {
    listeners.delete(onChange);
    if (listeners.size === 0) {
      window.removeEventListener("focus", onWindowFocus);
      cancelRefresh();
    }
  };
}

export function useServerAccess(): AccessState {
  return useSyncExternalStore<AccessState>(subscribe, () => state, () => "loading");
}

export async function unlockServerAccess(key: string): Promise<void> {
  cancelRefresh();
  const response = await fetch("/api/server-access", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key }),
  });
  const data: unknown = await response.json();
  if (!response.ok || parseStatus(data) !== "authorized") {
    updateState(response.status === 503 ? "unavailable" : "locked");
    const message = data && typeof data === "object" && "error" in data && typeof data.error === "string"
      ? data.error : "Die Serverfunktionen konnten nicht entsperrt werden.";
    throw new Error(message);
  }
  updateState("authorized");
}

export async function lockServerAccess(): Promise<void> {
  cancelRefresh();
  const response = await fetch("/api/server-access", { method: "DELETE" });
  if (!response.ok) throw new Error("Die Serversitzung konnte nicht beendet werden.");
  updateState("locked");
}
