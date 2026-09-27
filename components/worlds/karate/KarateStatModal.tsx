"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import type { KarateStat } from "@/types/karate";
import { PassportPage } from "@/components/worlds/karate/PassportPage";

interface KarateStatModalProps {
  stat: KarateStat | null;
  onClose: () => void;
}

export function KarateStatModal({ stat, onClose }: KarateStatModalProps) {
  useEffect(() => {
    if (!stat) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [stat, onClose]);

  return (
    <AnimatePresence>
      {stat && (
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
            aria-labelledby="stat-modal-title"
            className="relative max-h-[86vh] w-full max-w-xl overflow-y-auto border border-border-strong bg-surface p-7 sm:p-10"
          >
            <button
              onClick={onClose}
              aria-label="Close details"
              className="absolute right-6 top-7 flex h-8 w-8 items-center justify-center text-foreground-muted transition-colors hover:text-foreground sm:top-9"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-caption text-[11px] text-primary">{stat.label}</span>
            <h3 id="stat-modal-title" className="font-serif mt-2 pr-10 text-3xl text-foreground italic sm:text-4xl">
              {stat.value}
              {stat.suffix}
            </h3>

            {stat.id === "international-appearances" ? (
              // A real passport page per placement instead of the generic
              // year/photo/reflection row below -- "International
              // Placements" is the one stat that's actually about travel,
              // so it gets the one physical-object treatment built for it.
              <div className="mt-8 space-y-6 border-t border-border-subtle pt-8">
                {stat.breakdown.map((entry, i) => (
                  <PassportPage key={`${entry.year}-${i}`} entry={entry} index={i} />
                ))}
              </div>
            ) : (
            <div className="mt-8 space-y-8 border-t border-border-subtle pt-8">
              {stat.breakdown.map((entry, i) => (
                <div key={`${entry.year}-${i}`} className="flex gap-5">
                  {entry.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element -- placeholder photo, external picsum URL
                    <img
                      src={entry.photo}
                      alt={`${entry.competition}, ${entry.year}`}
                      className="h-20 w-16 shrink-0 border border-border-strong object-cover sm:h-24 sm:w-20"
                    />
                  ) : (
                    <span className="font-serif w-16 shrink-0 text-2xl text-foreground-subtle italic sm:w-20 sm:text-3xl">
                      {entry.year}
                    </span>
                  )}
                  <div className="min-w-0">
                    {entry.photo && (
                      <span className="font-caption block text-[10px] text-foreground-subtle">{entry.year}</span>
                    )}
                    <p className="font-medium text-foreground">{entry.competition}</p>
                    <p className="text-sm text-foreground-muted">{entry.location}</p>
                    <p className="font-caption mt-1.5 text-[10px] text-primary">{entry.result}</p>
                    {entry.reflection && (
                      <p className="font-signature mt-2.5 text-base text-foreground-muted italic">{entry.reflection}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
