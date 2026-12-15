import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText as GSAPSplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, GSAPSplitText);

export function getScrollStart(threshold: number, rootMargin: string): string {
  // Bound both the input and repetitions so malformed CSS cannot cause expensive backtracking.
  const match = rootMargin.length <= 64
    ? /^(-?\d{1,8}(?:\.\d{1,6})?)(px|em|rem|%)?$/.exec(rootMargin)
    : null;
  const value = match ? Number(match[1]) : 0;
  const unit = match?.[2] ?? "px";
  const offset = value === 0 ? "" : `${value < 0 ? "-=" : "+="}${Math.abs(value)}${unit}`;
  const visible = Number.isFinite(threshold) ? Math.min(1, Math.max(0, threshold)) : 0.1;
  return `top ${(1 - visible) * 100}%${offset}`;
}

type SplitOptions = {
  splitType: "chars" | "words" | "lines" | "words, chars";
  from: gsap.TweenVars;
  to: gsap.TweenVars;
  duration: number;
  ease: string | ((progress: number) => number);
  delay: number;
  start: string;
  onComplete: () => void;
};

function getTargets(split: GSAPSplitText, type: SplitOptions["splitType"]) {
  if (type.includes("chars") && split.chars.length) return split.chars;
  if (type.includes("words") && split.words.length) return split.words;
  return split.lines.length ? split.lines : split.chars;
}

export function startSplitAnimation(element: HTMLElement, options: SplitOptions) {
  const animations = new Set<gsap.core.Tween>();
  const split = new GSAPSplitText(element, {
    type: options.splitType,
    smartWrap: true,
    autoSplit: options.splitType === "lines",
    linesClass: "split-line",
    wordsClass: "split-word",
    charsClass: "split-char",
    reduceWhiteSpace: false,
    // GSAP consumes the returned thenable Tween to manage split/resize cleanup; this is not an async event handler.
    // eslint-disable-next-line @typescript-eslint/no-misused-promises
    onSplit: (instance: GSAPSplitText) => {
      const animation = gsap.fromTo(getTargets(instance, options.splitType), options.from, {
        ...options.to,
        duration: options.duration,
        ease: options.ease,
        stagger: options.delay / 1000,
        scrollTrigger: { trigger: element, start: options.start, once: true, fastScrollEnd: true },
        onComplete: options.onComplete,
        willChange: "transform, opacity",
        force3D: true,
      });
      animations.add(animation);
      return animation;
    },
  });
  return () => {
    for (const animation of animations) {
      animation.scrollTrigger?.kill();
      animation.kill();
    }
    split.revert();
  };
}
