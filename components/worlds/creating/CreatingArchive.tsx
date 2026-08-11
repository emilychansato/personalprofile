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
      <span>{label}</span>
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

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (timerRef.current) clearTimeout(timerRef.current);
        if (entry.isIntersecting) {
          el.currentTime = 0;
          timerRef.current = setTimeout(() => {
            el.play().catch(() => {});
          }, 600);
        } else {
          el.pause();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      loop
      playsInline
      preload="none"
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

const SAMPLE_QUESTIONS = [
  "Would people still act morally if no one was watching?",
  "Are we born with a purpose, or is it up to ourselves to find it?",
  "Is it worse to do harm or to allow harm?",
  "If aliens visited Earth, what would they think is the strangest human behavior?",
  "To what extent does admiring or idolizing someone become harmful to ourselves?",
];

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
                  <p className="font-caption mt-1 text-[10px] text-foreground-subtle">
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

              <p className="mt-6 text-base leading-relaxed text-foreground-muted">
                From August 3 to 7, I attended Western Ivey&rsquo;s Summer Business Program, a week-long
                immersion at Ivey Business School where MBA mentors and faculty walk high schoolers through real
                venture-building: market research, financial modeling, pitching. We were placed in randomized
                teams of five and given a capstone brief: find the barriers keeping youth from participating in
                local activities, organizations, and support systems, then design a solution.
              </p>
              <p className="mt-4 text-base leading-relaxed text-foreground-muted">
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

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-4">
                <Link
                  href="/worlds/creating/firstday"
                  className="font-caption text-[10px] text-foreground-subtle underline decoration-foreground-subtle/40 underline-offset-4 hover:text-primary hover:decoration-primary/40"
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
                  <p className="font-caption mt-1 text-[10px] text-foreground-subtle">
                    Junior Achievement, VP of Finance
                  </p>
                </div>
                <span className="font-caption text-[10px] text-primary">In production</span>
              </div>

              <PlaceholderFrame label="Photo pending" aspect="aspect-[4/3]" className="mt-6" />

              <p className="mt-6 text-sm leading-relaxed text-foreground-muted">
                In January 2026, I joined Junior Achievement&rsquo;s Company Program, a 16-week program where a
                small team of high school students starts a real company from scratch: electing officers,
                raising money from shareholders, building a product, and running the business through to a
                final sale before winding it down at the end of the season. My team&rsquo;s starting point was a
                problem we all recognized: social media, the internet, and other outside influences were
                leaving younger people, especially elementary and high school students, with less room to build
                their own independent, critical thinking skills.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
                So we built Mind Over Media, a deck of 50 open-ended philosophy prompts with no right answers
                and no outside influence steering the conversation. The questions ranged from{" "}
                <span className="text-foreground-subtle italic">
                  [ PLACEHOLDER &mdash; fill in later ]
                </span>
                . I served as Vice President of Finance, building the budget and cost structure, including
                margins that scaled from roughly 44% to 68% with volume. We priced the deck at $15 against
                competitors charging $27 and $40, and set aside 10% of every sale for Foundry BC, a nonprofit
                providing free youth mental health support. The whole project was built around two UN
                Sustainable Development Goals: Good Health &amp; Well-Being, and Quality Education.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
                Within the first week of finishing production, we&rsquo;d sold over half our stock and brought
                in more than $700 in revenue. We did turn a profit, but{" "}
                <span className="text-foreground-subtle italic">
                  [ PLACEHOLDER &mdash; fill in later ]
                </span>
                . The bigger lesson was learning to collaborate with a large team to bring a real, visible
                product into the world, and learning what it means to take risks and work hard for it: we each
                put in over $100 of our own money just to get the product made.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
                The project later let me apply for Junior Achievement&rsquo;s Auditory and Presentation Skills
                Award, where I won a $2,500 scholarship award for sharing my experience in the Company Program.
                (More of that side of things lives in the Speaking &amp; Leadership world.)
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

              <div className="mt-4 grid grid-cols-3 gap-4">
                <div>
                  <span className="font-serif block text-2xl text-primary italic">50%+</span>
                  <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">
                    stock sold in week 1
                  </span>
                </div>
                <div>
                  <span className="font-serif block text-2xl text-primary italic">$700+</span>
                  <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">in revenue</span>
                </div>
                <div>
                  <span className="font-serif block text-2xl text-primary italic">$2,500</span>
                  <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">
                    Presentation Skills Award
                  </span>
                </div>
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
                <Link
                  href="/worlds/creating/mind-over-media"
                  className="font-caption text-[10px] text-foreground-subtle underline decoration-foreground-subtle/40 underline-offset-4 hover:text-primary hover:decoration-primary/40"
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
                  <p className="font-caption mt-1 text-[10px] text-foreground-subtle">Personal project, a web app</p>
                </div>
                <span className="font-caption text-[10px] text-primary">In beta</span>
              </div>

              <InViewVideo
                src="/worlds/creating/karatetraininglog.mp4"
                className="mt-6 aspect-[496/886] max-h-[520px] w-full border border-border-subtle object-cover"
              />

              <p className="mt-6 text-sm leading-relaxed text-foreground-muted">
                Building this website is what got me teaching myself to code, and karate is where I decided to
                point that new skill first, not two passions forced together, just two things I actually care
                about landing on the same page. I&rsquo;ve trained and competed for over eleven years, and
                there was no real training log built for a sport this size, especially not around here, so I
                built one myself, for my club and my teammates to actually use.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
                The app has five tabs. Dashboard gives an overview at a glance, Logs is where training
                sessions get recorded, Comps tracks competition results, and Profile holds personal settings.
                The fifth, Unfiltered, is the one built around the mental side of the sport specifically.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
                Eleven years of competing does not come with constant motivation. I went through real
                stretches without it: stress, expectations, a full year where I stepped away entirely. Coming
                back changed what I wanted that tab to be. It&rsquo;s just open space to log how you&rsquo;re
                actually feeling that day, a journal entry with no structure and no filter. A lot of the
                athletes I know go through the same thing with nowhere to put it.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
                Unfiltered also has a Why I Do It entry you write once and keep coming back to: the reason you
                train, saved somewhere you&rsquo;ll actually see it again. It links out to research on
                athlete burnout and motivation, shows an average-mood display, and lists resources like
                therapist directories, things I think would have helped me back then too.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-4">
                <Link
                  href="/worlds/creating/karate-log"
                  className="font-caption text-[10px] text-foreground-subtle underline decoration-foreground-subtle/40 underline-offset-4 hover:text-primary hover:decoration-primary/40"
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
