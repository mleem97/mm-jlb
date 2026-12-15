"use client";

import { useEffect, useState } from "react";

export interface StepTip { title: string; tip: string; conditional?: boolean }

export function useRotatingTip(tips: readonly [StepTip, ...StepTip[]]) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => { setIndex((previous) => (previous + 1) % tips.length); }, 10000);
    return () => { clearInterval(interval); };
  }, [tips.length]);
  return tips.at(index) ?? tips[0];
}
