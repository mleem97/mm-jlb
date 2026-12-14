"use client";

import {
  Check
} from "lucide-react";
import { m as motion } from "motion/react";

import { useTranslations } from "@/i18n/client";

import { useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";
import { CONFETTI } from "./confetti";

const subscribeHydration = () => () => undefined;

export function SuccessCelebration() {
  const t = useTranslations("step10");
  const hydrated = useSyncExternalStore(subscribeHydration, () => true, () => false);
  const reduceMotion = useReducedMotion();
  const showConfetti = hydrated && !reduceMotion;
  return (
    <div className="relative flex flex-col items-center justify-center py-12 overflow-hidden">
      {/* Confetti */}
      {showConfetti && CONFETTI.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute"
          style={{
            width: piece.size,
            height: piece.size,
            backgroundColor: piece.color,
            borderRadius: piece.shape === "circle" ? "50%" : "2px",
          }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.9, rotate: 0 }}
          animate={{
            x: piece.x,
            y: piece.y,
            opacity: 0,
            scale: 1,
            rotate: piece.rotation,
          }}
          transition={{
            duration: 1.4,
            ease: "easeOut",
            delay: piece.delay,
          }}
        />
      ))}

      {/* Checkmark circle */}
      <motion.div
        className="relative z-10 flex items-center justify-center w-24 h-24 rounded-full bg-green-100 dark:bg-green-900/30"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
      >
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.5 }}
        >
          <Check className="w-12 h-12 text-green-600 dark:text-green-400" strokeWidth={3} />
        </motion.div>
      </motion.div>

      {/* Heading */}
      <motion.h1
        className="mt-6 text-2xl sm:text-3xl font-bold text-center"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        {t("successHeading")}
      </motion.h1>
      <motion.p
        className="mt-2 text-muted-foreground text-center max-w-md"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        {t("successSubtext")}
      </motion.p>
    </div>

  );
}
