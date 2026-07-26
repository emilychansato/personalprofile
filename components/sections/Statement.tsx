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
        {/* "Hey!" note — was a plain white box that read flat next to the
            rest of the page's archival styling. Reuses the same manila-card
            + die-cut folder-tab + noise-texture language as the Hero card,
            plus a pinned corkboard photo (reusing pin-pushpin.png) and a
            slight tilt, so it reads as a pinned note rather than a form. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="noise shadow-premium-lg relative -rotate-1 border border-border-subtle bg-[#e8dcc8]/40 p-8 sm:p-14"
        >
          <div className="folder-tab font-caption absolute -top-7 left-8 flex h-11 w-40 items-end bg-[#e8dcc8] px-5 pb-2 text-[10px] tracking-widest text-[#4a3d28] sm:left-12">
            Note // 01
          </div>

          <div aria-hidden className="absolute -top-8 right-10 h-16 w-16 rotate-6 opacity-90 sm:right-16">
            <Image src="/homepage/pin-pushpin.png" alt="" fill sizes="64px" className="float-element object-contain" />
          </div>

          <span className="font-caption absolute right-6 bottom-6 text-[9px] tracking-widest text-foreground-subtle opacity-60 sm:right-10">
            Item ref: 008-collector
          </span>

          <h2 className="font-serif border-b border-[#4a3d28]/15 pb-4 text-3xl text-foreground italic sm:text-4xl">
            Hey!
          </h2>
          <motion.p style={{ opacity }} className="mt-6 text-lg leading-loose font-normal text-foreground sm:text-xl">
            I&apos;m an incoming Grade 12 student who built this site to learn how to vibe code. You&apos;ll
            find my different worlds here, so come get to know me!
          </motion.p>
          <p className="font-signature mt-8 border-t border-[#4a3d28]/15 pt-6 text-lg text-primary">— Emily</p>
        </motion.div>
      </div>
    </section>
  );
}
