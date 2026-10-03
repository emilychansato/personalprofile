"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const STORAGE_KEY = "emily-portfolio-theme";

// Only the ABSENCE of a stored choice falls through to this time check --
// the moment a visitor manually toggles the theme (setTheme/toggleTheme
// below), that choice is written to localStorage and wins on every later
// load, this logic included, until they toggle again. new Date().getHours()
// reads the browser's own local clock, which already reflects the
// visitor's real time zone with no geolocation/IP lookup needed -- a
// visitor in Tokyo at 10pm and one in Vancouver at 10am both get the
// right answer for where they actually are.
export const themeInitScript = `(function(){try{var stored=localStorage.getItem('${STORAGE_KEY}');var hour=new Date().getHours();var timeDark=hour>=21||hour<7;var theme=stored||(timeDark?'dark':'light');if(theme==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Was hardcoded to "light" and only corrected a render later via an
  // effect -- on an actual dark-mode visit, that meant the navbar's
  // Sun/Moon icon rendered as the WRONG icon for one frame, then visibly
  // swapped (with its rotate/opacity AnimatePresence transition) the
  // instant the effect ran, reading as a flash on first visit. The inline
  // head script (themeInitScript) already applies the "dark" class to
  // <html> before hydration runs, so reading that class directly in this
  // lazy initializer gets it right on the very first client render --
  // document is only unavailable during SSR, where "light" is an
  // acceptable guess since the server can't know the visitor's preference.
  const [theme, setThemeState] = useState<Theme>(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light"
  );

  // React owns <html>'s className (the font-variable classes set in
  // app/layout.tsx) and reconciles it to match that JSX on hydration --
  // which strips the "dark" class themeInitScript added during the raw
  // HTML parse, since that class isn't part of what React rendered there.
  // suppressHydrationWarning (set on <html>) only silences the dev warning
  // about the mismatch; it doesn't stop the reconciliation itself. Confirmed
  // via a real headless-browser timeline: the class is present right after
  // DOMContentLoaded and gone by the window "load" event. Without this
  // effect, a visitor whose only signal for dark mode is the init script
  // (OS preference, or the time-of-day default below) would have the
  // lazy state above correctly say "dark" while the page kept rendering
  // light, because nothing re-applied the class after hydration wiped it.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme, setTheme }), [theme, toggleTheme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
