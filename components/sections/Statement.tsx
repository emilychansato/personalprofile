"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// One oversized sentence with small drawn objects set into the line. The
// words arrive one after another as the section scrolls into view.

const INK = "var(--primary)";

function Mark({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 48 48"
      className="mx-1 inline-block h-[1.15em] w-[1.15em] -rotate-3 align-[-0.22em] transition-transform duration-500 hover:rotate-6"
      fill="none"
      stroke={INK}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const Mountains = (
  <Mark>
    <path d="M4 38 18 14l8 13 6-8 12 19Z" fill="var(--accent)" />
    <path d="M13 23l5 4 4-3" />
  </Mark>
);
const Belt = (
  <Mark>
    <path d="M5 20h38v8H5Z" fill="var(--accent)" />
    <path d="M20 19h9v10h-9ZM22 29l-8 13M27 29l8 13" />
  </Mark>
);
const Window = (
  <Mark>
    <rect x="5" y="9" width="38" height="30" rx="4" fill="var(--accent)" />
    <path d="M5 17h38M10 13h.1M15 13h.1M17 27l-4 4 4 4M31 27l4 4-4 4" />
  </Mark>
);
const Bubble = (
  <Mark>
    <path d="M7 10h34v23H23l-10 8v-8H7Z" fill="var(--accent)" />
    <path d="M16 22h.1M24 22h.1M32 22h.1" />
  </Mark>
);

type Piece = { text: string; className?: string; href?: string } | { mark: ReactNode };

const italic = "font-serif italic text-primary";
const pill = "font-mono rounded-md border border-border-strong bg-surface px-2 py-0.5 text-[0.72em]";

const PIECES: Piece[] = [
  { text: "Hey! I’m" },
  { text: "Emily,", className: italic },
  { text: "a Grade 12 student in West Vancouver" },
  { mark: Mountains },
  { text: "who trains with" },
  { text: "Team Canada karate", className: italic, href: "/worlds/karate" },
  { mark: Belt },
  { text: "and builds web apps like" },
  { text: "Homeroom", className: pill, href: "/worlds/creating/homeroom" },
  { text: "and" },
  { text: "KarateOS", className: pill, href: "/worlds/creating/karate-log" },
  { mark: Window },
  { text: "I’m interested in a future in business and technology, and always down to meet new people!" },
  { mark: Bubble },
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
        <h2 className="sr-only">Hey!</h2>
        <p className="text-[1.7rem] leading-[1.55] text-foreground sm:text-[2.6rem] sm:leading-[1.5]">
          {PIECES.map((piece, i) => {
            if ("mark" in piece) return <Fragment key={i}>{reveal(`m${i}`, piece.mark)} </Fragment>;
            if (piece.href || piece.className === pill) {
              return (
                <Fragment key={i}>
                  {reveal(
                    `l${i}`,
                    <Link href={piece.href!} className={`${piece.className} underline-offset-4 hover:underline`}>
                      {piece.text}
                    </Link>
                  )}{" "}
                </Fragment>
              );
            }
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
