"use client";

import { motion, useTransform, useScroll } from "framer-motion";
import { Download, Mail } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { profile } from "@/data/profile";
import { MagnetizeButton } from "@/components/ui/MagnetizeButton";
import DecryptedText from "@/components/ui/DecryptedText";
import { MetallicText } from "@/components/ui/MetallicText";
import { IdentityCard } from "@/components/sections/HeroIdentityPanel";

// The lanyard scene is WebGL + a physics engine — keep it out of the initial
// bundle and never render it server-side. `IdentityCard` (the static "EC"
// panel) covers the gap while the chunk itself is still downloading.
const HeroIdentityPanel = dynamic(() => import("@/components/sections/HeroIdentityPanel"), {
  ssr: false,
  loading: () => <IdentityCard />,
});

// TRIAL — a slow ambient WebGL glow behind the lanyard, in the site's own
// burgundy/blush tones. Same lazy-load pattern as the lanyard itself (no SSR,
// loads after the initial paint). Easy to pull back out if it doesn't earn
// its keep -- confined to this one import + the single JSX line below.
const Aurora = dynamic(() => import("@/components/ui/Aurora"), { ssr: false });

export function Hero() {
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
        className="noise shadow-premium-lg relative z-10 mx-auto w-full max-w-6xl border border-border-subtle bg-[#e8dcc8]/40 p-8 sm:p-12 lg:p-16"
      >
        {/* Same beige as the Speaking folder in the Worlds Index (#e8dcc8)
            instead of the separate --manila token, which didn't match any
            of the five world colors and read as an unrelated tan. */}
        <div className="folder-tab font-caption absolute -top-7 left-8 flex h-11 w-52 items-end bg-[#e8dcc8] px-5 pb-2 text-[10px] tracking-widest text-[#4a3d28] sm:left-12">
          Volume I // 2026
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-end lg:gap-8">
          <motion.div style={{ y: textY, opacity: textOpacity }} className="lg:col-span-7">
            {/* Big cursive wordmark, replacing the mockup's "Creative" script
                treatment with "Portfolio" instead — name stays below, same
                as it already was. TRIAL: gold metallic sweep instead of a
                flat fill — a one-time signature flourish, not reused
                elsewhere on the page. */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-cursive text-6xl leading-none sm:text-7xl lg:text-8xl"
            >
              <MetallicText text="Portfolio" />
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif -ml-1 mt-1 text-3xl leading-[0.9] font-bold tracking-tight text-foreground uppercase sm:text-5xl lg:text-6xl"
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
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              <MagnetizeButton onClick={() => scrollTo("#worlds")}>Explore the archive</MagnetizeButton>
              <button
                onClick={() => scrollTo("#contact")}
                className="link-underline flex items-center gap-1.5 text-sm font-medium text-foreground"
              >
                <Mail className="h-3.5 w-3.5" />
                Come say hi
              </button>
              <a
                href={profile.resumeUrl}
                download
                className="link-underline flex items-center gap-1.5 text-sm font-medium text-foreground-muted"
              >
                <Download className="h-3.5 w-3.5" />
                Résumé
              </a>
            </motion.div>

            <div className="mt-12 flex items-center gap-4 border-t border-border-subtle pt-6">
              <span className="font-caption text-[10px] text-foreground-subtle">Archive No. 2026-01</span>
            </div>
          </motion.div>

          <motion.div
            style={{ y: panelY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[300px] lg:col-span-5 lg:mx-0 lg:ml-auto lg:max-w-[380px] lg:self-start"
          >
            {/* The real, working 3D lanyard sits in the mockup's photo slot —
                kept in full, not swapped for a flat placeholder image. */}
            <div className="relative aspect-[4/6] w-full">
              <div aria-hidden className="pointer-events-none absolute -inset-16 opacity-40 mix-blend-multiply dark:mix-blend-screen">
                <Aurora colorStops={["#6f0f28", "#e9bbc3", "#af2b3e"]} amplitude={0.5} blend={0.7} speed={0.4} />
              </div>
              <HeroIdentityPanel />
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.button
        onClick={() => scrollTo("#worlds")}
        aria-label="Scroll to the archive"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="relative z-10 mt-16 hidden items-center gap-3 self-center text-foreground-subtle sm:flex"
      >
        <motion.span
          className="h-10 w-px bg-border-strong"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          style={{ transformOrigin: "top" }}
        />
        <span className="font-caption text-[11px]">Scroll</span>
      </motion.button>
    </section>
  );
}
