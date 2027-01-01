"use client";

import { motion } from "framer-motion";
import { worlds } from "@/data/worlds";
import type { World } from "@/types";

// Only a world's front page gets stamped, not the case pages inside it.
export function worldForPath(pathname: string): World | undefined {
  return worlds.find((world) => pathname === `/worlds/${world.slug}`);
}

// The postmark pressed onto the transition panel on the way into a world.
export function WorldStamp({ world }: { world: World }) {
  const name = world.title.replace(/^The /, "");

  return (
    <motion.svg
      viewBox="-260 -125 400 250"
      className="w-[min(86vw,26rem)] text-[#590d2a]"
      fill="none"
      stroke="currentColor"
      initial={{ scale: 1.9, opacity: 0, rotate: -2 }}
      animate={{ scale: 1, opacity: 1, rotate: -11 }}
      transition={{ delay: 0.45, duration: 0.28, ease: [0.2, 0.9, 0.3, 1.3] }}
    >
      <circle r="112" strokeWidth="5" />
      <circle r="104" strokeWidth="1.5" />
      <circle r="66" strokeWidth="1.5" />
      <path id="stamp-ring" d="M-80 0a80 80 0 1 1 160 0a80 80 0 1 1 -160 0" stroke="none" />
      <text className="font-caption" fontWeight="700" fontSize="17" fill="currentColor" stroke="none">
        <textPath href="#stamp-ring" textLength="490">EMILY CHAN-SATO ARCHIVES · VANCOUVER ·</textPath>
      </text>
      <text
        y="-4"
        textAnchor="middle"
        className="font-serif italic"
        fontSize="30"
        fill="currentColor"
        stroke="none"
        {...(name.length > 7 ? { textLength: 114, lengthAdjust: "spacingAndGlyphs" } : {})}
      >
        {name}
      </text>
      <text y="30" textAnchor="middle" className="font-caption" fontSize="15" fill="currentColor" stroke="none">
        No. {world.number}
      </text>
      <path d="M-250-26q22-12 44 0t44 0t44 0M-250 0q22-12 44 0t44 0t44 0M-250 26q22-12 44 0t44 0t44 0" strokeWidth="3.5" />
    </motion.svg>
  );
}
