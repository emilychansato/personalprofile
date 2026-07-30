"use client";

import { motion } from "framer-motion";
import type { World } from "@/types";
import { useCountUp } from "@/hooks/useCountUp";
import { useTilt } from "@/hooks/useTilt";
import { ImageRain } from "@/components/ui/ImageRain";
import { ShinyPill } from "@/components/ui/ShinyPill";
import { cn } from "@/lib/utils";

// Swapped from real CAD bills to a single USD $1 bill — the CAD palette
// (blues/greens/purples across denominations) clashed with the site's
// burgundy/cream scheme, and USD's uniform green reads more consistently.
// Rains down once, automatically, the moment this page mounts
// (spawnOnMount), rather than needing a click like the dachshund rain on
// the homepage.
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
// There's no real photo for the manila "physical copy" card yet
// (public/worlds/work/ doesn't exist), so it's an honest PlaceholderFrame
// rather than a fabricated stock photo standing in for her actual job.

// Was a dashed wireframe box -- reads as an unfinished UI prototype rather
// than a deliberately-empty archive slot. A solid manila card with a
// rotated stamp-style label matches the folder-tab/archive-object language
// used everywhere else on the site instead of a Figma-style placeholder.
function PlaceholderFrame({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cn("relative flex aspect-square items-center justify-center bg-manila p-6 text-center", className)}>
      <span className="font-caption rotate-[-6deg] border-2 border-[#4a3d28]/30 px-3 py-1.5 text-[9px] tracking-widest text-[#4a3d28]/70 uppercase">
        {label}
      </span>
    </div>
  );
}

const HERO_STATS = [
  { id: "hours", label: "Paid Hours Logged", value: 1400, prefix: "", suffix: "+" },
  { id: "earned", label: "Earned Since", value: 30, prefix: "$", suffix: "K+" },
  { id: "age", label: "Starting Age", value: 13, prefix: "", suffix: "" },
];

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

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Toned down from spawnCount=120 -- at that volume it competed
          directly with the oversized "Work" watermark for attention in the
          same fold, reading as a gimmick rather than a wink. */}
      <ImageRain
        images={MONEY_IMAGES}
        trigger={0}
        spawnOnMount
        waitForAppLoad
        spawnCount={16}
        minSize={22}
        maxSize={34}
        gravityScale={0.75}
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
              {HERO_STATS.map((stat, index) => (
                <StatTile key={stat.id} stat={stat} index={index} />
              ))}
            </div>

            <p className="font-signature mt-6 text-base text-foreground-subtle italic">
              Loving to travel also means having to love clocking in and out.
            </p>
          </div>

          <motion.div
            ref={tiltRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            className="relative z-10 w-full max-w-sm shrink-0 border-l-8 border-primary bg-background-alt p-6 shadow-premium-lg lg:w-1/3"
          >
            <span className="font-caption block text-[10px] text-primary uppercase">Physical Copy 01</span>
            <PlaceholderFrame label="Product photo — pending" className="mt-3" />
            <p className="font-caption mt-4 text-[9px] leading-relaxed text-foreground-subtle">
              SUBJECT: TRANSITION
              <br />
              STATUS: ARCHIVED / ACTIVE
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
