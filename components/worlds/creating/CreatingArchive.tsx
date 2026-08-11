"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/public/animations/Reveal";
import { useTilt } from "@/hooks/useTilt";
import { cn } from "@/lib/utils";

// A separate outer layer for cursor tilt, kept apart from FolderCard's own
// CSS-transition hover lift (translate/scale) below -- mixing framer's
// inline rotateX/rotateY with that class-based transform on the same
// element would fight over the single `transform` property.
function FolderTilt({ children }: { children: React.ReactNode }) {
  const { ref, rotateX, rotateY, handlePointerMove, handlePointerLeave } = useTilt(5);
  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
    >
      {children}
    </motion.div>
  );
}

// Ref.36 replacement hover for the two non-anchor folder cards -- a soft
// scale-up with a primary-color glow pulse, spring-eased, so it still reads
// as genuinely animated rather than a flattened plain hover.
function GlowPulseCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      whileHover={{ scale: 1.015, boxShadow: "0 0 0 1px var(--primary), 0 12px 32px -12px rgba(111,15,40,0.35)" }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}

// Adapted from the Stitch "Creating World Archive" mockup's file-cabinet
// concept — folder tabs, overlapping asymmetric grid, hover-lift-and-dim —
// rebuilt in this site's own tokens/fonts rather than the mockup's palette.
// Only ONE project is real and confirmed (Mind Over Media, condensed from
// the now-deleted CreatingStory.tsx). The rest are honest "filing pending"
// stubs — not fabricated projects — matching the bracketed-placeholder
// convention already used elsewhere in data/worlds.ts.

// A labeled empty frame for assets that don't exist yet — same pattern as
// the old CreatingStory.tsx's PlaceholderFrame, kept because there's still
// no real product photography confirmed to drop in (public/worlds/creating/).
// Was a dashed wireframe box -- reads as an unfinished UI prototype rather
// than a deliberately-empty archive slot. A solid manila card with a
// rotated stamp-style label matches the folder-tab/archive-object language
// used everywhere else on the site instead of a Figma-style placeholder.
function PlaceholderFrame({
  label,
  className,
  aspect = "aspect-[4/3]",
}: {
  label: string;
  className?: string;
  aspect?: string;
}) {
  return (
    <div className={cn("relative flex items-center justify-center bg-manila p-6 text-center", aspect, className)}>
      <span className="font-caption rotate-[-6deg] border-2 border-[#4a3d28]/30 px-3 py-1.5 text-[9px] tracking-widest text-[#4a3d28]/70 uppercase">
        {label}
      </span>
    </div>
  );
}

// Folder die-cut tab, same clip-path shape as the Stitch reference.
function FolderTab({
  label,
  className,
  rotate = "-rotate-1",
}: {
  label: string;
  className?: string;
  rotate?: string;
}) {
  return (
    // w-40 + truncate was cutting "Filing pending" to "Filing pendin…" --
    // widened and let it wrap to a second line instead of losing words.
    <div
      className={cn(
        "folder-tab absolute -top-7 left-4 flex h-10 w-52 items-end bg-accent px-4 pb-1.5",
        rotate,
        className
      )}
    >
      <span className="font-caption line-clamp-1 text-[9px] leading-tight text-primary">{label}</span>
    </div>
  );
}

interface FolderCardProps {
  index: number;
  hovered: number | null;
  onHover: (index: number | null) => void;
  tab: string;
  rotate?: string;
  className?: string;
  children: React.ReactNode;
}

function FolderCard({ index, hovered, onHover, tab, rotate, className, children }: FolderCardProps) {
  const dimmed = hovered !== null && hovered !== index;

  return (
    <div
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      className={cn(
        // Dropped blur-[1px] from the dimmed state -- animating filter+
        // transform+opacity together on the same element is exactly the
        // kind of heavy, simultaneous compositing that can leave stale
        // painted layers behind in some browsers on scroll (a real
        // rendering-glitch risk, not just a screenshot-tool artifact).
        // Opacity alone still reads as "dimmed" without that risk.
        "relative mt-10 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        hovered === index ? "z-20 -translate-y-3 scale-[1.02]" : "z-10",
        dimmed && "opacity-60",
        className
      )}
    >
      <FolderTab label={tab} rotate={rotate} />
      <div
        className={cn(
          "flex h-full flex-col border border-border-strong bg-background-alt p-6 sm:p-8",
          hovered === index && "shadow-premium-lg"
        )}
      >
        {children}
      </div>
    </div>
  );
}

const SAMPLE_QUESTIONS = [
  "Would people still act morally if no one was watching?",
  "Are we born with a purpose, or is it up to ourselves to find it?",
];

export function CreatingArchive() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border-strong pb-4">
            <span className="font-caption text-[11px] text-primary">Loc: /Creating/Drawer_04</span>
            <span className="font-caption text-[10px] text-foreground-subtle">File count: 03, 02 confirmed</span>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-3">
          {/* P-01 — Mind Over Media. The one real, confirmed project. */}
          <Reveal className="lg:col-span-2">
            <FolderTilt>
            <FolderCard index={0} hovered={hovered} onHover={setHovered} tab="P-01: Mind Over Media" rotate="-rotate-1">
              <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
                <div>
                  <h3 className="font-serif text-2xl text-foreground sm:text-3xl">Mind Over Media</h3>
                  <p className="font-caption mt-1 text-[10px] text-foreground-subtle">
                    Junior Achievement, VP of Finance
                  </p>
                </div>
                <span className="font-caption text-[10px] text-primary">In production</span>
              </div>

              {/* sm:grid-cols-[1fr_1fr] used to leave each column's implicit
                  minimum at "auto" (its own content's min-content size). The
                  aspect-square PlaceholderFrame's min-content claimed however
                  much width it wanted first, squeezing the text column down
                  toward single-word line-wrapping -- it then overflowed
                  (everything here is overflow-visible) straight out the
                  bottom of the card, painting over the sections below.
                  minmax(0,1fr) on both tracks removes that implicit minimum
                  for both children, present and future, instead of relying
                  on remembering min-w-0 on whichever child happens to be
                  narrow this week. */}
              <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div className="min-w-0">
                  <p className="text-base leading-relaxed text-foreground-muted">
                    A deck of open-ended philosophy questions with no right answers and no app deciding what you
                    think about next. I priced it at $15 against competitors at $27 and $40, built the cost
                    structure (margin scaling from roughly 44% to 68% with volume), and set aside 10% of every
                    sale for Foundry BC, a nonprofit providing free youth mental health support. It's built
                    around two UN Sustainable Development Goals: Good Health &amp; Well-Being, and Quality
                    Education.
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border-subtle pt-6">
                    <div>
                      <span className="font-serif block text-2xl text-primary italic">$15</span>
                      <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">vs. $27-$40</span>
                    </div>
                    <div>
                      <span className="font-serif block text-2xl text-primary italic">44→68%</span>
                      <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">margin at scale</span>
                    </div>
                    <div>
                      <span className="font-serif block text-2xl text-primary italic">10%</span>
                      <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">to Foundry BC</span>
                    </div>
                  </div>
                </div>

                <PlaceholderFrame label="Photo pending" aspect="aspect-square" />
              </div>

              <div className="mt-6 space-y-2 border-t border-border-subtle pt-6">
                <span className="font-caption text-[9px] text-foreground-subtle">A couple cards from the deck</span>
                {SAMPLE_QUESTIONS.map((question) => (
                  <p key={question} className="font-signature text-lg text-foreground sm:text-xl">
                    &ldquo;{question}&rdquo;
                  </p>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                <span className="font-caption text-[10px] text-foreground-subtle">Case file, condensed above</span>
                <span aria-hidden className="text-primary">
                  —
                </span>
              </div>
            </FolderCard>
            </FolderTilt>
          </Reveal>

          {/* P-02 — FirstDay, built during Western Ivey's Summer Business
              Program (Aug 3-7). Second confirmed, real project.
              Ref.36: cursor-tilt was over-applied here (all three cards had
              it) -- only P-01 (the one real, confirmed project) keeps it as
              this section's anchor. This one gets the different, still-lively
              hover instead: a soft scale + primary-color glow pulse. */}
          <Reveal delay={0.08}>
            <GlowPulseCard>
            <FolderCard index={1} hovered={hovered} onHover={setHovered} tab="P-02: FirstDay" rotate="rotate-1">
              <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
                <div>
                  <h3 className="font-serif text-2xl text-foreground">FirstDay</h3>
                  <p className="font-caption mt-1 text-[10px] text-foreground-subtle">
                    Western Ivey Summer Business Program, Team Capstone
                  </p>
                </div>
                <span className="font-caption text-[10px] text-primary">Live</span>
              </div>

              <video
                src="/worlds/creating/FirstDay.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                disablePictureInPicture
                disableRemotePlayback
                controls={false}
                className="mt-6 aspect-video w-full border border-border-subtle object-cover"
              />

              <p className="mt-6 text-sm leading-relaxed text-foreground-muted">
                From August 3 to 7, I attended Western Ivey&rsquo;s Summer Business Program, a week-long
                immersion at Ivey Business School where MBA mentors and faculty walk high schoolers through real
                venture-building: market research, financial modeling, pitching. We were placed in randomized
                teams of five and given a capstone brief: find the barriers keeping youth from participating in
                local activities, organizations, and support systems, then design a solution.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
                My team built <span className="text-foreground">FirstDay</span>, a platform that gathers trial
                days and drop-in sessions from sports teams, arts studios, tutoring programs, and community clubs
                across the GTA into one searchable place, so trying something new doesn&rsquo;t depend on already
                knowing someone on the inside. Users build an interest profile, get matched to nearby trial days
                ranked by relevance and transit distance, then RSVP solo or with friends, with parental consent
                built in for anyone under 16.
              </p>

              <div className="mt-6 border-t border-border-subtle pt-4">
                <p className="font-signature text-lg text-foreground sm:text-xl">
                  &ldquo;Nobody shows up alone on Firstday.&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                <span className="font-caption text-[10px] text-foreground-subtle">5-day team capstone</span>
                <a
                  href="https://www.firstday.space/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-caption text-[10px] text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                >
                  firstday.space ↗
                </a>
              </div>
            </FolderCard>
            </GlowPulseCard>
          </Reveal>

          <Reveal delay={0.14}>
            <GlowPulseCard>
            <FolderCard index={2} hovered={hovered} onHover={setHovered} tab="P-03: Filing pending" rotate="-rotate-1">
              <PlaceholderFrame label="Reserved" aspect="aspect-[4/3]" />
              <p className="mt-6 text-sm leading-relaxed text-foreground-subtle">
                Same drawer, next slot.
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                <span className="font-caption text-[10px] text-foreground-subtle">Status: unfiled</span>
              </div>
            </FolderCard>
            </GlowPulseCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default CreatingArchive;
