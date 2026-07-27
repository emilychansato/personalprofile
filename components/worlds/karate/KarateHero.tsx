"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown, FolderOpen, Plus } from "lucide-react";
import type { World } from "@/types";
import type { KarateStat } from "@/types/karate";
import { karateStats, archivePhotos } from "@/data/karate";
import { useCountUp } from "@/hooks/useCountUp";
import { KarateStatModal } from "@/components/worlds/karate/KarateStatModal";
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
  const statsRef = useRef<HTMLDivElement>(null);
  // Purely a visual "tallying" progress line -- deliberately not tied to the
  // numbers themselves (those stay static/immediately readable, per explicit
  // feedback against a scroll-driven count-up). The line just tracks how far
  // you've scrolled through the stat row.
  const { scrollYProgress: statsProgress } = useScroll({ target: statsRef, offset: ["start 0.9", "start 0.35"] });
  const statsLineWidth = useSpring(statsProgress, { stiffness: 120, damping: 26 });

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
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
              <span className="font-caption text-[11px] text-foreground-subtle">{"//"} The Dojo Record</span>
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

            <div className="mt-14 flex items-center gap-1.5">
              <p className="font-caption text-[10px] text-foreground-subtle italic">Click any panel below for details</p>
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="h-3.5 w-3.5 text-foreground-subtle" />
              </motion.span>
            </div>
            <div ref={statsRef} className="mt-3">
              <div className="relative mb-3 h-px w-full bg-border-strong">
                <motion.div className="absolute inset-y-0 left-0 w-full bg-primary" style={{ scaleX: statsLineWidth, transformOrigin: "left" }} />
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {heroStats.map((stat, index) => (
                  <StatSquare key={stat.id} stat={stat} index={index} onSelect={setSelected} />
                ))}
              </div>
            </div>
          </div>

          {folderPhoto && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94, rotate: 3 }}
              animate={{ opacity: 1, scale: 1, rotate: 3 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-sm shrink-0 border border-border-strong bg-background-alt p-6 shadow-premium-lg lg:w-1/3"
            >
              <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                <span className="font-caption text-[10px] text-primary">FILE_NO: EC-{world.number}-KRT</span>
                <FolderOpen className="h-4 w-4 text-primary" />
              </div>
              <div className="mt-4 aspect-square overflow-hidden border border-border-subtle grayscale">
                {/* eslint-disable-next-line @next/next/no-img-element -- decorative archive thumbnail, not a content image */}
                <img src={folderPhoto.src} alt={folderPhoto.alt} className="h-full w-full object-cover" />
              </div>
              <p className="font-caption mt-4 text-[9px] leading-relaxed text-foreground-subtle">
                SUB-ARCHIVE: NATIONALS — EDMONTON, ALBERTA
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
