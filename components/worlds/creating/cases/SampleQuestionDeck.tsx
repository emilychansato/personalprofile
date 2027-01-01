"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// A fanned hand of the deck's real question cards instead of a plain
// vertical list -- five overlapping card-stock rectangles rotated a few
// more degrees than the last around a shared bottom pivot, real hand-of-
// cards style. Only the hovered/tapped card lifts to front and reveals its
// full question; the rest sit back showing a plain card-back pattern, same
// as how a real card only turns face-up when you pull it forward.
// Touch-device handling follows this codebase's existing hover-capability
// check (components/ui/LinkPreview.tsx) -- taps hold the card open for a
// beat instead of relying on a hover state that touch devices don't have.
const QUESTIONS = [
  "Would people still act morally if no one was watching?",
  "Are we born with a purpose, or is it up to ourselves to find it?",
  "Is it worse to do harm or to allow harm?",
  "If aliens visited Earth, what would they think is the strangest human behavior?",
  "To what extent does admiring or idolizing someone become harmful to ourselves?",
];

const BASE_ROTATIONS = [-16, -8, 0, 8, 16];

// Q4 (aliens) and Q5 (admiring/idolizing) are the two longest questions in
// the deck -- at the shared text-sm size they overflowed the blank panel
// and ran into the striped border art. Sized down per-card instead of
// shrinking all five, since the other three fit fine at the larger size.
const QUESTION_TEXT_SIZE = ["text-xs", "text-xs", "text-xs", "text-[10px]", "text-[10px]"];

export function SampleQuestionDeck() {
  const [hoverCapable, setHoverCapable] = useState(true);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  // A per-card flip count, not a boolean -- framer-motion tweens rotateY
  // from whatever it currently is to the new target, so incrementing by
  // 360 each time (rather than toggling 0/180) always spins forward in the
  // same direction instead of unwinding back the way it came.
  const [flipCounts, setFlipCounts] = useState<number[]>(() => QUESTIONS.map(() => 0));

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover)");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHoverCapable(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setHoverCapable(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Clicking (or tapping) the card currently in front sends it into a full
  // spin and advances the fan's focus to the next card in sequence -- same
  // fan of five stays put, only which one is lifted to the front changes.
  // Clicking a card that isn't yet in front (desktop, before hovering it)
  // just brings it forward, same as before.
  function handleCardClick(index: number) {
    if (activeIndex !== index) {
      setActiveIndex(index);
      return;
    }
    setFlipCounts((prev) => prev.map((count, i) => (i === index ? count + 1 : count)));
    setActiveIndex((index + 1) % QUESTIONS.length);
  }

  return (
    <div className="flex justify-center py-6">
      <div className="relative flex h-56 w-full max-w-sm items-end justify-center sm:h-64" style={{ perspective: 1200 }}>
        {QUESTIONS.map((question, index) => {
          const rotate = BASE_ROTATIONS[index];
          const isActive = activeIndex === index;
          return (
            <motion.div
              key={question}
              className="absolute bottom-0 h-52 w-36 origin-bottom cursor-pointer select-none overflow-hidden border border-border-strong shadow-[0_10px_20px_-10px_rgba(0,0,0,0.4)] sm:h-60 sm:w-40"
              style={{
                transformOrigin: "bottom center",
                transformStyle: "preserve-3d",
                backgroundImage: "url(/worlds/creating/mind-over-media-card-back.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              initial={{ opacity: 0, y: 20, rotate, rotateY: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                default: { duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] },
                rotateY: { duration: 0.6, ease: "easeInOut" },
              }}
              animate={
                isActive
                  ? { rotate: 0, y: -28, zIndex: 20, rotateY: flipCounts[index] * 360 }
                  : { rotate, y: 0, zIndex: index, rotateY: flipCounts[index] * 360 }
              }
              whileHover={hoverCapable ? { rotate: 0, y: -28, zIndex: 20 } : undefined}
              onClick={() => handleCardClick(index)}
            >
              {/* mind-over-media-card-back.jpg is a card template -- a wavy
                  yellow/black striped border around a blank white panel
                  meant for content. Text sits inside that blank panel only
                  (roughly the middle 74% of the card, measured off the
                  actual image), not in an opaque scrim over the whole
                  card, so the striped border art stays visible instead of
                  getting covered up. Every card shows its real question at
                  rest now; lifting (hover/tap) is just for legibility/
                  focus. */}
              <div className="absolute inset-x-[19%] inset-y-[15%] flex flex-col items-center justify-center text-center">
                <span className="font-caption block text-[8px] text-primary">Q{index + 1}</span>
                <p className={`font-signature mt-2 leading-snug text-[#241b16] italic ${QUESTION_TEXT_SIZE[index]}`}>
                  &ldquo;{question}&rdquo;
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
