"use client";

import { useEffect, useState } from "react";
import { Moon, X } from "lucide-react";
import { useTheme, STORAGE_KEY } from "@/components/theme/ThemeProvider";

// Shown only when dark mode came from the 9pm-7am time default in
// themeInitScript, not from a manual choice -- a stored value in
// localStorage means the visitor (or a past visit) already picked a theme
// explicitly, so this never shows then, even if that stored choice happens
// to be "dark". The toggle itself lives in the left nav rail on desktop
// and the mobile top bar, not a fixed corner, so this points at "the
// toggle in the nav" rather than naming a specific corner, and also gives
// a direct "Switch back" action so a visitor doesn't have to go hunt for
// it at all.
export function DarkModeAutoNotice() {
  const { theme, setTheme } = useTheme();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored && theme === "dark") setVisible(true);
    } catch {
      // Private window / blocked storage -- localStorage.getItem can throw.
      // No banner is a fine fallback; the dark mode itself still works.
    }
  }, [theme]);

  if (!visible) return null;

  return (
    <div className="fixed top-4 left-1/2 z-[95] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 sm:top-5 sm:left-5 sm:w-auto sm:translate-x-0">
      <div className="flex items-center gap-2.5 border border-border-strong bg-background-alt px-4 py-2.5 shadow-premium-lg">
        <Moon className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
        <p className="font-caption flex-1 text-[9px] leading-snug text-foreground-subtle uppercase">
          Visiting past 9pm &mdash; this site switches to dark mode automatically.
        </p>
        <button
          type="button"
          onClick={() => {
            setTheme("light");
            setVisible(false);
          }}
          className="font-caption shrink-0 text-[9px] whitespace-nowrap text-primary uppercase underline-offset-2 hover:underline"
        >
          Switch back
        </button>
        <button type="button" onClick={() => setVisible(false)} aria-label="Dismiss" className="shrink-0 text-foreground-subtle hover:text-foreground">
          <X className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
