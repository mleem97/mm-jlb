"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const subscribe = () => () => undefined;
const clientSnapshot = () => true;
const serverSnapshot = () => false;

/** Mount forms after hydration so their initial values use the restored browser draft. */
export function BuilderHydrationGate({ children }: { children: ReactNode }) {
  const ready = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  // Do not wait for persist.hasHydrated(): unavailable storage may never set it to true.
  if (!ready) {
    return (
      <div role="status" aria-live="polite" aria-busy="true" className="min-h-screen flex items-center justify-center bg-background text-muted-foreground">
        Bewerbung wird geladen…
      </div>
    );
  }
  return children;
}
