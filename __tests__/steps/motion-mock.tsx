import { createElement, type PropsWithChildren, type HTMLAttributes, type Ref } from "react";

const animationProps = new Set(["initial", "animate", "exit", "transition", "layout", "whileHover", "whileTap"]);

function MotionDiv({ children, ...props }: PropsWithChildren<HTMLAttributes<HTMLDivElement> & {
  ref?: Ref<HTMLDivElement>;
  [key: string]: unknown;
}>) {
  const domProps = Object.fromEntries(Object.entries(props).filter(([key]) => !animationProps.has(key)));
  return createElement("div", domProps, children);
}

export const m = { div: MotionDiv };
export const motion = m;
export function AnimatePresence({ children }: PropsWithChildren) { return children; }
