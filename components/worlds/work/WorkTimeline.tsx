"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { experience } from "@/data/experience";
import { Reveal, StaggerGroup, StaggerItem } from "@/public/animations/Reveal";
import { cn } from "@/lib/utils";

// Real chronology only: the three paid roles from data/experience.ts, in
// their own words. The mockups' timeline cards had fabricated per-year
// stats ("Hours Logged: 2,140," "Efficiency: 98.2%") to dress up a
// "creative consultancy" narrative that isn't hers; her real jobs don't
// need dressing up, so this just shows what's actually on file. The
// volunteer karate-instructor role isn't included, that's already told on
// the Karate page, not duplicated here.
const PAID_ROLES = experience.filter(
  (role) => role.id === "ancora" || role.id === "hollyburn" || role.id === "joeys-shipyards"
);

export function WorkTimeline() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="border-t border-border-subtle bg-background-alt py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          {/* "scroll for more" moved off this header entirely -- it sat here
              disconnected from the actual scrollable row below it, reading
              as "scroll where this text is" rather than pointing at the row
              itself. Header now just states the date range; the hint lives
              as a floating badge on the scroll container's own faded edge
              instead (see below), attached to the thing that actually
              scrolls. */}
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border-strong pb-4">
            <span className="font-caption text-[11px] text-primary">The Chronology</span>
            <span className="font-caption text-[10px] text-foreground-subtle">2022-Present</span>
          </div>
        </Reveal>

        {/* pt-6 matters here, not just cosmetic — setting overflow-x without
            an explicit overflow-y makes browsers treat overflow-y as "auto"
            too (a CSS spec quirk), which was clipping the date badge's
            -top-3 protrusion above each card.

            mask-image fades the right edge instead of hard-clipping the next
            card mid-way through -- a silent guillotine edge read as broken
            layout ("bleeding off the section") rather than an intentional
            horizontal scroller. */}
        {/* scrollSnapType eased from "mandatory" to "proximity" -- mandatory
            forces a hard snap on every scroll gesture, which reads as
            abrupt/jumpy on a trackpad or mouse wheel; proximity only snaps
            once a card is already close, so wheel/trackpad scrolling glides
            instead of jerking into place. scrollBehavior: smooth covers any
            programmatic/keyboard scrolls the same way. */}
        <div className="relative mt-6">
          {/* Floating right on the scroll container's own faded edge (not
              the header above it) -- points directly at the row that
              scrolls instead of implying "scroll here" somewhere else on
              the page. The arrow nudge makes the direction unambiguous too. */}
          <div className="font-caption pointer-events-none absolute -top-1 right-0 z-10 flex items-center gap-1 text-[10px] text-foreground-subtle">
            scroll
            <motion.span
              aria-hidden
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto pt-6 pb-8"
            style={{
              scrollSnapType: "x proximity",
              scrollBehavior: "smooth",
              WebkitOverflowScrolling: "touch",
              maskImage: "linear-gradient(to right, black calc(100% - 48px), transparent)",
              WebkitMaskImage: "linear-gradient(to right, black calc(100% - 48px), transparent)",
            }}
          >
            {PAID_ROLES.map((role, index) => {
            const current = role.endDate.toLowerCase() === "current";
            return (
              <Reveal
                key={role.id}
                delay={index * 0.08}
                className={cn(
                  "min-w-[320px] shrink-0 [scroll-snap-align:start] sm:min-w-[420px]",
                  index % 2 === 1 && "sm:mt-10"
                )}
              >
                <div
                  className={cn(
                    "relative flex h-full flex-col border p-8",
                    current ? "border-foreground bg-foreground text-background" : "border-border-strong bg-background"
                  )}
                >
                  <div
                    className={cn(
                      "font-caption absolute -top-3 left-6 px-3 py-1 text-[9px] tracking-widest uppercase",
                      current ? "bg-foreground text-background" : "bg-primary text-primary-foreground"
                    )}
                  >
                    {role.startDate}-{role.endDate}
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span
                      className={cn(
                        "font-caption text-[10px] tracking-widest uppercase",
                        current ? "text-background/60" : "text-primary"
                      )}
                    >
                      {current ? "Current" : "Archived"}
                    </span>
                    {current && (
                      <span className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        <span className="font-caption text-[9px] text-background/60 uppercase">Active</span>
                      </span>
                    )}
                  </div>

                  <h3 className={cn("font-serif mt-4 text-2xl italic", current ? "text-background" : "text-foreground")}>
                    {role.role}
                  </h3>
                  <p className={cn("font-caption mt-1 text-[10px]", current ? "text-background/60" : "text-foreground-subtle")}>
                    {role.organization} · {role.location}
                  </p>

                  <p className={cn("mt-6 text-sm leading-relaxed", current ? "text-background/80" : "text-foreground-muted")}>
                    {role.description}
                  </p>

                  {/* Ref.32 — pacing: each achievement lands as its own beat
                      instead of the whole list appearing at once. */}
                  <StaggerGroup className="mt-6 space-y-2" stagger={0.06}>
                    {role.achievements.map((achievement) => (
                      <StaggerItem key={achievement} y={10}>
                        <div
                          className={cn(
                            "flex items-start gap-2 text-sm leading-relaxed",
                            current ? "text-background/70" : "text-foreground-muted"
                          )}
                        >
                          <span aria-hidden className={current ? "text-background/40" : "text-primary"}>
                            ·
                          </span>
                          {achievement}
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>

                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {role.tags.map((tag) => (
                      <span
                        key={tag}
                        className={cn(
                          "font-caption px-2 py-1 text-[9px] uppercase",
                          current ? "bg-background/10 text-background/80" : "border border-border-strong text-foreground-subtle"
                        )}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
