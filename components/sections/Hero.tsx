"use client";

import { motion, useTransform, useScroll } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { useRef } from "react";
import { profile } from "@/data/profile";
import { useTilt } from "@/hooks/useTilt";
import { MagneticButton } from "@/components/ui/MagneticButton";
import TextType from "@/components/ui/TextType";
import DecryptedText from "@/components/ui/DecryptedText";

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

      <div className="relative z-10 grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-center lg:gap-8">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
            className="chip font-caption rotate-[-2deg] text-sm font-bold"
          >
            <TextType as="span" text="Hey, it's..." typingSpeed={300} initialDelay={0} loop={false} />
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
              speed={900}
              scrambleSpeed={30}
              encryptedClassName="text-foreground-subtle"
            />
            <br />
            <DecryptedText
              text="Chan-Sato"
              animateOn="view"
              sequential
              revealDirection="center"
              speed={500}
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
              Meet me — the person behind the{" "}
              <span className="bg-primary px-2 text-primary-foreground italic">achievements</span>.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-4 text-sm leading-relaxed text-foreground-muted"
            >
              I&apos;m an incoming Grade 12 student at Sentinel Secondary School, a three-time national karate champion, and
              someone who&apos;s spent the last few years learning that discipline, work, and curiosity all shape a
              person more than any single title does. This archive is where I put it together.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="shadow-premium absolute -right-4 -bottom-20 hidden w-48 rotate-3 bg-surface p-5 md:block"
            >
              <p className="font-signature text-base leading-tight text-primary">
                &ldquo;Discipline isn&apos;t a mood — it&apos;s something you show up for.&rdquo;
              </p>
              <span className="font-caption mt-2 block text-[8px] opacity-40">— a note to myself</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-24 flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-16"
          >
            <MagneticButton onClick={() => scrollTo("#worlds")}>Explore the archive</MagneticButton>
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
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[300px] lg:col-span-5 lg:mx-0 lg:ml-auto"
        >
          <motion.div
            ref={tiltRef}
            onPointerMove={handleTiltMove}
            onPointerLeave={handleTiltLeave}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            className="noise shadow-premium-lg relative aspect-[4/6] w-full overflow-hidden border-[10px] border-surface bg-primary"
          >
            <span className="font-serif absolute -top-3 left-4 text-[7rem] leading-none text-primary-foreground/90 italic sm:text-[8rem]">
              {profile.avatarInitials}
            </span>
            <span className="absolute inset-3 border border-primary-foreground/25" aria-hidden />
          </motion.div>
          <div className="font-caption absolute -bottom-5 -left-8 z-20 h-40 bg-primary p-4 text-[10px] tracking-widest text-primary-foreground [writing-mode:vertical-rl]">
            Archive 01 // 2026
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo("#worlds")}
        aria-label="Scroll to the archive"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="relative z-10 mt-20 hidden items-center gap-3 text-foreground-subtle sm:mt-16 sm:flex"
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
