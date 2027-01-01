"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// The deck fanning open. Cards with a question are real ones from the box;
// the others stay blurred, since there are fifty in the deck.
// Two hands of cards, so every real question can be read.
const HANDS: (string | null)[][] = [
  [
    "Would people still act morally if nobody was watching?",
    null,
    "Is it worse to do harm or to allow harm?",
    null,
  ],
  [
    "Are we born with a purpose, or is it up to ourselves to find it?",
    null,
    "If aliens visited Earth, what would they think is the strangest human behavior?",
    null,
    "To what extent does admiring or idolizing someone become harmful to ourselves?",
  ],
];
const DECK = HANDS.flat();

// Filler shapes only, never readable: blurred past recognition.
const HIDDEN = "Keep this one for the table, draw it when you are ready";

function Face({ question, big = false }: { question: string | null; big?: boolean }) {
  return (
    <span
      className="absolute inset-0 block bg-cover bg-center"
      style={{ backgroundImage: "url(/worlds/creating/mind-over-media-card-back.jpg)" }}
    >
      <span className="absolute inset-x-[19%] inset-y-[16%] flex items-center justify-center text-center">
        <span
          aria-hidden={!question}
          className={`font-signature block leading-snug text-[#241b16] italic ${big ? "text-sm sm:text-lg" : "text-[6px] sm:text-[9.5px]"} ${
            question ? "" : "select-none blur-[3px] sm:blur-[4px]"
          }`}
        >
          {question ?? HIDDEN}
        </span>
      </span>
    </span>
  );
}

export function CardFan() {
  const reduced = usePrefersReducedMotion();
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#f6eeea]">
      <p className="font-serif absolute inset-x-0 top-2 text-center text-sm text-[#590d2a] italic sm:top-4 sm:text-lg">
        Pull a card from our printed deck
      </p>
      {HANDS.map((hand, row) =>
        hand.map((question, j) => {
          const index = row * HANDS[0].length + j;
          const offset = j - (hand.length - 1) / 2;
          const spread = {
            x: `${-50 + offset * 88}%`,
            y: `${offset * offset * 2.5}%`,
            rotate: offset * 6,
          };
          return (
            <motion.button
              key={index}
              type="button"
              onClick={() => setPicked(index)}
              aria-label={question ?? "A hidden card"}
              className={`absolute left-1/2 h-[39%] cursor-pointer shadow-[0_4px_10px_rgba(0,0,0,0.22)] ${row === 0 ? "top-[13%]" : "top-[52%]"}`}
              style={{ aspectRatio: "5 / 7", zIndex: j }}
              initial={reduced ? spread : { x: "-50%", y: "0%", rotate: 0 }}
              animate={spread}
              transition={{ type: "spring", stiffness: 70, damping: 13, delay: 0.25 + index * 0.04 }}
              whileHover={{ scale: 1.08, zIndex: 10 }}
            >
              <Face question={question} />
            </motion.button>
          );
        }),
      )}

      <AnimatePresence>
        {picked !== null && (
          <motion.button
            type="button"
            onClick={() => setPicked(null)}
            aria-label="Put the card back"
            className="absolute inset-0 z-20 flex cursor-pointer items-center justify-center bg-[#1b0a10]/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.span
              className="relative block h-[90%]"
              style={{ aspectRatio: "5 / 7" }}
              initial={reduced ? false : { rotateY: 90, y: 60 }}
              animate={{ rotateY: 0, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Face question={DECK[picked]} big />
            </motion.span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
