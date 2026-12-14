"use client";

import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme, type Theme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

function getThemeControl(theme: Theme) {
  switch (theme) {
    case "light": return { Icon: Sun, label: "Helles Design", next: "dark" as const };
    case "dark": return { Icon: Moon, label: "Dunkles Design", next: "system" as const };
    default: return { Icon: Monitor, label: "Systemeinstellung", next: "light" as const };
  }
}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const { Icon, label, next } = getThemeControl(theme);
  return (
    <button
      type="button"
      onClick={() => { setTheme(next); }}
      aria-label={label}
      title={label}
      className={cn("p-2 rounded-full hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background", className)}
    >
      <Icon className="size-5" />
    </button>
  );
}
