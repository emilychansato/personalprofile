"use client";

import { useRef, useState } from "react";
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
  { fileId: "P-03", slug: "karate-log", name: "Karate Log", status: "In beta" },
];

export function CreatingHero({ world }: { world: World }) {
  // Vogue-critic flagged the page's default (nothing hovered/clicked yet)
  // state as nearly empty -- every real screenshot, stat, and quote lives
  // inside these panels, so a cold-loaded page showed three thin rows over
  // a wall of blank space. Defaulting the flagship "Live" project open
  // means the first viewport a visitor actually sees already has a real
  // card in it, not just labels waiting to be interacted with.
  const [active, setActive] = useState<CreatingProjectSlug | null>("firstday");
  // Clicking a row lower in the list (e.g. Karate Log, the third/last one)
  // while a taller card further up is open collapses that card and expands
  // this one below it, in place, with no scroll adjustment -- the viewport
  // stays at the same pixel offset while the layout shifts underneath it,
  // so the row you just clicked can land scrolled past, showing its
  // takeaways/footer instead of its top. Scrolling the clicked row to the
  // top of the viewport on open fixes that regardless of which row was
  // open before.
  const rowRefs = useRef<Partial<Record<CreatingProjectSlug, HTMLDivElement | null>>>({});

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Vogue-critic flagged this watermark colliding with the real headline --
          this hero has no photo to counterbalance a giant background wordmark
          the way Karate/Speaking's photo-heavy heroes do, so it's shrunk down
          to a quiet texture instead of a second competing title. */}
      <span
        aria-hidden
        className="font-serif pointer-events-none absolute -top-6 right-0 select-none text-[3rem] leading-none text-primary/[0.05] italic sm:text-[5rem] lg:text-[7rem]"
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
              <div
                key={entry.slug}
                ref={(el) => {
                  rowRefs.current[entry.slug] = el;
                }}
                className="scroll-mt-28 border-b border-border-subtle"
              >
                <button
                  type="button"
                  onMouseEnter={() => setActive(entry.slug)}
                  onFocus={() => setActive(entry.slug)}
                  onClick={() => {
                    const opening = !isOpen;
                    setActive(opening ? entry.slug : null);
                    if (opening) {
                      // Waiting one rAF tick wasn't enough -- if another row
                      // was open, its collapse animation (350ms, same
                      // AnimatePresence transition below) is still shrinking
                      // the space above this row when scrollIntoView reads
                      // its position, so the scroll lands short and this row
                      // keeps drifting upward out of view as that collapse
                      // finishes. Matching the full transition duration lets
                      // the layout settle first.
                      setTimeout(() => {
                        rowRefs.current[entry.slug]?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }, 360);
                    }
                  }}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center gap-4 py-4 pl-1 text-left transition-transform duration-200 hover:translate-x-1 data-[open=true]:translate-x-1"
                  data-open={isOpen}
                >
                  <span className="font-caption -rotate-2 rounded-full border border-primary px-2.5 py-0.5 text-[10px] text-primary">
                    {entry.fileId}
                  </span>
                  <span className="font-serif flex-1 text-2xl text-foreground italic transition-colors duration-200 group-hover:text-primary sm:text-3xl">
                    {entry.name}
                  </span>
                  <span className="font-caption hidden text-[9px] tracking-widest text-foreground-subtle uppercase sm:block">
                    {entry.status}
                  </span>

                  {/* A quiet, always-visible cue that this row hides a small
                      stack, not just a flat toggle -- two folder edges
                      peeking out behind the front tab, same rotate/translate
                      offsets the open panel scales up to full size. */}
                  <span aria-hidden className="relative h-5 w-5 shrink-0">
                    <span className="absolute inset-0 rotate-[2deg] translate-x-[3px] translate-y-[3px] bg-manila/50" />
                    <span className="absolute inset-0 -rotate-[1.5deg] translate-x-[1.5px] translate-y-[1.5px] bg-manila/80" />
                    <span
                      className={`absolute inset-0 border border-primary/40 bg-accent transition-transform duration-200 ${isOpen ? "-rotate-1" : "rotate-0 group-hover:-rotate-1"}`}
                    />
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
                      {/* Folder-pull chrome: the card is a real file being
                          dragged to the front of a small stack, not a plain
                          height:0->auto panel. Two offset "files" stay
                          peeking out behind it even once it's fully open,
                          and the front card settles from a sharper pulled
                          angle into its resting -1deg tilt while its shadow
                          grows to match, matching the folder/paper-object
                          language already used in FolderTab, PassportPage
                          and WorkReceipt. */}
                      <div className="relative p-6 pb-8 sm:p-8 sm:pb-10">
                        <div
                          aria-hidden
                          className="absolute inset-x-8 top-8 bottom-4 rotate-[2deg] translate-x-[6px] translate-y-[6px] border border-border-subtle bg-manila/40 sm:inset-x-10"
                        />
                        <div
                          aria-hidden
                          className="absolute inset-x-8 top-8 bottom-4 -rotate-[1.5deg] translate-x-[3px] translate-y-[3px] border border-border-subtle bg-manila/70 sm:inset-x-10"
                        />
                        <motion.div
                          initial={{ rotate: -3, opacity: 0, y: -10, boxShadow: "0 1px 2px rgba(89,13,42,0.08)" }}
                          animate={{
                            rotate: -1,
                            opacity: 1,
                            y: 0,
                            boxShadow: "0 2px 4px rgba(89,13,42,0.06), 0 20px 48px -16px rgba(89,13,42,0.22)",
                          }}
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                          className="relative border border-border-subtle bg-background-alt p-6 sm:p-8"
                        >
                          <CreatingProjectCard slug={entry.slug} variant="preview" />
                        </motion.div>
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
