"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

// Real excerpt from the actual one-minute speech transcript (the thesis
// line it closes on), not invented copy. A horizontal scrub handle reveals
// the words up to the handle's position -- genuinely draggable, not a
// scroll-linked reveal, so it's a deliberate second kind of interaction on
// this page rather than another whileInView fade like everything else here.
const EXCERPT = "The difference between an idea and success is the courage to act on it.";
const WORDS = EXCERPT.split(" ");

export function SpeechExcerptScrubber() {
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [revealedCount, setRevealedCount] = useState(WORDS.length);

  function updateFromClientX(clientX: number) {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    x.set(ratio * rect.width);
    setRevealedCount(Math.max(1, Math.round(ratio * WORDS.length)));
  }

  return (
    <div className="mx-auto max-w-md px-6 sm:px-8">
      <span className="font-caption text-[10px] text-primary uppercase">From the speech itself</span>
      <div
        ref={trackRef}
        className="relative mt-4 h-1 cursor-pointer rounded-full bg-border-strong"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons !== 1) return;
          updateFromClientX(e.clientX);
        }}
      >
        <motion.div
          className="absolute top-1/2 h-4 w-4 -translate-y-1/2 cursor-grab rounded-full border-2 border-background bg-primary shadow-premium active:cursor-grabbing"
          style={{ x }}
          drag="x"
          dragConstraints={trackRef}
          dragElastic={0}
          dragMomentum={false}
          onDrag={(_, info) => updateFromClientX(info.point.x)}
        />
      </div>
      <p className="font-signature mt-6 text-xl leading-relaxed text-foreground italic sm:text-2xl">
        {WORDS.map((word, i) => (
          <span key={i} className={i < revealedCount ? "opacity-100" : "opacity-10"}>
            {word}{" "}
          </span>
        ))}
      </p>
      <p className="font-caption mt-3 text-[9px] tracking-widest text-foreground-subtle uppercase">
        Drag the line to scrub through it
      </p>
    </div>
  );
}
