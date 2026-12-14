"use client";

import { useRef, useEffect, useState, useCallback, type CSSProperties } from "react";
import { useGSAP } from "@gsap/react";
import type { gsap } from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getScrollStart, startSplitAnimation } from "@/lib/animation/splitText";

export interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string | ((progress: number) => number);
  splitType?: "chars" | "words" | "lines" | "words, chars";
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  threshold?: number;
  rootMargin?: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
  textAlign?: CSSProperties["textAlign"];
  onLetterAnimationComplete?: () => void;
}

const DEFAULT_FROM = { opacity: 0, y: 40 };
const DEFAULT_TO = { opacity: 1, y: 0 };

function useFontsReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    const finish = () => { if (active) setReady(true); };
    const fonts = (document as Partial<Pick<Document, "fonts">>).fonts;
    void (fonts?.ready ?? Promise.resolve()).then(finish, finish);
    return () => { active = false; };
  }, []);
  return ready;
}

export default function SplitText({
  text, className = "", delay = 50, duration = 1.25, ease = "power3.out",
  splitType = "chars", from = DEFAULT_FROM, to = DEFAULT_TO, threshold = 0.1,
  rootMargin = "-100px", tag: Tag = "p", textAlign = "center", onLetterAnimationComplete,
}: SplitTextProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const completionRef = useRef(onLetterAnimationComplete);
  const setElement = useCallback((element: HTMLElement | null) => { elementRef.current = element; }, []);
  const fontsReady = useFontsReady();
  const reducedMotion = useReducedMotion();
  useEffect(() => { completionRef.current = onLetterAnimationComplete; }, [onLetterAnimationComplete]);

  useGSAP(() => {
    const element = elementRef.current;
    if (!element || !text || !fontsReady || reducedMotion) return;
    return startSplitAnimation(element, {
      splitType, from, to, duration, ease, delay, start: getScrollStart(threshold, rootMargin),
      onComplete: () => { completionRef.current?.(); },
    });
  }, {
    scope: elementRef,
    revertOnUpdate: true,
    dependencies: [text, delay, duration, ease, splitType, from, to, threshold, rootMargin, fontsReady, reducedMotion],
  });

  return (
    <Tag ref={setElement} style={{ textAlign, wordWrap: "break-word" }}
      className={`split-parent overflow-hidden inline-block whitespace-normal ${className}`}>
      {text}
    </Tag>
  );
}
