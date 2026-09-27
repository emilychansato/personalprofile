"use client";

import { motion } from "framer-motion";
import type { StatBreakdownEntry } from "@/types/karate";

// A real passport visa page for each international placement (Mexico City
// '22, Asunción '25) instead of the generic year/photo/reflection row every
// other stat uses -- built from Emily's own passport-inspiration references
// (references/inspiration/inspo karate/): the aged cream paper, the
// VISAS/ENTRY field-label convention, and a circular ink stamp with real
// curved text around its rim rather than a flat badge. Kept to this site's
// own burgundy, not the rainbow-per-country palette in the references --
// one stamp color reads as "her passport," not a stock template.
function guillochePattern(seed: number) {
  // A repeating diagonal weave approximating the fine wavy security-print
  // texture real visa pages have -- two offset conic gradients rather than
  // a single flat tint, so it doesn't read as a plain cream rectangle.
  return {
    backgroundImage: `repeating-linear-gradient(${45 + seed}deg, transparent 0 3px, rgba(89,13,42,0.035) 3px 4px), repeating-linear-gradient(${-45 + seed}deg, transparent 0 3px, rgba(89,13,42,0.025) 3px 4px)`,
  };
}

export function PassportPage({ entry, index }: { entry: StatBreakdownEntry; index: number }) {
  const [city, ...rest] = entry.location.split(",");
  const country = rest.join(",").trim();
  const stampId = `passport-stamp-${index}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, rotate: index % 2 === 0 ? -1.5 : 1.5 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative border border-[#c9b06a] bg-[#f6f1e2] p-6 shadow-[0_14px_28px_-16px_rgba(0,0,0,0.4)] sm:p-7"
      style={{ ...guillochePattern(index * 6), color: "#241b16" }}
    >
      <div className="flex items-center justify-between border-b border-[#c9b06a]/60 pb-3">
        <span className="font-caption text-[10px] tracking-[0.2em] text-[#590d2a] uppercase">Visas</span>
        <span className="font-caption text-[8px] tracking-widest text-[#6b5d4f] uppercase">Entry / Entrada</span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="font-serif text-2xl italic sm:text-3xl">{city.trim()}</p>
          {country && <p className="font-caption mt-1 text-[10px] tracking-wide text-[#6b5d4f] uppercase">{country}</p>}
          <p className="mt-3 text-sm text-[#241b16]/80">{entry.competition}</p>
          <p className="font-caption mt-1 text-[10px] text-[#590d2a]">{entry.result}</p>
          {entry.reflection && (
            <p className="font-signature mt-3 max-w-[22ch] text-sm text-[#6b5d4f] italic">{entry.reflection}</p>
          )}
        </div>

        {/* The stamp -- a real circle with curved text on its rim via SVG
            textPath (an actual ink stamp's text always follows the round
            edge; a flat label rotated on top of a circle reads as a sticker,
            not a stamp). */}
        <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0 -rotate-[14deg] opacity-90 sm:h-28 sm:w-28">
          <defs>
            <path id={stampId} d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
          </defs>
          <circle cx="60" cy="60" r="50" fill="none" stroke="#590d2a" strokeWidth="2" />
          <circle cx="60" cy="60" r="42" fill="none" stroke="#590d2a" strokeWidth="1" />
          <text fill="#590d2a" fontFamily="var(--font-mono, monospace)" fontSize="7.5" letterSpacing="1.5">
            <textPath href={`#${stampId}`} startOffset="2%">
              {entry.year} &middot; {entry.competition.toUpperCase()} &middot;
            </textPath>
          </text>
          <text x="60" y="56" textAnchor="middle" fill="#590d2a" fontFamily="var(--font-serif, serif)" fontStyle="italic" fontSize="15">
            {entry.year}
          </text>
          <text x="60" y="72" textAnchor="middle" fill="#590d2a" fontFamily="var(--font-mono, monospace)" fontSize="6" letterSpacing="1">
            VERIFIED
          </text>
        </svg>
      </div>
    </motion.div>
  );
}
