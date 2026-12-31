"use client";

import { motion } from "framer-motion";
import { ShinyPill } from "@/components/ui/ShinyPill";
import type { World } from "@/types";

export function WorldHero({ world }: { world: World }) {
  // vogue-critic flagged this template's watermark + rotateX "grand
  // entrance" as a scale mismatch on draft ("coming soon") worlds -- both
  // flourishes reach for the same weight a fully built world earns, on a
  // page whose actual content is one sentence. Draft worlds get a much
  // smaller, quieter watermark and skip the rotateX pop entirely.
  const isDraft = world.status === "draft";

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Oversized ghost watermark — restrained per the editorial calibration: one quiet accent, not a texture. */}
      <span
        aria-hidden
        className={
          isDraft
            ? "font-serif pointer-events-none absolute -top-6 right-0 select-none text-[5rem] leading-none text-primary/[0.05] italic sm:text-[7rem]"
            // EXPERIMENTAL, may get reverted: vogue-critic flagged this
            // watermark as identical staging on every world page (same
            // size/position/opacity everywhere). Only Speaking currently
            // renders through this non-draft branch (Work, Karate, Creating
            // each have their own bespoke hero), so sitting it higher
            // (top-2 vs. the old -top-6) and lighter (0.045 vs. 0.06, and a
            // touch smaller at lg) gives it more air -- meant to read as a
            // considered match for Speaking's own more formal, gala-photo
            // tone rather than the same weight Work/Karate's heroes use.
            : "font-serif pointer-events-none absolute top-2 right-0 select-none text-[9rem] leading-none text-primary/[0.045] italic sm:text-[12rem] lg:text-[14rem]"
        }
      >
        {world.label}
      </span>

      {/* No photo slot here on purpose -- this generic template is only used
          for worlds without a custom hero (currently just School), and none
          of those have real photography yet. WorldsPreview's own rule is "no
          photo yet means no photo slot," not a fake stand-in; this matches
          that instead of the flat "EC"-initials block that used to sit here. */}
      <div className="relative mx-auto max-w-3xl px-6 sm:px-8">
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

          {/* Ref.20 — one subtle perspective/rotation header-reveal variant,
              used deliberately on this one heading instead of the generic
              fade/slide the rest of the site's headers still use. A few
              degrees of rotateX from a bottom transform-origin, short travel
              distance -- not rolled out broadly. */}
          <motion.h1
            initial={isDraft ? { opacity: 0, y: 10 } : { opacity: 0, y: 14, rotateX: 8 }}
            animate={isDraft ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: isDraft ? 0.6 : 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={isDraft ? undefined : { transformOrigin: "bottom", transformPerspective: 800 }}
            className={
              isDraft
                ? "font-serif mt-8 text-5xl leading-[0.95] font-semibold text-foreground sm:text-7xl lg:text-[5.5rem]"
                : "font-serif mt-8 text-3xl leading-[0.95] font-semibold text-foreground sm:text-5xl lg:text-6xl"
            }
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
      </div>
    </section>
  );
}
