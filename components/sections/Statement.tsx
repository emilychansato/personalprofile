"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Statement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.35"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);

  return (
    <section id="statement" ref={ref} className="bg-background-alt py-28 sm:py-36">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        {/* "The Collector's Note" — archival-card treatment adapted from the
            Stitch homepage mockup's narrative section. Text is copied
            verbatim from the mockup (references/stitch-home-v1/layout.html)
            per Emily's explicit request — she prefers it to what was here. */}
        <div className="shadow-premium relative border border-border-subtle bg-surface p-8 sm:p-14">
          <span className="font-caption absolute top-6 right-6 text-[9px] tracking-widest text-foreground-subtle opacity-60 sm:top-8 sm:right-10">
            Item ref: 008-collector
          </span>
          <h2 className="font-serif border-b border-border-subtle pb-4 text-3xl text-foreground italic sm:text-4xl">
            The Collector&apos;s Note
          </h2>
          <motion.p
            style={{ opacity }}
            className="font-mono text-lg leading-loose font-normal text-foreground sm:text-xl"
          >
            I&apos;m an incoming Grade 12 student with a curiosity that outweighs my storage capacity. This archive
            isn&apos;t just a record of achievements; it&apos;s a mapping of movements, from the precision of a
            karate kata to the cadence of public speech.
          </motion.p>
          <motion.p style={{ opacity }} className="font-mono mt-6 text-lg leading-loose font-normal text-foreground sm:text-xl">
            What you see here is a curation of &apos;Volumes&apos;. Each section represents a world I
            inhabit—sometimes simultaneously. I believe in the tactile nature of digital spaces—that pixels should
            feel like paper and interfaces should invite discovery rather than just consumption.
          </motion.p>
          <p className="font-signature mt-8 border-t border-border-subtle pt-6 text-lg text-primary">— Emily</p>
        </div>
      </div>
    </section>
  );
}
