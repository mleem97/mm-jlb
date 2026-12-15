"use client";

import { useEffect, useState } from "react";

/** Read the browser clock once the completion view is visible, after hydration. */
export function useCompletionTime() {
  const [completionDate, setCompletionDate] = useState<Date | null>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => { setCompletionDate(new Date()); });
    return () => { cancelAnimationFrame(frame); };
  }, []);
  return completionDate;
}
