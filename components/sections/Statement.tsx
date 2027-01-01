"use client";

import { motion } from "framer-motion";
import { SignatureBurst } from "@/components/sections/SignatureBurst";
import { Fragment, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// Emily's greeting, set large, with little die-cut stickers in the line. The
// words arrive one after another and each sticker pops on. Flat colours only.

const INK = "#4a0718";

function Sticker({ tilt, children }: { tilt: number; children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  return (
    <motion.span
      aria-hidden
      className="mx-1 inline-block align-[-0.38em]"
      variants={{
        hidden: { scale: reduced ? 1 : 0, rotate: tilt },
        shown: { scale: 1, rotate: tilt, transition: { type: "spring", stiffness: 320, damping: 14, delay: 0.5 } },
      }}
      whileHover={reduced ? undefined : { scale: 1.25, rotate: -tilt, transition: { duration: 0.2 } }}
    >
      <svg
        viewBox="-6 -6 60 60"
        className="h-[1.6em] w-[1.6em] overflow-visible drop-shadow-[0_3px_4px_rgba(74,7,24,0.22)]"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </motion.span>
  );
}

// The white edge that makes each drawing read as a peel-off sticker.
function Edge({ d }: { d: string }) {
  return <path d={d} fill="#fff" stroke="#fff" strokeWidth="11" />;
}

const Mountain = (
  <Sticker tilt={-7}>
    <Edge d="M2 40 18 12l8 13 6-8 14 23Z" />
    <path d="M2 40 18 12l8 13 6-8 14 23Z" fill="#b9d6c3" />
    <path d="M13 21l5-9 5 8-4 4-3-3Z" fill="#fff" />
    <circle cx="39" cy="9" r="5" fill="#f6c85f" />
  </Sticker>
);
const Books = (
  <Sticker tilt={6}>
    <Edge d="M6 30h36v10H6zM10 20h32v10H10zM8 10h30v10H8z" />
    <path d="M6 30h36v10H6z" fill="#8fb7d9" />
    <path d="M10 20h32v10H10z" fill="#f7c8d0" />
    <path d="M8 10h30v10H8z" fill="#f6c85f" />
    <path d="M13 13v4M17 23v4M12 33v4" />
  </Sticker>
);
const Laptop = (
  <Sticker tilt={-5}>
    <Edge d="M9 10h30v24H9zM3 34h42l-3 7H6z" />
    <rect x="9" y="10" width="30" height="24" rx="3" fill="#d9c8ee" />
    <path d="M3 34h42l-3 7H6Z" fill="#f3ebe6" />
    <path d="M24 29c-9-6-7-13-3-13 2 0 3 2 3 3 0-1 1-3 3-3 4 0 6 7-3 13Z" fill="#fff" />
  </Sticker>
);
const Friends = (
  <Sticker tilt={8}>
    <Edge d="M4 8h32v22H20l-9 8v-8H4zM30 22h15v16h-3v6l-7-6h-5z" />
    <path d="M30 22h15v16h-3v6l-7-6h-5Z" fill="#b9d6c3" />
    <path d="M4 8h32v22H20l-9 8v-8H4Z" fill="#f7c8d0" />
    <path d="M13 17v1M27 17v1M14 22q6 5 12 0" fill="none" />
  </Sticker>
);
const Dog = (
  <Sticker tilt={-4}>
    <Edge d="M6 22h30q2-8 9-6t3 10l-8 4v10h-5v-6H18v6h-5v-8q-9-2-7-10Z" />
    <path d="M9 24Q3 21 4 13" fill="none" stroke="#a8714a" strokeWidth="4" />
    <path d="M13 33v7M18 33v7M30 33v7M35 33v7" fill="none" stroke="#8a5a3c" strokeWidth="4" />
    <rect x="7" y="22" width="32" height="13" rx="6.5" fill="#a8714a" />
    <circle cx="38" cy="22" r="7" fill="#a8714a" />
    <ellipse cx="44" cy="25" rx="6" ry="4" fill="#a8714a" />
    <ellipse cx="34" cy="23" rx="3.5" ry="7" fill="#6e442b" transform="rotate(14 34 23)" />
    <circle cx="40" cy="20" r="1" fill={INK} />
    <circle cx="49" cy="24" r="1.6" fill={INK} />
  </Sticker>
);

// The greeting word for word, with stickers between the phrases.
const PIECES: (string | ReactNode)[] = [
  "I’m a Grade 12 student in West Vancouver,",
  Mountain,
  "interested in a future in business",
  Books,
  "and technology,",
  Laptop,
  "and always down to meet new people!",
  Friends,
  Dog,
];

export function Statement() {
  const reduced = usePrefersReducedMotion();
  let order = 0;

  return (
    <section id="statement" className="bg-background-alt py-28 sm:py-40">
      <motion.div
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.45 }}
        className="mx-auto max-w-4xl px-6 sm:px-8"
      >
        <h2 className="font-serif text-3xl text-primary italic sm:text-5xl">Hey!</h2>
        <p className="mt-6 text-[1.7rem] leading-[1.75] text-foreground sm:text-[2.6rem] sm:leading-[1.65]">
          {PIECES.map((piece, i) => {
            if (typeof piece !== "string") return <Fragment key={i}>{piece} </Fragment>;
            return piece.split(" ").map((word, w) => (
              <Fragment key={`${i}-${w}`}>
                <motion.span
                  variants={{
                    hidden: { opacity: reduced ? 1 : 0.12 },
                    shown: { opacity: 1, transition: { delay: order++ * 0.045, duration: 0.5 } },
                  }}
                >
                  {word}
                </motion.span>{" "}
              </Fragment>
            ));
          })}
        </p>
        <SignatureBurst stickers={[Mountain, Books, Laptop, Friends, Dog]} />
      </motion.div>
    </section>
  );
}
