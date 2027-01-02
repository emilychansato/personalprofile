"use client";

import { motion } from "framer-motion";
import type { World } from "@/types";
import { ShinyPill } from "@/components/ui/ShinyPill";
import { CreatingProjector } from "@/components/worlds/creating/CreatingProjector";

export function CreatingHero({ world }: { world: World }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-16 lg:pb-16">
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

      <div className="relative mx-auto max-w-4xl px-6 sm:px-8 lg:max-w-6xl">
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
          className="font-serif mt-8 text-5xl leading-[0.95] font-semibold text-foreground sm:text-7xl lg:mt-4 lg:text-6xl"
        >
          {world.title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-10 lg:mt-6"
        >
          <CreatingProjector />
        </motion.div>
      </div>
    </section>
  );
}
