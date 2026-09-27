"use client";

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

export function WorkReceipt() {
  return (
    <section className="border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">The Tally</span>
        </Reveal>

        <div className="mt-10 flex justify-center">
          <div
            className="w-full max-w-[280px] bg-[#fdfdf5] px-6 py-8 font-mono text-[#2b2b2b] shadow-[0_18px_34px_-18px_rgba(0,0,0,0.35)]"
            style={{
              clipPath:
                "polygon(0 0,100% 0,100% 98%,95% 100%,90% 98%,85% 100%,80% 98%,75% 100%,70% 98%,65% 100%,60% 98%,55% 100%,50% 98%,45% 100%,40% 98%,35% 100%,30% 98%,25% 100%,20% 98%,15% 100%,10% 98%,5% 100%,0 98%)",
            }}
          >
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
          </div>
        </div>
      </div>
    </section>
  );
}
