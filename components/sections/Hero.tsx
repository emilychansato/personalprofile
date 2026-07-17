"use client";

import { motion, useTransform, useScroll } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { useRef } from "react";
import { profile } from "@/data/profile";
import { useTilt } from "@/hooks/useTilt";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { ref: tiltRef, rotateX, rotateY, handlePointerMove: handleTiltMove, handlePointerLeave: handleTiltLeave } =
    useTilt(6);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const panelY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" ref={sectionRef} className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 sm:px-8 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-8">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="lg:pt-6">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground-subtle"
          >
            {profile.location} — Grade 11
          </motion.p>

          <h1 className="mt-6 text-[2.75rem] leading-[1.05] font-semibold tracking-tight text-foreground sm:text-6xl lg:text-[4rem]">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              Three-time national champion.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif mt-1 block text-primary italic"
            >
              Still finishing homework
              <span className="editorial-caret h-[0.75em] w-[2px] translate-y-[0.1em] bg-primary not-italic" />
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-8 max-w-md text-base leading-relaxed text-foreground-muted"
          >
            Grade 11 at Sentinel Secondary School. On Canada&apos;s national karate team since 2022. Over 1,300
            hours of paid work before finishing high school.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <MagneticButton onClick={() => scrollTo("#highlights")}>View the record</MagneticButton>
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
        </motion.div>

        <motion.div
          style={{ y: panelY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[280px] lg:mx-0 lg:mt-2"
        >
          <motion.div
            ref={tiltRef}
            onPointerMove={handleTiltMove}
            onPointerLeave={handleTiltLeave}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            className="noise relative aspect-[4/5] w-full overflow-hidden border border-border-strong bg-primary"
          >
            <span className="font-serif absolute -top-3 left-4 text-[7rem] italic leading-none text-primary-foreground/90 sm:text-[8rem]">
              {profile.avatarInitials}
            </span>
            <span className="absolute inset-3 border border-primary-foreground/25" aria-hidden />
          </motion.div>
          <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-foreground-subtle">
            Team Canada · Est. 2022
          </p>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo("#statement")}
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="mt-16 hidden items-center gap-3 px-6 text-foreground-subtle sm:mt-24 sm:flex sm:px-8 lg:mx-auto lg:max-w-6xl"
      >
        <motion.span
          className="h-10 w-px bg-border-strong"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          style={{ transformOrigin: "top" }}
        />
        <span className="text-[11px] font-medium uppercase tracking-[0.2em]">Scroll</span>
      </motion.button>
    </section>
  );
}
