"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Statement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.35"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);

  return (
    <section id="statement" ref={ref} className="bg-background-alt py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <motion.p style={{ opacity }} className="text-2xl leading-snug font-medium text-foreground sm:text-[2.15rem]">
          I train because I chose to, not because someone made me.{" "}
          <span className="font-serif text-primary italic">Karate taught me that discipline isn&apos;t a mood</span>{" "}
          — it&apos;s something you show up for on the days you don&apos;t feel like it. I bring that to the dojo, to
          work, and to school, and I&apos;m still figuring out where it takes me next.
        </motion.p>
        <p className="mt-8 text-sm font-medium tracking-wide text-foreground-subtle">— Emily</p>
      </div>
    </section>
  );
}
