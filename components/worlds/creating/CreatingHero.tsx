"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { World } from "@/types";
import { ShinyPill } from "@/components/ui/ShinyPill";
import { CreatingProjectCard, type CreatingProjectSlug } from "@/components/worlds/creating/CreatingProjectCard";

// Vogue-critic flagged the generic WorldHero as the biggest gap on this page --
// no photo, no stat, no interaction, while Karate and Speaking each got a
// bespoke hero. A first pass tried a card-catalog index that just linked
// out to each case page; Emily wanted more than a link -- hovering (or
// tapping, for touch) a row should drop the *actual* project card down
// right there, the same one CreatingArchive shows further down the page,
// not a second summary of it. CreatingProjectCard is shared between both
// places for exactly that reason: one card, two locations.
const CATALOG: { fileId: string; slug: CreatingProjectSlug; name: string; status: string }[] = [
  { fileId: "P-01", slug: "firstday", name: "FirstDay", status: "Live" },
  { fileId: "P-02", slug: "mind-over-media", name: "Mind Over Media", status: "Completed" },
  { fileId: "P-03", slug: "karate-log", name: "Karate OS", status: "In beta" },
];

export function CreatingHero({ world }: { world: World }) {
  const [active, setActive] = useState<CreatingProjectSlug | null>(null);

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <span
        aria-hidden
        className="font-serif pointer-events-none absolute -top-6 right-0 select-none text-[4rem] leading-none text-primary/[0.06] italic sm:text-[13rem] lg:text-[16rem]"
      >
        {world.label}
      </span>

      <div className="relative mx-auto max-w-3xl px-6 sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="chip font-caption rotate-[-2deg] text-[11px]"
          >
            <span className="mr-2 font-semibold">{world.number}</span>
            {world.kicker}
          </motion.div>

          {world.takeaways && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}>
              <ShinyPill href="#takeaways">
                <span aria-hidden className="h-1 w-1 rounded-full bg-primary" />
                skip to takeaways
              </ShinyPill>
            </motion.div>
          )}
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 14, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "bottom", transformPerspective: 800 }}
          className="font-serif mt-8 text-5xl leading-[0.95] font-semibold text-foreground sm:text-7xl lg:text-[5.5rem]"
        >
          {world.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-8 max-w-md text-base leading-relaxed text-foreground-muted"
        >
          Three files, three real things built. Open one below.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-10 border-t border-border-strong"
          onMouseLeave={() => setActive(null)}
        >
          {CATALOG.map((entry) => {
            const isOpen = active === entry.slug;
            return (
              <div key={entry.slug} className="border-b border-border-subtle">
                <button
                  type="button"
                  onMouseEnter={() => setActive(entry.slug)}
                  onFocus={() => setActive(entry.slug)}
                  onClick={() => setActive(isOpen ? null : entry.slug)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center gap-4 py-4 pl-1 text-left transition-[background-color,padding] duration-200 hover:bg-manila hover:pl-4 data-[open=true]:bg-manila data-[open=true]:pl-4"
                  data-open={isOpen}
                >
                  <span className="font-caption -rotate-2 rounded-full border border-primary px-2.5 py-0.5 text-[10px] text-primary">
                    {entry.fileId}
                  </span>
                  <span className="font-serif flex-1 text-lg text-foreground italic sm:text-xl">{entry.name}</span>
                  <span className="font-caption hidden text-[9px] tracking-widest text-foreground-subtle uppercase sm:block">
                    {entry.status}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-foreground-subtle transition-transform duration-200 group-hover:text-primary ${isOpen ? "rotate-180 text-primary" : ""}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border-subtle bg-background-alt p-6 sm:p-8">
                        <CreatingProjectCard slug={entry.slug} variant="preview" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
