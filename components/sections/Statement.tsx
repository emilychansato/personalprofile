"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export function Statement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.35"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);

  return (
    <section id="statement" ref={ref} className="bg-background-alt py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        {/* "Hey!" note — back to the original plain card (Emily preferred
            it to the manila/folder-tab rework), just keeping the pinned
            pushpin decoration from that pass. */}
        <div className="shadow-premium relative border border-border-subtle bg-surface p-8 sm:p-14">
          <div aria-hidden className="absolute -top-8 right-10 h-16 w-16 rotate-6 opacity-90 sm:right-16">
            <Image src="/homepage/pin-pushpin.png" alt="" fill sizes="64px" className="float-element object-contain" />
          </div>

          <span className="font-caption absolute top-6 right-6 text-[9px] tracking-widest text-foreground-subtle opacity-60 sm:top-8 sm:right-10">
            Item ref: 008-collector
          </span>
          <h2 className="font-serif border-b border-border-subtle pb-4 text-3xl text-foreground italic sm:text-4xl">
            Hey!
          </h2>
          <motion.p style={{ opacity }} className="font-mono mt-6 text-lg leading-loose font-normal text-foreground sm:text-xl">
            I&apos;m an incoming Grade 12 student who built this site to learn how to vibe code. You&apos;ll
            find my different worlds here, so come get to know me!
          </motion.p>
          <motion.p style={{ opacity }} className="font-serif mt-6 text-lg leading-loose font-normal text-foreground-muted italic sm:text-xl">
            What you see here is a curation of &lsquo;Volumes.&rsquo; Each section represents a world I
            inhabit, sometimes simultaneously. I believe in the tactile nature of digital spaces: that pixels
            should feel like paper and interfaces should invite discovery rather than just consumption.
          </motion.p>
          <p className="font-signature mt-8 border-t border-border-subtle pt-6 text-lg text-primary">— Emily</p>
        </div>
      </div>
    </section>
  );
}
