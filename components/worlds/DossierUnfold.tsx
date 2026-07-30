"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// Ref.23 — a "dossier unfold" transition for one key moment only: opening a
// World's detail page. A clip-path-adjacent scaleY unfold from the top, like
// a folded file being opened rather than a generic fade/slide.
export function DossierUnfold({ children }: { children: React.ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) return <>{children}</>;

  return (
    <motion.div
      initial={{ scaleY: 0.2, opacity: 0.4 }}
      animate={{ scaleY: 1, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: "top" }}
    >
      {children}
    </motion.div>
  );
}
