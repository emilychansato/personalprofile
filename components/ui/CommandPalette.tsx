"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Command, ExternalLink, Home, Mail, Moon, Search, Sun } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { worlds, momentsPreview } from "@/data/worlds";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const goTo = useCallback(
    (href: string) => {
      router.push(href);
      setOpen(false);
    },
    [router]
  );

  const items: CommandItem[] = useMemo(
    () => [
      { id: "home", label: "Go to Home", hint: "Page", icon: Home, action: () => goTo("/") },
      ...worlds.map((world) => ({
        id: world.slug,
        label: `Go to ${world.label}`,
        hint: world.status === "draft" ? "Coming soon" : "World",
        icon: BookOpen,
        action: () => goTo(`/worlds/${world.slug}`),
      })),
      {
        id: momentsPreview.slug,
        label: `Go to ${momentsPreview.label}`,
        hint: momentsPreview.status === "draft" ? "Coming soon" : "World",
        icon: BookOpen,
        action: () => goTo("/moments"),
      },
      { id: "contact", label: "Go to Contact", hint: "Section", icon: Mail, action: () => goTo("/#contact") },
      {
        id: "theme",
        label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        hint: "Action",
        icon: theme === "dark" ? Sun : Moon,
        action: () => {
          toggleTheme();
          setOpen(false);
        },
      },
      {
        id: "resume",
        label: "View Resume",
        hint: "Action",
        icon: ExternalLink,
        action: () => {
          window.open(profile.resumeUrl, "_blank");
          setOpen(false);
        },
      },
    ],
    [theme, toggleTheme, goTo]
  );

  const filtered = items.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));

  const openPalette = () => {
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (prev) return false;
          setQuery("");
          setActiveIndex(0);
          return true;
        });
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    // No `else` branch clearing overflow here on purpose -- this effect
    // also runs once on mount with `open` still false (CommandPalette is
    // mounted globally inside Navbar), and an unconditional clear there
    // was stomping on any *other* component's scroll lock that happened
    // to be active at that exact moment (e.g. LoadingScreen's, on first
    // paint) even though this palette was never actually open. The
    // cleanup below already resets it correctly whenever `open` itself
    // transitions to false or this unmounts -- that's the only place a
    // reset should come from.
    if (!open) return;
    requestAnimationFrame(() => inputRef.current?.focus());
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setActiveIndex(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.action();
    }
  };

  return (
    <>
      <button
        onClick={openPalette}
        aria-label="Open command palette"
        className="group hidden items-center gap-2 rounded-full border border-border-subtle bg-surface px-3.5 py-2 text-sm text-foreground-muted shadow-sm transition-all hover:border-border-strong hover:text-foreground md:flex"
      >
        <Search className="h-3.5 w-3.5" />
        <span>Search</span>
        <kbd className="flex items-center gap-0.5 rounded-md border border-border-subtle bg-surface-hover px-1.5 py-0.5 text-[11px] font-medium text-foreground-subtle">
          <Command className="h-3 w-3" />K
        </kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-start justify-center bg-slate-950/50 px-4 pt-[12vh] backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="glass shadow-premium-lg w-full max-w-lg overflow-hidden rounded-2xl border border-border-subtle"
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
            >
              <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3.5">
                <Search className="h-4 w-4 shrink-0 text-foreground-subtle" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Jump to a section or run a command..."
                  suppressHydrationWarning
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-foreground-subtle focus:outline-none"
                />
                <kbd className="hidden shrink-0 rounded-md border border-border-subtle px-1.5 py-0.5 text-[11px] text-foreground-subtle sm:block">
                  Esc
                </kbd>
              </div>
              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 && (
                  <p className="px-3 py-6 text-center text-sm text-foreground-subtle">No matching commands.</p>
                )}
                {filtered.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={item.action}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                      index === activeIndex ? "bg-primary/10 text-foreground" : "text-foreground-muted"
                    )}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    <span className="flex-1">{item.label}</span>
                    <span className="text-xs text-foreground-subtle">{item.hint}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
