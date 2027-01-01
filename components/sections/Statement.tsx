"use client";

import { motion } from "framer-motion";
import { Fragment, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// One oversized sentence with small drawn objects set into the line. The
// words arrive one after another as the section scrolls into view.

const INK = "#590d2a";

// Die-cut stickers: a white edge, flat colour and a slight tilt. The white
// edge is the same shapes drawn again underneath with a much thicker stroke.
function Sticker({ tilt, children }: { tilt: number; children: ReactNode }) {
  return (
    <motion.span
      aria-hidden
      className="mx-1 inline-block align-[-0.35em]"
      style={{ rotate: tilt }}
      whileHover={{ rotate: -tilt, scale: 1.25 }}
      transition={{ type: "spring", stiffness: 320, damping: 12 }}
    >
      <svg
        viewBox="-5 -5 58 58"
        className="h-[1.5em] w-[1.5em] drop-shadow-[0_2px_0_rgba(89,13,42,0.18)]"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g stroke="#fff" strokeWidth="9" fill="#fff">
          {children}
        </g>
        <g stroke={INK} strokeWidth="2.2">
          {children}
        </g>
      </svg>
    </motion.span>
  );
}

const Mountains = (
  <Sticker tilt={-7}>
    <circle cx="37" cy="12" r="7" fill="#f6c85f" />
    <path d="M3 40 18 15l8 13 6-8 13 20Z" fill="#a9ccb6" />
    <path d="M13 23l5 4 4-3 3 3-7-12Z" fill="#fff" />
  </Sticker>
);
const Laptop = (
  <Sticker tilt={6}>
    <rect x="9" y="9" width="30" height="23" rx="3" fill="#f7c8d0" />
    <path d="M3 37h42l-3 5H6Z" fill="#e6d5f2" />
    <path d="M24 27c-8-5-7-12-3-12 2 0 3 2 3 3 0-1 1-3 3-3 4 0 5 7-3 12Z" fill="#c9354f" />
  </Sticker>
);
const Sparkle = (
  <Sticker tilt={10}>
    <path d="M22 5c2 12 6 16 18 18-12 2-16 6-18 18-2-12-6-16-18-18 12-2 16-6 18-18Z" fill="#f6c85f" />
    <path d="M39 4c.5 4 2 5.5 6 6-4 .5-5.500 2-6 6-.5-4-2-5.500-6-6 4-.5 5.500-2 6-6Z" fill="#f7c8d0" />
  </Sticker>
);
const Friends = (
  <Sticker tilt={-5}>
    <path d="M5 8h30v21H20l-9 8v-8H5Z" fill="#f7c8d0" />
    <path d="M21 21h23v17h-4v7l-8-7H21Z" fill="#e6d5f2" />
    <path d="M14 17h.1M26 17h.1" />
    <path d="M15 22q5 4 10 0" fill="none" />
  </Sticker>
);
const WienerDog = (
  <Sticker tilt={4}>
    <path d="M8 27q-6-2-4-10" fill="none" />
    <path d="M10 32v9M16 33v9M30 33v9M36 32v9" fill="none" />
    <rect x="6" y="23" width="34" height="13" rx="6.5" fill="#c08a60" />
    <ellipse cx="39" cy="20" rx="8" ry="9" fill="#c08a60" />
    <ellipse cx="44" cy="22" rx="6" ry="4" fill="#c08a60" />
    <ellipse cx="35" cy="21" rx="3.500" ry="8" fill="#7d4b30" />
    <path d="M41 17h.1" />
  </Sticker>
);

type Piece = { text: string; className?: string } | { mark: ReactNode };

const italic = "font-serif italic text-primary";

// Same words as the card this replaced.
const PIECES: Piece[] = [
  { text: "I’m a Grade 12 student in" },
  { text: "West Vancouver,", className: italic },
  { mark: Mountains },
  { text: "interested in a future in" },
  { text: "business and technology,", className: italic },
  { mark: Laptop },
  { mark: Sparkle },
  { text: "and always down to meet new people!" },
  { mark: Friends },
  { mark: WienerDog },
];

export function Statement() {
  const reduced = usePrefersReducedMotion();
  let order = 0;

  const reveal = (key: string, children: ReactNode) => {
    const delay = order++ * 0.045;
    return (
      <motion.span
        key={key}
        variants={{ hidden: { opacity: reduced ? 1 : 0.12 }, shown: { opacity: 1, transition: { delay, duration: 0.5 } } }}
      >
        {children}
      </motion.span>
    );
  };

  return (
    <section id="statement" className="bg-background-alt py-28 sm:py-40">
      <motion.div
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.45 }}
        className="mx-auto max-w-4xl px-6 sm:px-8"
      >
        <h2 className="font-serif mb-6 text-2xl text-primary italic sm:text-4xl">Hey!</h2>
        <p className="text-[1.7rem] leading-[1.55] text-foreground sm:text-[2.6rem] sm:leading-[1.5]">
          {PIECES.map((piece, i) => {
            if ("mark" in piece) return <Fragment key={i}>{reveal(`m${i}`, piece.mark)} </Fragment>;
            const words = piece.text.split(" ");
            return words.map((word, w) => (
              <Fragment key={`${i}-${w}`}>
                {reveal(`w${i}-${w}`, <span className={piece.className}>{word}</span>)}{" "}
              </Fragment>
            ));
          })}
        </p>
        <p className="font-signature mt-10 text-2xl text-primary">Emily</p>
      </motion.div>
    </section>
  );
}
