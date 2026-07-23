"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { useTilt } from "@/hooks/useTilt";
import { ShinyPill } from "@/components/ui/ShinyPill";
import type { World } from "@/types";

export function WorldHero({ world }: { world: World }) {
  const { ref: tiltRef, rotateX, rotateY, handlePointerMove, handlePointerLeave } = useTilt(5);

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Oversized ghost watermark — restrained per the editorial calibration: one quiet accent, not a texture. */}
      <span
        aria-hidden
        className="font-serif pointer-events-none absolute -top-6 right-0 select-none text-[9rem] leading-none text-primary/[0.06] italic sm:text-[13rem] lg:text-[16rem]"
      >
        {world.label}
      </span>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 sm:px-8 lg:grid-cols-[1fr_320px] lg:items-center lg:gap-12">
        <div>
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
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05 }}
              >
                <ShinyPill href="#takeaways">
                  <span aria-hidden className="h-1 w-1 rounded-full bg-primary" />
                  skip to takeaways
                </ShinyPill>
              </motion.div>
            )}
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif mt-8 text-5xl leading-[0.95] font-semibold text-foreground sm:text-7xl lg:text-[5.5rem]"
          >
            {world.title}
            {world.subtitle && world.status === "published" && (
              <span className="mt-1 block text-primary italic">{world.subtitle}</span>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 max-w-md text-base leading-relaxed text-foreground-muted"
          >
            {world.summary}
          </motion.p>
        </div>

        {world.status === "published" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[260px] lg:mx-0"
          >
            <motion.div
              ref={tiltRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={{ rotateX, rotateY, transformPerspective: 900 }}
              className="noise relative aspect-[4/5] w-full overflow-hidden border border-border-strong bg-primary"
            >
              <span className="font-serif absolute -top-3 left-4 text-[6rem] leading-none text-primary-foreground/90 italic">
                {profile.avatarInitials}
              </span>
              <span className="absolute inset-3 border border-primary-foreground/25" aria-hidden />
            </motion.div>
            <p className="font-caption mt-3 text-[10px] text-foreground-subtle">
              Ref: EC-{world.number}-{world.label.toUpperCase()}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
