import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BuilderHydrationGate } from "./BuilderHydrationGate";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function BuilderLayout({ children }: { children: ReactNode }) {
  return <BuilderHydrationGate>{children}</BuilderHydrationGate>;
}
