"use client";

import { useRef, type CSSProperties } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/public/animations/Reveal";
import { useTilt } from "@/hooks/useTilt";
import { SpeechExcerpt } from "@/components/worlds/speaking/SpeechExcerpt";
import { cn } from "@/lib/utils";

const IMG = {
  hallOfFame: "/worlds/speaking/gala-room-establishing.jpg",
  candidProfile: "/worlds/speaking/candid-profile.jpg",
  teamStage: "/worlds/speaking/team-stage.jpg",
  galaWide: "/worlds/speaking/gala-wide.jpg",
  galaAmbient: "/worlds/speaking/gala-ambient.jpg",
  redCarpetPortrait: "/worlds/speaking/red-carpet-portrait.jpg",
  laureatesPortrait: "/worlds/speaking/laureates-portrait.jpg",
};

// A gentle scroll-linked drift — same useScroll/useTransform idiom Hero.tsx
// already uses for its own panel, just applied per-image instead of per-section.
function ParallaxImage({
  src,
  alt,
  range = 28,
  className,
  style,
}: {
  src: string;
  alt: string;
  range?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);

  return (
    <div ref={ref} className="h-full w-full overflow-hidden" style={style}>
      <motion.img src={src} alt={alt} loading="lazy" decoding="async" style={{ y }} className={cn("h-full w-full scale-110 object-cover", className)} />
    </div>
  );
}

// Cursor-reactive 3D tilt on the closing portrait specifically -- reusing
// the same useTilt hook ArchivalFragments.tsx's corkboard cards and
// WorkHero.tsx's identity panel already use, rather than inventing a new
// mechanic. Picked for this one photo (not any of the other seven) because
// the existing code comment above Beat 4 already treats this as the
// essay's intentional "landing" image, the one thing it's meant to end
// on -- tilt gives that specific moment some life instead of it just
// fading in like every other photo on the page.
function TiltablePortrait({ children }: { children: React.ReactNode }) {
  const { ref, rotateX, rotateY, handlePointerMove, handlePointerLeave } = useTilt(8);
  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
    >
      {children}
    </motion.div>
  );
}

// First-draft reflective copy, grounded only in confirmed facts (JABC Oratory
// Award, Prosper Vancouver finalist, the karate discipline throughline
// already established elsewhere on the site). Written for Emily to rewrite
// into her own specific memories — not asserted as her verbatim voice.
// `children` renders between Beat 2 and Beat 3 -- vogue-critic's Speaking
// brainstorm flagged the cue-card stack (SpeakingTakeaways) as buried at
// the very end of the page, after every beat, making this whole essay the
// site's longest unbroken passive scroll. SpeakingWorld.tsx now passes
// SpeakingTakeaways in here instead of rendering it after SpeakingStory
// entirely, so there's a touchable object roughly a third of the way
// through instead of only at the finish line.
export function SpeakingStory({ children }: { children?: React.ReactNode }) {
  return (
    <div className="overflow-x-hidden">
      {/* Beat 1 — opening hero: full-bleed, then a smaller layered caption on
          the lower edge. The scale first — a wide view of the ballroom
          before zooming into the stage in the beats that follow. */}
      <section className="relative pt-4 pb-24 sm:pt-8 sm:pb-32">
        <Reveal y={0} className="w-full">
          {/* Was aspect-[4/5] on mobile -- a portrait box forcing object-cover
              to crop the sides off a wide room shot, same issue fixed on
              Karate's photos. Shortened to aspect-[4/3] and switched to
              object-contain on mobile only so the whole room is visible
              horizontally (smaller, but complete); sm+/lg: keep the
              original widescreen cover crop untouched. */}
          <div className="noise relative aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
            <ParallaxImage
              src={IMG.hallOfFame}
              alt="A wide view of the ballroom, hanging lantern lights, before the speech"
              range={22}
              className="scale-100 object-contain sm:scale-110 sm:object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
          </div>
        </Reveal>

        {/* -mt-24 was tuned for the old tall aspect-[4/5] mobile frame, where
            pulling the caption up 96px still only reached the image's own
            bottom gradient fade. Now that mobile uses a much shorter
            aspect-[4/3] frame, that same overlap pulled the text up into
            the middle of the photo instead, making it unreadable against
            the busy background. Mobile now sits just below the frame
            instead of overlapping it; sm+ (still the tall widescreen crop)
            keeps the original overlap effect untouched. */}
        <div className="relative z-10 mx-auto mt-4 max-w-4xl px-6 sm:-mt-32 sm:px-8">
          <Reveal delay={0.22}>
            <p className="font-caption mt-6 text-xs tracking-widest text-foreground-subtle uppercase">
              JABC Oratory &amp; Presentation Skills Award, BLBC Hall of Fame Gala
            </p>
          </Reveal>
          <Reveal delay={0.32} y={16}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground-muted">
              In May 2026, I received the{" "}
              <a
                href="https://jabc.org/awards/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-2 underline-offset-2 text-primary decoration-primary/70 hover:decoration-primary"
              >
                Oratory and Presentation Skills Award
              </a>{" "}
              at the Business Laureates of BC Hall of Fame Gala, one of four students recognized across the
              province that year.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Beat 2 — the room, with her on it: a wide shot with a second,
          smaller photo tucked over its corner. Follows straight from Beat 1's
          empty-room scale shot with the same room now showing exactly how
          big the stage/screens were relative to one person standing on it. */}
      <div className="relative mx-auto mt-24 max-w-4xl px-6 sm:mt-32 sm:px-8">
        <Reveal delay={0.05} y={0}>
          <div className="aspect-[16/10] w-full overflow-hidden sm:aspect-[16/8]">
            <ParallaxImage src={IMG.galaWide} alt="On stage at the BC Business Laureates Hall of Fame, both jumbotron screens live behind" range={20} />
          </div>
        </Reveal>
        <Reveal delay={0.22} y={0} className="relative z-10 mt-[-2.5rem] ml-auto mr-4 w-1/2 sm:mt-[-3.5rem] sm:w-2/5 lg:w-1/3">
          <div className="polaroid-frame rotate-2">
            {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
            <img src={IMG.galaAmbient} alt="The room, candlelight and lantern-lit ceiling" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="font-caption mt-6 text-[11px] text-foreground-subtle">
            Business Laureates of BC Hall of Fame Gala, Vancouver
          </p>
        </Reveal>
        <Reveal delay={0.38} y={16}>
          <p className="mt-4 max-w-md text-base leading-relaxed text-foreground-muted">
            That same night, JABC inducted five new members into the Business Laureates of BC Hall of Fame:
            Dr. Julia Levy, former CEO of QLT and a UBC professor whose pharmaceutical research reshaped an
            entire field; Amar Doman of Futura Corporation; Bob Gaglardi, who built Northland Properties from
            the ground up; Jake Kerr, chair of Mosaic Forest Management; and Barry Lapointe, chairman of KF
            Aerospace.
          </p>
        </Reveal>
        <Reveal delay={0.44} y={16}>
          <p className="mt-4 max-w-md text-base leading-relaxed text-foreground-muted">
            Getting to speak on the same stage as five people who have spent decades building the companies
            and institutions that shape this province was incredibly inspiring and made me think more
            about the kind of long-term impact I hope to have through my own work.
          </p>
        </Reveal>
        <Reveal delay={0.52} y={16}>
          <p className="mt-6 max-w-md text-base leading-relaxed text-foreground-muted">
            At the beginning of this year, I had the opportunity to participate in the{" "}
            <a
              href="https://jabc.org/companyprogram/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-2 underline-offset-2 text-primary decoration-primary/70 hover:decoration-primary"
            >
              Junior Achievement British Columbia Company Program
            </a>
            , a 16-week program where teams of high school students launch a real business, taking on
            executive roles and running it with mentorship from local business professionals. My team
            created{" "}
            <Link
              href="/worlds/creating/mind-over-media"
              className="underline decoration-2 underline-offset-2 text-primary decoration-primary/70 hover:decoration-primary"
            >
              Mind Over Media
            </Link>
            , a deck of 50 open-ended philosophy prompts with no right answers, priced to actually turn a
            profit while donating 10% of every sale to Foundry BC.
          </p>
        </Reveal>
        <Reveal delay={0.58} y={16}>
          <p className="mt-6 max-w-md text-base leading-relaxed text-foreground-muted">
            This program allowed me to apply for and receive the Oratory and Presentation Skills Award:
            it&rsquo;s given to four students across BC every year, awarded $2,500 in recognition of their
            speaking and presentation skills, with the chance to give a one-minute speech at the Hall of
            Fame Gala, in a room that runs past a thousand seats.
          </p>
        </Reveal>
      </div>

      {children}

      {/* Beat 3 — in the moment: two small, equal-weight photos side by
          side, neither one dominating. Emily didn't like either version of
          the big-plus-overlapping-polaroid pairing, so this drops the
          asymmetry entirely instead of picking one of the two options. */}
      <div className="mx-auto mt-24 max-w-2xl px-6 sm:mt-32 sm:px-8">
        {/* Was an even 2-up grid -- the right photo (candid profile) is now
            the smaller supporting one per feedback, so this uses an
            unequal grid + bottom alignment instead of two same-size
            columns. */}
        <div className="grid grid-cols-[1.4fr_1fr] items-end gap-6 sm:gap-8">
          <Reveal delay={0.05} y={0}>
            <div className="polaroid-frame -rotate-2">
              {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
              <img
                src={IMG.teamStage}
                alt="On stage with the team, the Hall of Fame title card behind"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15} y={0}>
            <div className="polaroid-frame rotate-2">
              {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
              <img
                src={IMG.candidProfile}
                alt="Mid-sentence, profile, teammates soft-focus behind"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-left"
              />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Beat 4 — quiet close: a single red-carpet frame (the flowers-candid
          pair photo that used to sit beside it is gone per feedback), then
          one larger closing frame by itself (the Leadership/Legacy/
          Integrity/Vision wall portrait) -- vogue-critic flagged the old
          three-up grid for ending the essay on whichever photo happened to
          be third rather than its strongest. The wall portrait reads as the
          most "official," awarded moment of the set, so it gets to be the
          one thing the essay actually lands on, full width, not sharing
          space. */}
      <div className="mx-auto mt-32 max-w-3xl px-6 sm:mt-44 sm:px-8">
        <Reveal y={0}>
          <div className="h-px w-16 bg-border-strong" />
        </Reveal>
      </div>

      <div className="relative mx-auto mt-16 flex max-w-2xl justify-center px-6 sm:mt-20 sm:px-8">
        <Reveal delay={0.05} y={20} className="w-48 sm:w-56">
          <div className="polaroid-frame rotate-[-3deg]">
            {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
            <img src={IMG.redCarpetPortrait} alt="Red carpet, holding flowers, a quiet moment" loading="lazy" decoding="async" className="aspect-[3/4] w-full object-cover" />
          </div>
        </Reveal>
      </div>

      <div className="relative mx-auto mt-16 max-w-2xl px-6 pb-8 sm:mt-24 sm:px-8">
        <Reveal delay={0.1} y={24}>
          <TiltablePortrait>
            {/* Was aspect-[4/3] (landscape) on a portrait-orientation photo
                (a full-body shot in front of a tall sign), so the crop cut
                off either the signage above or her feet below. Switched to
                aspect-[3/4] and capped the width so it doesn't just get
                taller at the old full-bleed container width. */}
            <div className="polaroid-frame mx-auto w-full max-w-sm rotate-2 cursor-grab">
              {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
              <img
                src={IMG.laureatesPortrait}
                alt="In front of the Leadership, Legacy, Integrity, Vision wall"
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </TiltablePortrait>
          <p className="font-caption mt-4 text-center text-[10px] text-foreground-subtle uppercase">
            Leadership. Legacy. Integrity. Vision.
          </p>
        </Reveal>
      </div>

      <div className="mt-20 sm:mt-28">
        <Reveal delay={0.1} y={16}>
          <SpeechExcerpt />
        </Reveal>
      </div>
    </div>
  );
}
