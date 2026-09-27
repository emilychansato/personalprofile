"use client";

import { motion } from "framer-motion";

// A real conference day-pass badge object for FirstDay's capstone stats,
// instead of the plain 3-up stat grid -- die-cut notch and lanyard hole via
// clip-path/circle, guilloché security texture reused from PassportPage.tsx
// at a lower opacity so it reads as a related-but-distinct printed object
// rather than a copy of the passport page.
function guillochePattern() {
  return {
    backgroundImage:
      "repeating-linear-gradient(45deg, transparent 0 3px, rgba(89,13,42,0.02) 3px 4px), repeating-linear-gradient(-45deg, transparent 0 3px, rgba(89,13,42,0.015) 3px 4px)",
  };
}

const FIELDS = [
  { label: "Dates", value: "Aug 3-7, 2026" },
  { label: "Team size", value: "Team of 5" },
];

export function FirstDayBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-xs"
    >
      <div
        className="relative overflow-hidden border border-border-strong bg-[#f6f1e2] pt-8 pb-6 text-[#241b16] shadow-[0_14px_28px_-16px_rgba(0,0,0,0.4)]"
        style={guillochePattern()}
      >
        {/* Die-cut notch -- an actual clipped semicircle, punched via a
            circle of the page's own background sitting over the badge's
            top edge, not just a rounded corner. */}
        <div
          className="absolute top-0 left-1/2 h-6 w-12 -translate-x-1/2 rounded-b-full bg-background"
          aria-hidden
        />
        {/* Lanyard hole below the notch. */}
        <div className="mx-auto mt-3 h-2.5 w-2.5 rounded-full border border-[#c9b06a] bg-background" />

        <div className="mt-4 border-b border-[#c9b06a]/60 px-6 pb-3 text-center">
          <span className="font-caption text-[9px] tracking-[0.2em] text-primary uppercase">
            Ivey Summer Business Program
          </span>
        </div>

        <div className="px-6 pt-4">
          <p className="font-serif text-center text-xl text-foreground italic">FirstDay</p>
          <p className="font-caption mt-1 text-center text-[9px] text-foreground-subtle uppercase">
            Day-pass &middot; Team Capstone Project
          </p>

          <div className="mt-5 space-y-3 border-t border-dashed border-[#c9b06a]/60 pt-4">
            {FIELDS.map((field) => (
              <div key={field.label} className="flex items-baseline justify-between">
                <span className="font-caption text-[9px] text-foreground-subtle uppercase">{field.label}</span>
                <span className="font-serif text-lg text-primary italic">{field.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
