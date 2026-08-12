"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import type { HighlightEntry } from "@/types";

interface HighlightModalProps {
  highlight: HighlightEntry | null;
  onClose: () => void;
}

export function HighlightModal({ highlight, onClose }: HighlightModalProps) {
  useEffect(() => {
    if (!highlight) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [highlight, onClose]);

  return (
    <AnimatePresence>
      {highlight && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-100 flex items-center justify-center bg-foreground/40 p-4 backdrop-blur-[2px] sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="highlight-modal-title"
            className="relative max-h-[86vh] w-full max-w-lg overflow-y-auto border border-border-strong bg-surface p-7 sm:p-9"
          >
            <button
              onClick={onClose}
              aria-label="Close details"
              className="absolute right-6 top-7 flex h-8 w-8 items-center justify-center text-foreground-muted transition-colors hover:text-foreground sm:top-9"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
              {highlight.category} · {highlight.year}
            </span>
            <h3 id="highlight-modal-title" className="font-serif mt-3 pr-10 text-2xl italic text-foreground sm:text-3xl">
              {highlight.title}
            </h3>

            <p className="mt-5 text-sm leading-relaxed text-foreground-muted sm:text-base">
              {highlight.description}
            </p>

            {highlight.stats && (
              <div className="mt-6 flex gap-8 border-y border-border-subtle py-5">
                {highlight.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-2xl italic text-primary">{stat.value}</p>
                    <p className="mt-0.5 text-xs text-foreground-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-foreground-subtle">Details</h4>
              <ul className="mt-3 space-y-2">
                {highlight.details.map((detail) => (
                  <li key={detail} className="flex gap-2.5 text-sm leading-relaxed text-foreground-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-primary" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1">
              {highlight.tags.map((tag) => (
                <span key={tag} className="text-xs font-medium text-foreground-subtle">
                  #{tag.toLowerCase().replace(/\s+/g, "")}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
