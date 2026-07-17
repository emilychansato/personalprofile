"use client";

import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download, Mail, Sparkles } from "lucide-react";
import { useRef } from "react";
import { profile } from "@/data/profile";
import { useTypewriter } from "@/hooks/useTypewriter";
import { ParticleField } from "@/components/ui/ParticleField";

export function Hero() {
  const text = useTypewriter({ words: profile.taglines });
  const ref = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(30);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mouseX}% ${mouseY}%, color-mix(in srgb, var(--primary) 14%, transparent), transparent 70%)`;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const blobLeftY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const blobRightY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const avatarY = useTransform(scrollYProgress, [0, 1], [0, 30]);

  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
    >
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,color-mix(in_srgb,var(--primary)_16%,transparent),transparent)]" />
      <motion.div className="pointer-events-none absolute inset-0 -z-10" style={{ backgroundImage: spotlight }} />

      <ParticleField className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />

      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden" aria-hidden>
        <motion.div style={{ y: blobLeftY }} className="absolute -left-40 top-10">
          <div className="animate-blob h-[30rem] w-[30rem] bg-primary/25 opacity-40 blur-[110px]" />
        </motion.div>
        <motion.div style={{ y: blobRightY }} className="absolute -right-32 top-1/4">
          <div
            className="animate-blob h-[26rem] w-[26rem] bg-accent/25 opacity-40 blur-[110px]"
            style={{ animationDelay: "-8s" }}
          />
        </motion.div>
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <motion.div style={{ y: contentY, opacity: contentOpacity }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Team Canada Karate Athlete
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-balance text-foreground sm:text-6xl lg:text-[4.2rem]"
          >
            Hi, I&apos;m <span className="text-gradient">{profile.firstName}</span>.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 flex h-9 items-center text-xl font-medium text-foreground-muted sm:text-2xl"
          >
            <span>{text}</span>
            <span className="ml-0.5 inline-block h-6 w-[2px] animate-pulse bg-primary sm:h-7" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => scrollTo("#highlights")}
              className="group relative overflow-hidden rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-premium transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span className="relative z-10">View Highlights</span>
              <span className="absolute inset-0 -z-0 translate-x-[-100%] bg-gradient-to-r from-accent to-primary transition-transform duration-500 group-hover:translate-x-0" />
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="flex items-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </button>
            <a
              href={profile.resumeUrl}
              download
              className="flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-foreground-muted transition-all hover:-translate-y-0.5 hover:text-foreground"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: avatarY }} className="relative mx-auto aspect-square w-full max-w-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-full w-full"
        >
          <div className="animate-float-slow absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-primary via-accent to-primary opacity-90 shadow-premium-lg" />
          <div className="glass noise absolute inset-[3px] flex items-center justify-center rounded-[2.4rem] border border-white/20">
            <span className="font-display text-7xl font-semibold text-white drop-shadow-sm sm:text-8xl">
              {profile.avatarInitials}
            </span>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="glass shadow-premium absolute -bottom-5 -left-6 rounded-2xl border border-border-subtle px-4 py-3"
          >
            <p className="text-xs font-medium text-foreground-subtle">National Titles</p>
            <p className="font-display text-2xl font-semibold text-foreground">3×</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.6 }}
            className="glass shadow-premium absolute -right-5 -top-5 rounded-2xl border border-border-subtle px-4 py-3"
          >
            <p className="text-xs font-medium text-foreground-subtle">Since</p>
            <p className="font-display text-2xl font-semibold text-foreground">2022</p>
          </motion.div>
        </motion.div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo("#about")}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-foreground-subtle"
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.2em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="flex h-9 w-6 items-start justify-center rounded-full border border-border-strong p-1.5"
        >
          <ArrowDown className="h-3 w-3" />
        </motion.span>
      </motion.button>
    </section>
  );
}
