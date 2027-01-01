"use client";

import { motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// "Emily" written in one line, as if by hand. Tapping it throws the stickers.
const STROKE =
  "M60 26C54 12 30 18 32 34C33 46 46 50 56 45C40 47 20 58 22 74C24 92 52 90 68 70C73 62 80 53 83 57C86 62 80 76 78 84C83 70 94 53 100 57C106 61 98 76 98 84C103 70 114 53 120 57C126 62 113 84 124 84C132 84 141 68 146 57C142 70 136 84 146 84C156 84 170 58 178 34C186 10 176 8 171 24C165 44 158 74 164 83C170 90 182 72 188 58C184 72 180 84 190 84C198 84 206 68 211 57C205 82 197 112 182 117C170 120 169 104 192 94C210 86 226 81 240 68";

const PIECES = Array.from({ length: 20 }, (_, i) => {
  // Fixed fan of directions, so every burst looks full.
  const angle = (-170 + (i % 10) * 17.8 + (i >= 10 ? 9 : 0)) * (Math.PI / 180);
  const reach = i >= 10 ? 210 : 135;
  return { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, spin: (i % 2 ? 1 : -1) * (40 + i * 9) };
});

// Computers have far more room than phones, so throw further there. The name
// sits near the left edge, so most of the extra reach goes right and up.
const WIDE = { left: 1.1, right: 2.6, up: 1.8 };
const NARROW = { left: 1, right: 1, up: 1 };

export function SignatureBurst({ stickers }: { stickers: ReactNode[] }) {
  const reduced = usePrefersReducedMotion();
  const [burst, setBurst] = useState(0);
  const [spread, setSpread] = useState(NARROW);

  return (
    <div className="relative mt-10 w-fit">
      <button
        type="button"
        onClick={() => {
          setSpread(window.matchMedia("(min-width: 1024px)").matches ? WIDE : NARROW);
          setBurst((n) => n + 1);
        }}
        aria-label="Emily. Throw some stickers"
        className="block cursor-pointer text-primary"
      >
        <svg viewBox="12 6 236 118" aria-hidden className="w-40 overflow-visible sm:w-52" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <motion.path
            d={STROKE}
            initial={{ pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ pathLength: { duration: 2.2, ease: "easeInOut" }, opacity: { duration: 0.01 } }}
          />
          <motion.path
            d="M148 42l3-4"
            initial={{ opacity: reduced ? 1 : 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 2.2 }}
          />
        </svg>
      </button>
      <p className="mt-1 text-sm text-foreground-muted">Tap my name</p>

      {burst > 0 && !reduced && (
        <div key={burst} aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 text-[1.5rem] sm:text-[2rem] lg:text-[2.75rem]">
          {PIECES.map((piece, i) => {
            const x = piece.x * (piece.x < 0 ? spread.left : spread.right);
            const y = piece.y * spread.up;
            return (
              <motion.span
                key={i}
                className="absolute"
                initial={{ x: 0, y: 0, scale: 0.2, rotate: 0, opacity: 1 }}
                animate={{ x, y: [0, y, y + 140 * spread.up], scale: 1, rotate: piece.spin, opacity: [1, 1, 0] }}
                transition={{ duration: 2, ease: "easeOut", y: { duration: 2, times: [0, 0.4, 1] }, opacity: { duration: 2, times: [0, 0.75, 1] } }}
              >
                {/* Stickers wait for a "shown" cue from their parent, so give it here. */}
                <motion.span className="block" initial="shown" animate="shown">
                  {stickers[i % stickers.length]}
                </motion.span>
              </motion.span>
            );
          })}
        </div>
      )}
    </div>
  );
}
