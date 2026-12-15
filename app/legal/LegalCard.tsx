import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

export function LegalCard({ children }: { children: ReactNode }) {
  return (
    <Card className="border-border/50">
      <CardContent className="p-6 space-y-4">
        {children}
      </CardContent>
    </Card>
  );
}
