"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import type { World } from "@/types";
import { useCountUp } from "@/hooks/useCountUp";
import { useTilt } from "@/hooks/useTilt";
import { ImageRain } from "@/components/ui/ImageRain";
import { ShinyPill } from "@/components/ui/ShinyPill";
import { WorkFunNote } from "@/components/worlds/work/WorkFunNote";
import { cn } from "@/lib/utils";

// Swapped from real CAD bills to a single USD $1 bill — the CAD palette
// (blues/greens/purples across denominations) clashed with the site's
// burgundy/cream scheme, and USD's uniform green reads more consistently.
// Rains down once, automatically, the moment this page mounts
// (spawnOnMount), rather than needing a click like the dachshund rain on
// the homepage.
//
// vogue-critic flagged this as the site's most "flashy" moment and it was
// removed for a beat -- Emily explicitly wants it back, so it's staying.
// Restraint is a house style, not a mandate that overrides what she
// actually likes on her own page.
const MONEY_IMAGES = ["/animations/money/new money.jpg"];

// Adapted from Emily's two Stitch "Work World Archive" mockups — the manila
// side-tag, oversized ghost watermark, and stats-banner layout are real to
// both references. The mockups' own narrative content ("creative
// consultancy," "12+ clients," "450 sessions," "2,140 hours logged,"
// "98.2% efficiency") is all invented and doesn't match her real jobs, so
// none of it carries over — only real, confirmed numbers are used here
// (1,400+ hours, ~$30K earned, age 13 — all her own words, not derived).
// "Years of shifts" was dropped from this trio — it's the least striking
// of the four real numbers on file, so the panel leads with the three
// that actually land.
const HERO_STATS = [
  { id: "hours", label: "Paid Hours Logged", value: 1400, prefix: "", suffix: "+" },
  { id: "earned", label: "Earned Since", value: 30, prefix: "$", suffix: "K+" },
  { id: "age", label: "Starting Age", value: 13, prefix: "", suffix: "" },
];

// A real time-clock punch card for "Paid Hours Logged" specifically -- the
// one stat that's actually about clocking in and out, so it gets the one
// physical-object treatment instead of the plain tile the other two stats
// still use.
function PunchCardStat({ stat }: { stat: (typeof HERO_STATS)[number] }) {
  const { ref, value } = useCountUp(stat.value, 2000);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden border border-border-strong bg-background-alt p-6 font-mono"
    >
      {/* Punch holes down the left edge -- a real time card has these
          physically punched through, not printed. */}
      <div className="absolute left-2 top-0 flex h-full flex-col items-center justify-evenly py-3">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} aria-hidden className="h-1.5 w-1.5 rounded-full bg-background" />
        ))}
      </div>

      <div className="pl-4">
        <div className="flex items-center justify-between border-b border-dashed border-border-strong pb-2 text-[8px] tracking-widest text-foreground-subtle uppercase">
          <span>Clock In</span>
          <span>Clock Out</span>
        </div>
        <div ref={ref} className="mt-3 text-center">
          <span className="font-serif block text-4xl text-primary italic">
            {stat.prefix}
            {value.toLocaleString()}
            {stat.suffix}
          </span>
          <span className="font-caption mt-2 block text-[10px] tracking-widest text-foreground-subtle uppercase">
            {stat.label}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function StatTile({ stat, index }: { stat: (typeof HERO_STATS)[number]; index: number }) {
  const { ref, value } = useCountUp(stat.value, 2000);
  const dark = index % 2 === 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        ref={ref}
        className={cn(
          "relative p-6",
          // Was a flat bg-foreground/bg-background-alt alternation -- next to
          // Karate's photo-backed stat tiles this read as plain grey/black
          // with nothing to modulate it. Swapping the "dark" tile to the
          // brand burgundy instead of charcoal injects color instead of
          // more neutral tone, without needing a photo behind it.
          dark ? "bg-primary text-primary-foreground" : "border-l-4 border-primary bg-background-alt"
        )}
      >
        <span className={cn("font-serif block text-4xl italic", dark ? "text-primary-foreground" : "text-primary")}>
          {stat.prefix}
          {value.toLocaleString()}
          {stat.suffix}
        </span>
        <span
          className={cn(
            "font-caption mt-2 block text-[10px] tracking-widest uppercase",
            dark ? "text-primary-foreground/70" : "text-foreground-subtle"
          )}
        >
          {stat.label}
        </span>
      </div>
    </motion.div>
  );
}

export function WorkHero({ world }: { world: World }) {
  const { ref: tiltRef, rotateX, rotateY, handlePointerMove, handlePointerLeave } = useTilt(5);
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <ImageRain
        images={MONEY_IMAGES}
        trigger={0}
        spawnOnMount
        waitForAppLoad
        spawnCount={120}
        minSize={24}
        maxSize={38}
        gravityScale={0.75}
        boundToRef={sectionRef}
      />
      <span
        aria-hidden
        className="font-serif pointer-events-none absolute -top-6 right-0 select-none text-[9rem] leading-none text-primary/[0.06] italic sm:text-[13rem] lg:text-[16rem]"
      >
        {world.label}
      </span>

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
          <div className="lg:w-2/3">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <span className="chip font-caption rotate-[-2deg] text-[11px]">
                <span className="mr-2 font-semibold">{world.number}</span>
                {world.kicker}
              </span>
              <span className="font-caption text-[11px] text-foreground-subtle">FILE_REF: 03_WORK_ARCHIVE</span>
              {/* WorkLessons below always renders id="takeaways" regardless
                  of data/worlds.ts (Work has no `takeaways` field the way
                  Karate/Speaking do) -- so this pill is unconditional. */}
              <ShinyPill href="#takeaways">
                <span aria-hidden className="h-1 w-1 rounded-full bg-primary" />
                skip to takeaways
              </ShinyPill>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif mt-8 text-4xl leading-[1.05] font-semibold text-primary italic sm:text-6xl lg:text-7xl"
            >
              {world.number} {world.label}: {world.subtitle}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-foreground-muted"
            >
              {world.summary}
            </motion.p>

            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {HERO_STATS.map((stat, index) =>
                stat.id === "hours" ? (
                  <PunchCardStat key={stat.id} stat={stat} />
                ) : (
                  <StatTile key={stat.id} stat={stat} index={index} />
                )
              )}
            </div>

            <p className="font-signature mt-6 text-base text-foreground-subtle italic">
              Loving to travel also means having to love clocking in and out.
            </p>

            <WorkFunNote />
          </div>

          <motion.div
            ref={tiltRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            className="relative z-10 w-full max-w-[230px] shrink-0 border-l-8 border-primary bg-background-alt p-5 shadow-premium-lg lg:w-1/5"
          >
            <span className="font-caption block text-[10px] text-primary uppercase">Physical Copy 01</span>
            <div className="relative mt-3 aspect-square w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
              <img
                src="/worlds/work/IMG_3180.jpg"
                alt="In chef whites at Ancora Ambleside, August 2022"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="font-signature mt-4 text-lg text-foreground">We all gotta start somewhere.</p>
            <p className="font-caption mt-1 text-[9px] text-foreground-subtle uppercase">August 2022</p>
            <p className="mt-3 text-xs leading-relaxed text-foreground-subtle">
              Hey, even Jensen Huang (Nvidia CEO) started as a dishwasher.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
