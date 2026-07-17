"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import type { HighlightEntry } from "@/types";
import { categoryStyles } from "@/components/sections/Highlights.styles";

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
          className="fixed inset-0 z-100 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="highlight-modal-title"
            className="shadow-premium-lg relative max-h-[86vh] w-full max-w-lg overflow-y-auto rounded-[1.75rem] border border-border-subtle bg-surface"
          >
            <div className={`h-32 w-full bg-gradient-to-br ${categoryStyles[highlight.category].gradient} relative`}>
              <button
                onClick={onClose}
                aria-label="Close details"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-md transition-colors hover:bg-black/30"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="absolute bottom-4 left-6 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                {highlight.category}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 id="highlight-modal-title" className="font-display text-2xl font-semibold text-foreground">
                  {highlight.title}
                </h3>
                <span className="rounded-full border border-border-subtle px-3 py-1 text-xs font-medium text-foreground-muted">
                  {highlight.year}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-foreground-muted sm:text-base">
                {highlight.description}
              </p>

              {highlight.stats && (
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {highlight.stats.map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-border-subtle bg-background p-4 text-center">
                      <p className="font-display text-2xl font-semibold text-primary">{stat.value}</p>
                      <p className="mt-1 text-xs text-foreground-muted">{stat.label}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6">
                <h4 className="text-sm font-semibold text-foreground">Details</h4>
                <ul className="mt-3 space-y-2">
                  {highlight.details.map((detail) => (
                    <li key={detail} className="flex gap-2.5 text-sm leading-relaxed text-foreground-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {highlight.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-primary/8 px-2.5 py-1 text-[11px] font-medium text-primary">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
