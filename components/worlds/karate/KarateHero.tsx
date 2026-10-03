"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, FolderOpen, Plus } from "lucide-react";
import type { World } from "@/types";
import type { KarateStat } from "@/types/karate";
import { karateStats, archivePhotos } from "@/data/karate";
import { useCountUp } from "@/hooks/useCountUp";
import { KarateStatModal } from "@/components/worlds/karate/KarateStatModal";
import { ShinyPill } from "@/components/ui/ShinyPill";
import { cn } from "@/lib/utils";

// Adapted from Emily's Stitch "02 Karate" mockup — the mockup's flat 4-square
// bento (alternating manila/charcoal, no photos) replaces this world's own
// noise-photo stat tiles from the old KarateRecord.tsx. Canada Open Titles is
// dropped per her explicit instruction (mockup has 4 squares, the site had 5).
const HERO_STAT_IDS = ["national-titles", "national-medals", "provincial-titles", "international-appearances"];
const heroStats = HERO_STAT_IDS.map((id) => karateStats.find((stat) => stat.id === id)).filter(
  (stat): stat is KarateStat => Boolean(stat)
);

// Real photo for the folder-card aside — same source archivePhotos already
// feeds into KarateArchive below. Picked by id (not just "first Competition
// shot") so swapping the cover photo doesn't depend on array order.
const folderPhoto =
  archivePhotos.find((p) => p.id === "competition-2") ?? archivePhotos.find((p) => p.category === "Competition");

function StatSquare({ stat, index, onSelect }: { stat: KarateStat; index: number; onSelect: (stat: KarateStat) => void }) {
  const { ref, value } = useCountUp(stat.value, 2200);
  const dark = index % 2 === 1;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        type="button"
        onClick={() => onSelect(stat)}
        className={cn(
          "group relative w-full p-6 text-left transition-shadow duration-300 hover:shadow-premium",
          dark ? "bg-foreground text-background" : "border-l-4 border-primary bg-background-alt"
        )}
      >
        <Plus
          className={cn(
            "absolute top-4 right-4 h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100",
            dark ? "text-background" : "text-primary"
          )}
        />
        <span className={cn("font-serif block text-4xl italic", dark ? "text-background" : "text-primary")}>
          {value}
          {stat.suffix}
        </span>
        <span
          className={cn(
            "font-caption mt-2 block text-[10px] tracking-widest uppercase",
            dark ? "text-background/70" : "text-foreground-subtle"
          )}
        >
          {stat.label}
        </span>
      </button>
    </motion.div>
  );
}

export function KarateHero({ world }: { world: World }) {
  const [selected, setSelected] = useState<KarateStat | null>(null);

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <span
        aria-hidden
        // Was text-[9rem] at base -- on a 375px phone that's wider than the
        // whole viewport, so the word just got guillotined by the section's
        // overflow-hidden with no visual resolution, reading as a rendering
        // error rather than the deliberate archival-poster bleed it is on
        // desktop (which has room for the oversized type to breathe past
        // the frame). Scaled down so it composes fully in view on mobile;
        // sm:/lg: (the actual bleed effect) are untouched.
        // EXPERIMENTAL, may get reverted: per the same per-world watermark
        // variation as Speaking's (WorldHero.tsx) -- pressed lower and
        // tighter against the action photo below (top-6 vs. the old
        // -top-6, -right-4 instead of right-0 for a tighter crop) and a
        // touch bigger/denser (0.075 vs 0.06) for a more combative, pressed
        // feel suited to Karate specifically. sm:/lg only; the mobile-only
        // text-[4rem] override above stays untouched.
        className="font-serif pointer-events-none absolute top-6 -right-4 select-none text-[4rem] leading-none text-primary/[0.075] italic sm:text-[13rem] lg:text-[18rem]"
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
              <span className="font-caption text-[11px] text-foreground-subtle">{"//"} The Dojo Record</span>
              {world.takeaways && (
                <ShinyPill href="#takeaways">
                  <span aria-hidden className="h-1 w-1 rounded-full bg-primary" />
                  skip to takeaways
                </ShinyPill>
              )}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif mt-8 text-4xl leading-[1.05] font-semibold text-primary italic sm:text-6xl lg:text-7xl"
            >
              {world.number} {world.label}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-foreground-muted"
            >
              {world.summary}
            </motion.p>

            <div className="mt-14 flex items-center gap-1.5">
              <p className="font-caption text-[10px] text-foreground-subtle italic">Click any panel below for details</p>
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="h-3.5 w-3.5 text-foreground-subtle" />
              </motion.span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {heroStats.map((stat, index) => (
                <StatSquare key={stat.id} stat={stat} index={index} onSelect={setSelected} />
              ))}
            </div>
          </div>

          {folderPhoto && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94, rotate: 3 }}
              animate={{ opacity: 1, scale: 1, rotate: 3 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-sm shrink-0 border border-border-strong bg-background-alt p-6 shadow-premium-lg lg:w-1/3"
            >
              {/* Ref.33 — one restrained vertical Japanese-editorial-style
                  caption detail, on this one World only. */}
              <span
                aria-hidden
                className="vertical-caption font-caption absolute top-6 -right-3 hidden text-[9px] text-foreground-subtle/70 sm:block"
              >
                Vol. II · 型
              </span>

              <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                <span className="font-caption text-[10px] text-primary">FILE_NO: EC-{world.number}-KRT</span>
                <FolderOpen className="h-4 w-4 text-primary" />
              </div>
              <div className="mt-4 aspect-square overflow-hidden border border-border-subtle grayscale">
                {/* eslint-disable-next-line @next/next/no-img-element -- decorative archive thumbnail, not a content image */}
                <img src={folderPhoto.src} alt={folderPhoto.alt} className="h-full w-full object-cover" />
              </div>
              <p className="font-caption mt-4 text-[9px] leading-relaxed text-foreground-subtle">
                SUB-ARCHIVE: NATIONALS, EDMONTON, ALBERTA
                <br />
                DATE: APRIL 2026
                <br />
                STATUS: ARCHIVED
              </p>
            </motion.div>
          )}
        </div>
      </div>

      <KarateStatModal stat={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
