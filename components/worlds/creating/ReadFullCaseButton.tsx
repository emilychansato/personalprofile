"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const MotionLink = motion.create(Link);

// Adapted from ReactBits' "Glare Hover" (a diagonal light-sweep overlay) --
// a light passing over glass or a glossy photograph, distinct from both
// VisitSiteButton's pulsing ping ring and expanding-cards.tsx's comet-
// border "Dive deeper" pill, so no repeated effect already used elsewhere
// on the site.
//
// Originally hover-only, so at rest it read as static next to
// VisitSiteButton's automatic pulse sitting right beside it on the same
// card -- one button looked "alive," the other inert. This adds a matching
// idle cue: a soft burgundy ring-pulse on the button itself (VisitSiteButton's
// own boxShadow-ping pattern, at lower opacity so it reads as a quieter
// secondary CTA), capped to a few loops then settled, same "announce once,
// then rest" rule vogue-critic set for VisitSiteButton. The glare sweep on
// hover is unchanged.
export function ReadFullCaseButton({ href }: { href: string }) {
  return (
    <MotionLink
      href={href}
      className="group/case relative inline-flex items-center gap-1.5 overflow-hidden border border-border-strong px-4 py-2 font-caption text-[10px] tracking-wide text-foreground-subtle uppercase transition-colors duration-300 hover:border-primary hover:text-primary"
      animate={{
        boxShadow: [
          "0 0 0 0 rgba(89,13,42,0.3)",
          "0 0 0 7px rgba(89,13,42,0)",
          "0 0 0 0 rgba(89,13,42,0)",
        ],
      }}
      transition={{ duration: 1.8, repeat: 2, repeatDelay: 0.4, ease: "easeOut" }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-[150%] bg-[linear-gradient(115deg,transparent_40%,rgba(89,13,42,0.35)_50%,transparent_60%)] transition-transform duration-700 ease-out group-hover/case:translate-x-[150%]"
      />
      <span className="relative z-10">Read the full case</span>
      <span
        aria-hidden
        className="relative z-10 transition-transform duration-300 ease-out group-hover/case:translate-x-1"
      >
        →
      </span>
    </MotionLink>
  );
}
