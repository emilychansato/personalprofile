"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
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

// A CTA meant to actually get clicked, not just acknowledged -- a filled
// primary-color button with a continuous outward ping (an infinite
// box-shadow ring, like a notification pulse) plus a bouncing arrow, so it
// stays visually "alive" even before a visitor hovers it. Scale-up on
// hover/tap on top of that for the direct-interaction moment.
export function VisitSiteButton({ href, label }: { href: string; label: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative inline-flex items-center gap-2 bg-primary px-6 py-3 font-caption text-[11px] font-bold tracking-widest text-primary-foreground uppercase"
      animate={{
        boxShadow: [
          "0 0 0 0 rgba(89,13,42,0.45)",
          "0 0 0 10px rgba(89,13,42,0)",
          "0 0 0 0 rgba(89,13,42,0)",
        ],
      }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.97 }}
    >
      <span className="underline decoration-primary-foreground/50 underline-offset-4">{label}</span>
      <motion.span aria-hidden animate={{ x: [0, 4, 0] }} transition={{ duration: 1.1, repeat: Infinity }}>
        ↗
      </motion.span>
    </motion.a>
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
// Plain autoplay meant the clip was always mid-loop by the time a visitor
// actually scrolled down to see it -- there was no "beginning" left to show.
// This waits until the video is actually in view, rewinds to 0, and only
// then plays after a short beat, so the loop always starts from scratch
// for whoever's looking at it.
export function InViewVideo({ src, className }: { src: string; className: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    // iOS Safari is much stricter than desktop browsers about playing a
    // video that hasn't actually buffered anything yet -- with
    // preload="none" (the old setting here), readyState stays 0 until
    // something explicitly asks for data, and both setting currentTime and
    // calling play() on a still-empty element can silently fail there,
    // where desktop just tolerates it. el.load() forces the browser to
    // actually fetch metadata first, and only proceeds once that's
    // confirmed via the loadedmetadata event, rather than assuming it's
    // ready the instant the section scrolls into view.
    let cancelled = false;

    const attemptPlay = () => {
      if (cancelled) return;
      try {
        el.currentTime = 0;
      } catch {
        // Some browsers throw if the seekable range isn't known yet --
        // harmless here, play() below still works from wherever it is.
      }
      el.play().catch((err) => {
        // A rejected play() on iOS is usually just "not ready yet," not a
        // permanent failure -- one retry after a short beat covers the
        // common case instead of leaving the video permanently blank.
        if (cancelled) return;
        setTimeout(() => {
          if (!cancelled) el.play().catch(() => {});
        }, 400);
        console.warn(`InViewVideo: play() rejected for ${src}`, err);
      });
    };

    const startPlayback = () => {
      if (el.readyState >= 1) {
        attemptPlay();
      } else {
        el.addEventListener("loadedmetadata", attemptPlay, { once: true });
        el.load();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (timerRef.current) clearTimeout(timerRef.current);
        if (entry.isIntersecting) {
          timerRef.current = setTimeout(startPlayback, 600);
        } else {
          el.pause();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);

    return () => {
      cancelled = true;
      el.removeEventListener("loadedmetadata", attemptPlay);
      observer.disconnect();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      disableRemotePlayback
      controls={false}
      className={className}
    />
  );
}

export function PlaceholderFrame({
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

export function CreatingArchive() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border-strong pb-4">
            <span className="font-caption text-[11px] text-primary">Loc: /Creating/Drawer_04</span>
            <span className="font-caption text-[10px] text-foreground-subtle">File count: 03, 03 confirmed</span>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-3">
          {/* P-01 — FirstDay, built during Western Ivey's Summer Business
              Program (Aug 3-7). Takes the anchor's large col-span-2 slot
              and cursor-tilt hover, same treatment Mind Over Media used to
              have here — the video preview needed the room. */}
          <Reveal className="lg:col-span-2">
            <FolderTilt>
            <FolderCard index={0} hovered={hovered} onHover={setHovered} tab="P-01: FirstDay" rotate="rotate-1">
              <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
                <div>
                  <h3 className="font-serif text-2xl text-foreground sm:text-3xl">FirstDay</h3>
                  <div className="mt-2 h-1 w-14 bg-primary" />
                  <p className="font-caption mt-2 text-[10px] text-foreground-subtle">
                    Western Ivey Summer Business Program, Team Capstone
                  </p>
                </div>
                <span className="font-caption text-[10px] text-primary">Live</span>
              </div>

              {/* aspect-[1920/932] matches the source recording's actual
                  crop exactly (browser chrome already trimmed off before
                  encoding), so object-cover has nothing left to crop —
                  the full frame shows uncropped instead of the zoomed-in
                  look aspect-video's 16:9 box forced on a 2.06:1 clip. */}
              <InViewVideo
                src="/worlds/creating/FirstDay.mp4"
                className="mt-6 aspect-[1920/932] w-full border border-border-subtle object-cover"
              />

              <p className="mt-6 text-lg leading-relaxed text-foreground">
                Given five days and one prompt, how can we reduce the barriers keeping youth from
                participating in local activities, organizations, and support systems? We built FirstDay: a
                platform that gathers trial days and drop-in sessions across the GTA into one searchable
                place, so trying something new doesn&rsquo;t depend on already knowing someone on the inside.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border-subtle pt-6">
                <div>
                  <span className="font-serif block text-2xl text-primary italic">5 days</span>
                  <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">team capstone</span>
                </div>
                <div>
                  <span className="font-serif block text-2xl text-primary italic">5</span>
                  <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">to a team</span>
                </div>
                <div>
                  <span className="font-serif block text-2xl text-primary italic">GTA</span>
                  <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">wide reach</span>
                </div>
              </div>

              <div className="mt-6 border-l-2 border-primary bg-accent/40 py-3 pl-5">
                <p className="font-signature text-lg text-foreground sm:text-xl">
                  &ldquo;Nobody shows up alone on Firstday.&rdquo;
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-4">
                <Link
                  href="/worlds/creating/firstday"
                  className="inline-flex items-center gap-1 border border-border-strong px-3 py-1.5 font-caption text-[10px] tracking-wide text-foreground-subtle uppercase transition-colors hover:border-primary hover:text-primary"
                >
                  Read the full case →
                </Link>
                <VisitSiteButton href="https://www.firstday.space/" label="Visit FirstDay" />
              </div>
            </FolderCard>
            </FolderTilt>
          </Reveal>

          {/* P-02 — Mind Over Media. Still real and confirmed, now in the
              smaller slot with the glow-pulse hover instead of tilt. */}
          <Reveal delay={0.08}>
            <GlowPulseCard>
            <FolderCard index={1} hovered={hovered} onHover={setHovered} tab="P-02: Mind Over Media" rotate="-rotate-1">
              <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
                <div>
                  <h3 className="font-serif text-2xl text-foreground">Mind Over Media</h3>
                  <div className="mt-2 h-1 w-14 bg-primary" />
                  <p className="font-caption mt-2 text-[10px] text-foreground-subtle">
                    Junior Achievement Company Program, VP of Finance
                  </p>
                </div>
                <span className="font-caption text-[10px] text-primary">In production</span>
              </div>

              <PlaceholderFrame label="Photo pending" aspect="aspect-[4/3]" className="mt-6" />

              <p className="mt-6 text-lg leading-relaxed text-foreground">
                A deck of 50 open-ended philosophy questions, no right answers, no outside influence steering
                the conversation, built through Junior Achievement&rsquo;s Company Program and priced to
                actually turn a profit.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border-subtle pt-6">
                <div>
                  <span className="font-serif block text-2xl text-primary italic">$15</span>
                  <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">vs. $27-$40</span>
                </div>
                <div>
                  <span className="font-serif block text-2xl text-primary italic">$700+</span>
                  <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">revenue, week 1</span>
                </div>
                <div>
                  <span className="font-serif block text-2xl text-primary italic">$2,500</span>
                  <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">award won</span>
                </div>
              </div>

              <div className="mt-6 border-l-2 border-primary bg-accent/40 py-3 pl-5">
                <p className="font-signature text-lg text-foreground sm:text-xl">
                  &ldquo;We each put in over $100 of our own money just to get the product made.&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                <span className="font-caption text-[10px] text-foreground-subtle">Case file, condensed above</span>
                <Link
                  href="/worlds/creating/mind-over-media"
                  className="inline-flex items-center gap-1 border border-border-strong px-3 py-1.5 font-caption text-[10px] tracking-wide text-foreground-subtle uppercase transition-colors hover:border-primary hover:text-primary"
                >
                  Read the full case →
                </Link>
              </div>
            </FolderCard>
            </GlowPulseCard>
          </Reveal>

          {/* P-03 — the karate training log, third confirmed, real project.
              No screenshot or video asset yet (noted in-card), so it keeps
              PlaceholderFrame for now instead of the video treatment P-01
              got once one exists. */}
          <Reveal delay={0.14}>
            <GlowPulseCard>
            <FolderCard index={2} hovered={hovered} onHover={setHovered} tab="P-03: Karate OS" rotate="-rotate-1">
              <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
                <div>
                  <h3 className="font-serif text-2xl text-foreground">Karate OS</h3>
                  <div className="mt-2 h-1 w-14 bg-primary" />
                  <p className="font-caption mt-2 text-[10px] text-foreground-subtle">Personal project, a web app</p>
                </div>
                <span className="font-caption text-[10px] text-primary">In beta</span>
              </div>

              <InViewVideo
                src="/worlds/creating/karatetraininglog.mp4"
                className="mt-6 aspect-[496/886] max-h-[520px] w-full border border-border-subtle object-cover"
              />

              <p className="mt-6 text-lg leading-relaxed text-foreground">
                There was no real training log built for a sport this size, so I built one myself, for my club
                and my teammates to actually use, five tabs deep, one of them built around the mental side of
                the sport most training logs skip entirely.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-4">
                <Link
                  href="/worlds/creating/karate-log"
                  className="inline-flex items-center gap-1 border border-border-strong px-3 py-1.5 font-caption text-[10px] tracking-wide text-foreground-subtle uppercase transition-colors hover:border-primary hover:text-primary"
                >
                  Read the full case →
                </Link>
                <VisitSiteButton href="https://karate-training-log.vercel.app/welcome" label="Visit the log" />
              </div>
              <p className="font-caption mt-2 text-right text-[9px] text-foreground-subtle">
                Deployed, still actively edited
              </p>
            </FolderCard>
            </GlowPulseCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default CreatingArchive;
