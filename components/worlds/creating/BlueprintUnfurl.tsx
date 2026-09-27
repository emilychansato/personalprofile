"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

// FirstDay's media area as a real blueprint sheet unrolling from a tube,
// instead of a plain bordered box -- chosen from a side-by-side object
// concept comparison. The tube stays fixed at top; the sheet (grid
// background, corner schematic marks, the video itself) drops open on
// scroll-into-view, like unrolling a real rolled schematic.
export function BlueprintUnfurl({
  fileId,
  title,
  children,
}: {
  fileId: string;
  title: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div ref={ref} className="relative mt-6">
      {/* The tube -- stays put while the sheet unrolls out from under it. */}
      <div
        aria-hidden
        className="relative z-10 h-3.5 w-full rounded-full bg-gradient-to-r from-[#c9b06a] via-[#e0cc84] to-[#c9b06a] shadow-[0_4px_8px_-2px_rgba(0,0,0,0.3)]"
      />

      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        whileInView={{ scaleY: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "top" }}
        className="relative overflow-hidden border border-[#2c4d68] bg-[#1c3a52] p-4"
      >
        {/* Blueprint grid -- the fine ruled background real schematics have. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent 0 19px, #2f5570 19px 20px), repeating-linear-gradient(90deg, transparent 0 19px, #2f5570 19px 20px)",
          }}
        />

        <div className="relative flex items-center justify-between">
          <span className="font-mono text-[9px] tracking-[0.15em] text-[#a8c6db] uppercase">
            {fileId} &middot; Schematic
          </span>
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden className="opacity-70">
            <rect x="1" y="1" width="24" height="24" fill="none" stroke="#a8c6db" strokeWidth="1" />
            <line x1="6" y1="13" x2="20" y2="13" stroke="#a8c6db" strokeWidth="1" />
            <line x1="13" y1="6" x2="13" y2="20" stroke="#a8c6db" strokeWidth="1" />
          </svg>
        </div>
        <p className="font-serif relative mt-1 text-lg text-[#eaf3fa] italic">{title}</p>

        <div className="relative mt-3 border border-[#2f5570]">{children}</div>
      </motion.div>
    </div>
  );
}
