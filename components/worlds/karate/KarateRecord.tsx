"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { KarateStat } from "@/types/karate";
import { karateStats } from "@/data/karate";
import { Reveal } from "@/public/animations/Reveal";
import { useCountUp } from "@/hooks/useCountUp";
import { KarateStatModal } from "@/components/worlds/karate/KarateStatModal";
import { cn } from "@/lib/utils";

function StatTile({ stat, index, onSelect }: { stat: KarateStat; index: number; onSelect: (stat: KarateStat) => void }) {
  const { ref, value } = useCountUp(stat.value, 2800);
  const rotation = index % 2 === 0 ? -2 : 2.5;

  return (
    <Reveal delay={index * 0.05} className={cn(index % 3 === 1 && "sm:mt-10", index % 3 === 2 && "sm:-mt-4")}>
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        onClick={() => onSelect(stat)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(stat);
          }
        }}
        className="group relative flex aspect-[4/5] w-full cursor-pointer flex-col justify-end overflow-hidden border border-border-strong bg-surface p-5 text-left transition-shadow duration-300 hover:shadow-premium-lg sm:p-6"
      >
        {/* Outer wrapper owns the absolute positioning — .noise itself hardcodes
            position:relative (needed for its own ::before texture overlay), which
            as unlayered CSS beats Tailwind's `absolute` utility in the cascade and
            silently collapses the element to 0 height if placed on the same node. */}
        <motion.div
          initial={{ opacity: 0, scale: 1.08, rotate: rotation }}
          whileInView={{ opacity: 0.16, scale: 1, rotate: rotation }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-[-10%] transition-opacity duration-500 group-hover:opacity-30"
          aria-hidden
        >
          <div
            className="noise relative h-full w-full bg-cover bg-center grayscale"
            style={{ backgroundImage: `url(${stat.photo})` }}
          />
        </motion.div>

        <Plus className="absolute right-5 top-5 h-4 w-4 text-foreground-subtle opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:text-primary group-hover:opacity-100" />

        <div className="relative">
          <span className="font-serif block text-5xl text-primary italic sm:text-6xl">
            {value}
            {stat.suffix}
          </span>
          <span className="font-caption mt-2 block text-[10px] text-foreground-subtle">{stat.label}</span>
        </div>
      </div>
    </Reveal>
  );
}

export function KarateRecord() {
  const [selected, setSelected] = useState<KarateStat | null>(null);

  return (
    <section className="border-y border-border-subtle bg-background-alt py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">The Record</span>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-3 max-w-md text-lg text-foreground sm:text-xl">
            Five years on the national roster, three national titles, and results that span two continents.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
          {karateStats.map((stat, index) => (
            <StatTile key={stat.id} stat={stat} index={index} onSelect={setSelected} />
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="font-caption mt-8 text-[10px] text-foreground-subtle">Tap any number for the year-by-year record.</p>
        </Reveal>
      </div>

      <KarateStatModal stat={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
