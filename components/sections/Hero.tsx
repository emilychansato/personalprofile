"use client";

import { motion, useTransform, useScroll } from "framer-motion";
import { Download, Mail, ArrowDownCircle } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { preload } from "react-dom";
import { profile } from "@/data/profile";
import { MagnetizeButton } from "@/components/ui/MagnetizeButton";
import DecryptedText from "@/components/ui/DecryptedText";
import { IdentityCard } from "@/components/sections/HeroIdentityPanel";

// The lanyard scene is WebGL + a physics engine — keep it out of the initial
// bundle and never render it server-side. `IdentityCard` (the static "EC"
// panel) covers the gap while the chunk itself is still downloading.
// Start fetching the chunk as soon as this file runs, not when the hero mounts.
const loadIdentityPanel = () => import("@/components/sections/HeroIdentityPanel");
if (typeof window !== "undefined") void loadIdentityPanel();

const HeroIdentityPanel = dynamic(loadIdentityPanel, {
  ssr: false,
  loading: () => <IdentityCard />,
});

export function Hero() {
  // The lanyard's files are requested with the page itself, side by side,
  // instead of one after another once the 3D scene has started.
  preload("/lanyard/card.glb", { as: "fetch", crossOrigin: "anonymous" });
  for (const src of ["/lanyard/card-base.webp", "/lanyard/profile-front.jpg", "/lanyard/lanyard.png"]) {
    preload(src, { as: "image", crossOrigin: "anonymous" });
  }

  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const panelY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 py-32 sm:px-10 sm:py-40 lg:px-16"
    >
      {/* Oversized ghost watermark — "cover story" typography overlap, straight out of the Stitch hero. */}
      <span
        aria-hidden
        className="font-serif pointer-events-none absolute top-10 right-4 z-0 -mr-4 hidden select-none text-[11rem] leading-none text-primary/10 italic sm:block sm:text-[14rem] lg:right-10 lg:text-[18rem]"
      >
        Sato
      </span>

      {/* The whole hero as one manila folder, per the Stitch homepage mockup
          (references/stitch-home-v1) — folder tab up top, real content
          filling the card instead of the mockup's placeholder copy/photo. */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="noise shadow-premium-lg relative z-10 mx-auto w-full max-w-6xl border border-border-subtle bg-[#e8dcc8]/40 p-4 sm:p-12 lg:p-16 dark:bg-[#e8dcc8]/60"
      >
        {/* Same beige as the Speaking folder in the Worlds Index (#e8dcc8)
            instead of the separate --manila token, which didn't match any
            of the five world colors and read as an unrelated tan. */}
        {/* Ref.17 — one subtle paper-grain texture detail, confined to this
            folder tab only (see `.folder-tab-grain` in globals.css). Not
            applied anywhere else on the site. */}
        <div className="folder-tab folder-tab-grain font-caption absolute -top-7 left-8 flex h-11 w-52 items-end bg-[#e8dcc8] px-5 pb-2 text-[10px] tracking-widest text-[#4a3d28] sm:left-12">
          Volume I // 2026
        </div>

        {/* grid-cols-7/5 runs horizontally at every width now (was
            grid-cols-1 -> lg:grid-cols-12, fully stacked below lg) -- per
            request, the folder stays side-by-side (text | lanyard) even on
            phones instead of the photo dropping underneath. */}
        <div className="grid grid-cols-12 items-center gap-3 sm:gap-8 lg:items-end lg:gap-8">
          <motion.div style={{ y: textY, opacity: textOpacity }} className="col-span-7">
            {/* Small cursive kicker instead of the earlier oversized/gold
                "Portfolio" treatment — that competed with the name below it
                for visual weight (a filler word shouldn't outrank the actual
                headline). This is now just a quiet lead-in. */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-cursive text-lg leading-none text-primary sm:text-3xl"
            >
              Portfolio
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif -ml-1 mt-1 text-xl leading-[0.95] font-bold tracking-tight text-foreground uppercase sm:text-5xl lg:text-6xl"
            >
              <DecryptedText
                text="Emily"
                animateOn="mount"
                sequential
                revealDirection="start"
                speed={180}
                scrambleSpeed={30}
                encryptedClassName="text-foreground-subtle"
              />
              <br />
              <DecryptedText
                text="Chan-Sato"
                animateOn="mount"
                sequential
                revealDirection="start"
                speed={100}
                scrambleSpeed={30}
                parentClassName="text-primary italic"
                encryptedClassName="text-foreground-subtle not-italic"
              />
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mt-12 sm:gap-x-8 sm:gap-y-4"
            >
              <MagnetizeButton onClick={() => scrollTo("#worlds")}>Start here</MagnetizeButton>
              {/* Vogue-critic's traffic read: most visitors click into a
                  World from here and never scroll the homepage itself past
                  the Worlds grid/Moments preview, so everything below that
                  (ArchivalFragments, the corkboard of smaller personal
                  notes) goes mostly unseen. A direct link straight to it,
                  alongside the existing "come say hi"/resume links, gives
                  people who aren't ready to commit to a World yet a second,
                  lower-stakes way into the page. */}
              <button
                onClick={() => scrollTo("#archival-fragments")}
                className="link-underline flex items-center gap-1.5 text-xs font-medium text-foreground sm:text-sm"
              >
                <ArrowDownCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                Get to know me
              </button>
              <button
                onClick={() => scrollTo("#contact")}
                className="link-underline flex items-center gap-1.5 text-xs font-medium text-foreground sm:text-sm"
              >
                <Mail className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                Come say hi
              </button>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline flex items-center gap-1.5 text-xs font-medium text-foreground-muted sm:text-sm"
              >
                <Download className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                Résumé
              </a>
            </motion.div>

            <div className="mt-4 hidden items-center gap-4 border-t border-border-subtle pt-6 sm:mt-12 sm:flex">
              <span className="font-caption text-[10px] text-foreground-subtle">Archive No. 2026-01</span>
            </div>
          </motion.div>

          <motion.div
            style={{ y: panelY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative col-span-5 mx-auto w-full max-w-[150px] self-center sm:max-w-[300px] lg:mx-0 lg:ml-auto lg:max-w-[380px] lg:self-start"
          >
            {/* The real, working 3D lanyard sits in the mockup's photo slot —
                kept in full, not swapped for a flat placeholder image. */}
            <div className="relative aspect-[4/6] w-full">
              <HeroIdentityPanel />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Was hidden entirely below sm -- mobile landed straight on the
          folder card with nothing below it hinting there was more to see,
          reading as an awkward dead-end. Now shown at every width; mobile
          gets a shorter line and tighter top margin since there's less
          vertical room to spare than on desktop. */}
      <motion.button
        onClick={() => scrollTo("#worlds")}
        aria-label="Scroll to the archive"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="relative z-10 mt-8 flex items-center gap-3 self-center text-foreground-subtle sm:mt-16"
      >
        <motion.span
          className="h-6 w-px bg-border-strong sm:h-10"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          style={{ transformOrigin: "top" }}
        />
        {/* Gentle continuous nudge once the entrance settles -- same idle
            "this is alive, scroll it" cue as the Work Chronology's own arrow
            nudge, just vertical here since this points down instead of
            sideways. */}
        <motion.span
          className="font-caption text-[11px]"
          animate={{ y: [0, 4, 0] }}
          transition={{ delay: 1.9, duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          Scroll
        </motion.span>
      </motion.button>
    </section>
  );
}
