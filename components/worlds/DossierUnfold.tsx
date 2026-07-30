"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// Ref.23 — a "dossier unfold" transition for one key moment only: opening a
// World's detail page. Reads as a lid/page tilting down into place, like a
// folder cover being opened, rather than a generic fade/slide.
//
// v1 used scaleY to squish/unsquish the whole page -- that non-uniform
// scale visibly stretched text and images, reading as a rendering glitch.
// v2 fixed the glitch with a plain clip-path reveal, but it read as too
// subtle -- more "content quietly appearing" than "a page flipping open."
// This version adds a real 3D tilt (rotateX from a top hinge, with
// perspective) on top of the clip-path reveal, so the page visibly swings
// down into place like a lid -- unmistakably a flip, not a fade.
export function DossierUnfold({ children }: { children: React.ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) return <>{children}</>;

  return (
    <motion.div
      initial={{ clipPath: "inset(0% 0% 100% 0%)", opacity: 0, rotateX: -50 }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, rotateX: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: "top", transformPerspective: 1200 }}
    >
      {children}
    </motion.div>
  );
}
