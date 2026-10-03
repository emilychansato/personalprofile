"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// Was a static rotated photo of the printed program. Vogue-critic's
// Speaking brainstorm flagged this as the natural spot to add a touchable
// moment mid-page (the cue-card stack at the very end is currently the
// page's only interactive object) -- a click-to-flip card, same rotateY
// 3D-flip idiom SampleQuestionDeck.tsx uses for its "spin to the next
// question" interaction, adapted here into a true front/back flip (0deg
// <-> 180deg) instead of a continuous spin. Front: the real program photo.
// Back: the award's real citation language, pulled from jabc.org/awards/
// (JABC's own wording, not invented) -- "recognizes excellence in the
// development of speaking and presentation skills" and "oratory and
// presentation skills are key to success in business and community
// leadership," plus the $2,500 / four-recipients facts already used
// elsewhere on this page.
export function AwardProgramCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="w-64 sm:w-72" style={{ perspective: 1200 }}>
      <motion.button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? "Show the program photo" : "Show the award citation"}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative block aspect-square w-full -rotate-3 cursor-pointer bg-background-alt p-4 shadow-premium-lg sm:p-5"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-4 sm:inset-5" style={{ backfaceVisibility: "hidden" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
          <img
            src="/worlds/speaking/award-program-listing.jpg"
            alt="The printed BLBC Hall of Fame program, listing this year's JABC Oratory Award recipients"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div
          className="absolute inset-4 flex flex-col items-center justify-center bg-[#f2e8da] p-5 text-center sm:inset-5"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <span className="font-caption text-[10px] tracking-widest text-primary uppercase">
            JABC Award for
          </span>
          <p className="font-serif mt-2 text-xl text-foreground italic sm:text-2xl">Oratory &amp; Presentation Skills</p>
          <p className="mt-3 text-[12px] leading-relaxed text-foreground-muted">
            Recognizes excellence in the development of speaking and presentation skills: skills JABC calls
            key to success in business and community leadership. Four students across BC, $2,500 each.
          </p>
          <span className="font-caption mt-3 text-[9px] text-primary/70 uppercase">Emily Chan-Sato, 2026</span>
        </div>
      </motion.button>
    </div>
  );
}
