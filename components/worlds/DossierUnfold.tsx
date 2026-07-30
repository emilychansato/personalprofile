"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// Ref.23 — a "dossier unfold" transition for one key moment only: opening a
// World's detail page. A clip-path reveal from the top, like a folded file
// being opened rather than a generic fade/slide.
//
// The first version used scaleY to squish/unsquish the whole page -- that
// non-uniform scale visibly stretched text and images during the animation,
// which read as a rendering glitch rather than a deliberate transition.
// clip-path reveals content progressively instead of distorting it, paired
// with a small upward settle + fade so the motion itself is unmistakably
// on purpose rather than a jump-cut.
export function DossierUnfold({ children }: { children: React.ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) return <>{children}</>;

  return (
    <motion.div
      initial={{ clipPath: "inset(0% 0% 100% 0%)", opacity: 0, y: -16 }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
