"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// On desktop, 230px tucked in a corner is a footnote -- untouched below.
// On a phone it was over half the viewport width, permanently pinned on top
// of whatever scrolled underneath (caught sitting on the Miffy play button
// and the Moments preview card's CTA arrow). Mobile-only: collapses to a
// small "Draft" tag that expands to the full note on tap, instead of a
// fixed banner blocking taps across the whole site.
export function DraftNotice() {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      {/* Desktop: unchanged full note, always visible. */}
      <div className="shadow-premium-lg fixed right-8 bottom-8 z-100 hidden max-w-[230px] border border-border-strong bg-surface px-4 py-3 sm:block">
        <p className="font-caption text-[9px] tracking-widest text-primary uppercase">Draft archive</p>
        <p className="mt-1.5 text-xs leading-snug text-foreground-muted">
          Most of the written copy on this site is placeholder text — not my real voice yet.
        </p>
      </div>

      {/* Mobile: a small dismissible tag that expands on tap. */}
      <div className="fixed right-4 bottom-4 z-100 sm:hidden">
        <AnimatePresence mode="wait" initial={false}>
          {expanded ? (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="shadow-premium-lg max-w-[200px] border border-border-strong bg-surface px-3 py-2.5"
            >
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="font-caption block text-[9px] tracking-widest text-primary uppercase"
              >
                Draft archive ✕
              </button>
              <p className="mt-1 text-[11px] leading-snug text-foreground-muted">
                Most of the written copy on this site is placeholder text — not my real voice yet.
              </p>
            </motion.div>
          ) : (
            <motion.button
              key="collapsed"
              type="button"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              onClick={() => setExpanded(true)}
              className="shadow-premium font-caption border border-border-strong bg-surface px-2.5 py-1.5 text-[9px] tracking-widest text-primary uppercase"
            >
              Draft
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
