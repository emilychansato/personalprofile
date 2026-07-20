"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

interface LocationPopupProps {
  caption?: string;
  className?: string;
}

// A small pinned-ephemera card — same family as the Hero's sticky note and
// the Footer's "Archive 01" tab — built around the location-popup clip
// instead of static text. Skipped entirely under prefers-reduced-motion,
// same as the Lanyard, since it's decorative rather than informational.
export function LocationPopup({ caption, className }: LocationPopupProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, rotate: -6 }}
      whileInView={{ opacity: 1, y: 0, rotate: -3 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "shadow-premium w-24 shrink-0 border border-border-subtle bg-surface p-1.5 sm:w-28",
        className
      )}
    >
      <div className="noise relative aspect-[9/16] w-full overflow-hidden">
        <video
          src="/animations/location-popup.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full scale-[2.2] object-cover"
        />
      </div>
      {caption && (
        <p className="font-caption mt-1.5 text-center text-[9px] tracking-widest text-foreground-subtle">
          {caption}
        </p>
      )}
    </motion.div>
  );
}
