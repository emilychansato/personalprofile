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
          I&apos;m an incoming Grade 12 student, a three-time national karate champion, and someone who&apos;s spent the last
          few years learning that most of what actually shapes a person{" "}
          <span className="font-serif text-primary italic">doesn&apos;t fit on a résumé</span>. This archive is
          organized the way my life actually feels — not chronologically, but by the different worlds I move
          between.
        </motion.p>
        <p className="font-signature mt-8 text-lg text-primary">— Emily</p>
      </div>
    </section>
  );
}
