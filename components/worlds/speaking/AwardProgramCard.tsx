"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";

// Was a square card -- back-face content (title + body + footer) genuinely
// didn't fit a square at this size and visibly bled past the edges.
// Rebuilt taller (aspect-[3/4]) with a certificate-style gold-rule frame
// (the same #c9b06a tone FirstDayBadge/receipt-style objects already use
// elsewhere on this site) instead of cramming everything into a square,
// and the "tap to flip" affordance is now a persistent, always-visible
// corner badge instead of only a caption people weren't reading.
export function AwardProgramCard() {
  // Defaults to showing the citation (the back face, rotateY 180deg) --
  // per feedback, the photo should be the thing a visitor flips *to*, not
  // the thing they see by default. The flip badge lives on this default
  // face now, not the photo, since it has to invite flipping from wherever
  // a visitor actually starts.
  const [flipped, setFlipped] = useState(true);

  return (
    <div className="w-60 sm:w-64" style={{ perspective: 1200 }}>
      <motion.button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? "Show the program photo" : "Show the award citation"}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative block aspect-[3/4] w-full -rotate-2 cursor-pointer bg-background-alt shadow-premium-lg"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front: the real program photo, zoomed in slightly and brightened
            -- the original scan read dim and a bit distant at this size. */}
        <div
          className="absolute inset-3 overflow-hidden sm:inset-4"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
          <img
            src="/worlds/speaking/award-program-listing.jpg"
            alt="The printed BLBC Hall of Fame program, listing this year's JABC Oratory Award recipients"
            loading="lazy"
            decoding="async"
            className="h-full w-full scale-110 object-cover object-top"
            style={{ filter: "brightness(1.12) contrast(1.05)" }}
          />
        </div>

        {/* Back: the award's real citation language, pulled from
            jabc.org/awards/ (JABC's own wording, not invented) --
            "recognizes excellence in the development of speaking and
            presentation skills" and "oratory and presentation skills are
            key to success in business and community leadership," plus the
            $2,500 / four-recipients facts already used elsewhere on this
            page. Certificate framing: a gold double-rule border, a small
            flourish above the title, generous margins so nothing crowds
            the edge. */}
        <div
          className="absolute inset-3 flex flex-col items-center justify-center border border-[#c9b06a] bg-[#f6f1e2] px-5 py-6 text-center sm:inset-4"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="absolute inset-2 border border-[#c9b06a]/50" aria-hidden />
          <span aria-hidden className="text-sm text-[#c9b06a]">
            ✦
          </span>
          <span className="font-caption mt-2 text-[9px] tracking-[0.15em] text-primary uppercase">
            JABC Award for
          </span>
          <p className="font-serif mt-1.5 text-lg leading-tight text-[#241b16] italic">
            Oratory &amp;
            <br />
            Presentation Skills
          </p>
          <div className="mt-3 h-px w-10 bg-[#c9b06a]" aria-hidden />
          <p className="mt-3 text-[10.5px] leading-relaxed text-[#241b16]/75">
            Recognizes excellence in the development of speaking and presentation skills: skills JABC calls
            key to success in business and community leadership.
          </p>
          <p className="mt-2 text-[10.5px] leading-relaxed text-[#241b16]/75">Four students across BC, $2,500 each.</p>
          <span className="font-caption mt-3 text-[9px] text-primary/80 uppercase">Emily Chan-Sato &middot; 2026</span>

          {/* The flip badge lives here now, on the default-visible face --
              it has to invite flipping from wherever a visitor actually
              starts. Pop + color pulse (scale and a cycling boxShadow/color
              between burgundy and gold) instead of sitting still, since a
              static badge wasn't obvious enough on its own. */}
          <motion.div
            aria-hidden
            className="absolute right-2 bottom-2 flex h-8 w-8 items-center justify-center rounded-full bg-background shadow-premium"
            animate={{
              scale: [1, 1.18, 1],
              color: ["#590d2a", "#c9b06a", "#590d2a"],
              boxShadow: [
                "0 0 0 0 rgba(89,13,42,0.4)",
                "0 0 0 8px rgba(89,13,42,0)",
                "0 0 0 0 rgba(89,13,42,0)",
              ],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <RotateCw className="h-4 w-4" />
          </motion.div>
        </div>
      </motion.button>
    </div>
  );
}
