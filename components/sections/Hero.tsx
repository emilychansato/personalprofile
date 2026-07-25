"use client";

import { motion, useTransform, useScroll } from "framer-motion";
import { Download, Mail } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { profile } from "@/data/profile";
import { MagnetizeButton } from "@/components/ui/MagnetizeButton";
import TextType from "@/components/ui/TextType";
import DecryptedText from "@/components/ui/DecryptedText";
import { IdentityCard } from "@/components/sections/HeroIdentityPanel";

// The lanyard scene is WebGL + a physics engine — keep it out of the initial
// bundle and never render it server-side. `IdentityCard` (the static "EC"
// panel) covers the gap while the chunk itself is still downloading.
const HeroIdentityPanel = dynamic(() => import("@/components/sections/HeroIdentityPanel"), {
  ssr: false,
  loading: () => <IdentityCard />,
});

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
        className="noise shadow-premium-lg relative z-10 mx-auto w-full max-w-6xl border border-border-subtle bg-accent/25 p-8 sm:p-12 lg:p-16"
      >
        <div className="folder-tab font-caption absolute -top-7 left-8 flex h-11 w-52 items-end bg-accent px-5 pb-2 text-[10px] tracking-widest text-primary sm:left-12">
          Volume I // 2026
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-end lg:gap-8">
          <motion.div style={{ y: textY, opacity: textOpacity }} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
              className="chip font-caption rotate-[-2deg] text-sm font-bold"
            >
              <TextType as="span" text="Hey, it's..." typingSpeed={125} initialDelay={0} loop={false} />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif -ml-1 mt-6 text-[3.25rem] leading-[0.9] font-bold tracking-tight text-foreground uppercase sm:text-8xl lg:text-[6.5rem]"
            >
              <DecryptedText
                text="Emily"
                animateOn="view"
                sequential
                revealDirection="center"
                speed={600}
                scrambleSpeed={30}
                encryptedClassName="text-foreground-subtle"
              />
              <br />
              <DecryptedText
                text="Chan-Sato"
                animateOn="view"
                sequential
                revealDirection="center"
                speed={333}
                scrambleSpeed={30}
                parentClassName="text-primary italic"
                encryptedClassName="text-foreground-subtle not-italic"
              />
            </motion.h1>

            <div className="relative mt-10 max-w-lg">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-xl leading-tight font-medium text-foreground"
              >
                This is just{" "}
                <span className="bg-primary px-2 text-primary-foreground italic">a peek into my life</span>.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="mt-4 text-sm leading-relaxed text-foreground-muted"
              >
                I&apos;m an incoming Grade 12 student at Sentinel Secondary School, a three-time national karate
                champion, and someone who&apos;s spent the last few years learning that discipline, work, and
                curiosity all shape a person more than any single title does. This archive is where I put it
                together.
              </motion.p>
            </div>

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
                Say hello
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
              <HeroIdentityPanel />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="noise shadow-premium-lg relative z-20 mt-8 w-48 rotate-3 border border-border-subtle bg-surface p-5 sm:ml-auto"
            >
              <p className="font-signature text-base leading-tight text-primary">
                &ldquo;Discipline isn&apos;t a mood — it&apos;s something you show up for.&rdquo;
              </p>
              <span className="font-caption mt-2 block text-[8px] opacity-40">— a note to myself</span>
            </motion.div>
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
