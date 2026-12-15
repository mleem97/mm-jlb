"use client";

import {
  Star
} from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";

import { useTranslations } from "@/i18n/client";

import { useSyncExternalStore } from "react";
import { readFeedback, subscribeFeedback, writeFeedback } from "./feedbackStorage";

const RATINGS = [1, 2, 3, 4, 5] as const;

export function FeedbackStars() {
  const t = useTranslations("step10");
  const rating = useSyncExternalStore(subscribeFeedback, readFeedback, () => 0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const submitted = rating > 0;
  const handleRate = useCallback((value: number) => {
    writeFeedback(value);
    toast.success("Vielen Dank für dein Feedback! ⭐");
  }, []);

  if (submitted) {
    return (
      <div className="flex items-center gap-1 text-sm text-muted-foreground">
        <span>{t("feedbackThanksShort")}</span>
        {RATINGS.map((value) => (
          <Star
            key={value}
            className={`h-4 w-4 ${value <= rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-sm text-muted-foreground">
        {t("feedbackQuestion")}
      </span>
      <div className="flex gap-1">
        {RATINGS.map((value) => {
          return (
            <button
              key={value}
              onClick={() => { handleRate(value); }}
              onMouseEnter={() => { setHoveredStar(value); }}
              onMouseLeave={() => { setHoveredStar(0); }}
              className="p-0.5 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              aria-label={`${value} Stern${value > 1 ? "e" : ""}`}
            >
              <Star
                className={`h-6 w-6 transition-colors ${value <= (hoveredStar || rating)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-muted-foreground/40"
                  }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
