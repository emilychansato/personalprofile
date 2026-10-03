"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/public/animations/Reveal";

// A real till receipt closing out the Work story, itemizing the actual
// jobs (dates from data/experience.ts) rather than repeating the hero's
// aggregate stats -- prints in line by line as it scrolls into view, torn
// edge included. Per-job amounts are approximate (her own estimate), not
// exact payroll figures, but they add up to the site's existing "$30K+
// earned since" claim used elsewhere.
const LINES = [
  { label: "Joey's Shipyards", sub: "Aug 2022", value: "~$1K" },
  { label: "Ancora Ambleside", sub: "Sep 2022 – Aug 2023", value: "~$15K" },
  { label: "Hollyburn C.C.", sub: "Feb 2024 – Current", value: "~$14K" },
];

// Fixed per-crumple wobble (not re-randomized per click) so a given crumpled
// pose stays visually stable across re-renders -- a random value drawn on
// every render would jitter whenever anything else on the page re-renders.
const CRUMPLE_ROTATE = -9;

export function WorkReceipt() {
  // vogue-critic flagged this (and every other "real object" section) for
  // printing itself in once on first scroll and then sitting fully static
  // for the rest of the session, unlike Moments' dome, which stays
  // interactive indefinitely. The receipt is already a physical till slip,
  // so the natural second interaction is letting it actually be handled --
  // drag it around (same elastic drag primitive CardRotate in
  // SpeakingCueCards.tsx uses), and crumple it into a ball on click, like
  // actually tossing an old receipt, un-crumpling on a second click.
  const [crumpled, setCrumpled] = useState(false);

  return (
    <section className="border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">The Tally</span>
        </Reveal>

        <div className="mt-10 flex flex-col items-center">
          <motion.div
            drag
            dragConstraints={{ top: -40, bottom: 40, left: -60, right: 60 }}
            dragElastic={0.5}
            whileDrag={{ cursor: "grabbing" }}
            onClick={() => setCrumpled((c) => !c)}
            animate={
              crumpled
                ? { scale: 0.42, rotate: CRUMPLE_ROTATE, y: 10 }
                : { scale: 1, rotate: 0, y: 0 }
            }
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="relative w-full max-w-[280px] cursor-grab bg-[#fdfdf5] px-6 py-8 font-mono text-[#2b2b2b] shadow-[0_18px_34px_-18px_rgba(0,0,0,0.35)]"
            style={{
              clipPath:
                "polygon(0 0,100% 0,100% 98%,95% 100%,90% 98%,85% 100%,80% 98%,75% 100%,70% 98%,65% 100%,60% 98%,55% 100%,50% 98%,45% 100%,40% 98%,35% 100%,30% 98%,25% 100%,20% 98%,15% 100%,10% 98%,5% 100%,0 98%)",
            }}
          >
            {/* Crumpled-paper stand-in: the site's existing fine-grain .noise
                texture, faded in only while crumpled, instead of a new
                wrinkle-texture asset. */}
            <motion.div
              aria-hidden
              className="noise pointer-events-none absolute inset-0"
              animate={{ opacity: crumpled ? 0.5 : 0 }}
              transition={{ duration: 0.3 }}
            />
            <p className="text-center text-[10px] tracking-widest uppercase">*** Work Archive ***</p>
            <p className="mt-1 text-center text-[9px] text-[#2b2b2b]/70">West Vancouver, BC</p>

            <div className="mt-4 space-y-2.5 border-t border-dashed border-[#2b2b2b]/40 pt-4">
              {LINES.map((line, i) => (
                <motion.div
                  key={line.label}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20%" }}
                  transition={{ duration: 0.35, delay: i * 0.35 }}
                >
                  <div className="flex items-baseline justify-between text-[11px]">
                    <span className="uppercase">{line.label}</span>
                    <span>{line.value}</span>
                  </div>
                  <span className="text-[9px] text-[#2b2b2b]/60">{line.sub}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.35, delay: LINES.length * 0.35 }}
              className="mt-4 flex items-baseline justify-between border-t border-dashed border-[#2b2b2b]/40 pt-3 text-[12px] font-bold"
            >
              <span className="uppercase">Total</span>
              <span>$30K+</span>
            </motion.div>

            <p className="mt-6 text-center text-[9px] text-[#2b2b2b]/60">Thank you for shopping local.</p>
          </motion.div>

          <p className="font-caption mt-5 text-[10px] tracking-widest text-foreground-subtle uppercase">
            Drag it around, or tap to crumple it up
          </p>
        </div>
      </div>
    </section>
  );
}
