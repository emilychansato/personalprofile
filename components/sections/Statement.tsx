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
            Stitch homepage mockup's narrative section. Same real bio copy
            that lived here before; only the frame changed. */}
        <div className="shadow-premium relative border border-border-subtle bg-surface p-8 sm:p-14">
          <span className="font-caption absolute top-6 right-6 text-[9px] tracking-widest text-foreground-subtle opacity-60 sm:top-8 sm:right-10">
            Item ref: 008-collector
          </span>
          <h2 className="font-serif border-b border-border-subtle pb-4 text-3xl text-foreground italic sm:text-4xl">
            The Collector&apos;s Note
          </h2>
          <motion.p style={{ opacity }} className="text-xl leading-tight font-medium text-foreground sm:text-2xl">
            This is just{" "}
            <span className="bg-primary px-2 text-primary-foreground italic">a peek into my life</span>.
          </motion.p>
          <motion.p
            style={{ opacity }}
            className="mt-6 text-lg leading-relaxed font-medium text-foreground sm:text-xl"
          >
            I&apos;m an incoming Grade 12 student at Sentinel Secondary School, a three-time national karate
            champion, and someone who&apos;s spent the last few years learning that discipline, work, and curiosity
            all shape a person more than any single title does. This archive is where I put it together.
          </motion.p>
          <p className="font-signature mt-8 border-t border-border-subtle pt-6 text-lg text-primary">— Emily</p>
        </div>
      </div>
    </section>
  );
}
