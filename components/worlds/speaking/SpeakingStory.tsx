"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/public/animations/Reveal";
import { cn } from "@/lib/utils";

const IMG = {
  hallOfFame: "/worlds/speaking/gala-room-establishing.jpg",
  candidProfile: "/worlds/speaking/candid-profile.jpg",
  teamStage: "/worlds/speaking/team-stage.jpg",
  galaWide: "/worlds/speaking/gala-wide.jpg",
  galaAmbient: "/worlds/speaking/gala-ambient.jpg",
  redCarpetPortrait: "/worlds/speaking/red-carpet-portrait.jpg",
  laureatesPortrait: "/worlds/speaking/laureates-portrait.jpg",
  flowersCandid: "/worlds/speaking/flowers-candid.jpg",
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

// First-draft reflective copy, grounded only in confirmed facts (JABC Oratory
// Award, Prosper Vancouver finalist, the karate discipline throughline
// already established elsewhere on the site). Written for Emily to rewrite
// into her own specific memories — not asserted as her verbatim voice.
export function SpeakingStory() {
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
              JABC Oratory &amp; Presentation Skills Award — BLBC Hall of Fame Gala
            </p>
          </Reveal>
          <Reveal delay={0.32} y={16}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground-muted">
              Junior Achievement BC gives that award to a graduate of one of their programs, and the way you
              actually collect it is by getting up and giving a one-minute speech — on their stage, at their Hall
              of Fame gala, in a room that runs past a thousand seats. Mine wasn&apos;t born knowing how to do
              that. It was built the same way anything else is — one shaking-hands introduction, one competition
              speech, one classroom presentation at a time, until the shaking stopped meaning I wasn&apos;t ready
              for it.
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
      </div>

      {/* Beat 3 — in the moment: asymmetric pair, one image overlapping the
          other. The zoom continues: from the whole stage down to her
          specifically, mid-gesture, with the team. */}
      <div className="mx-auto mt-24 max-w-5xl px-6 sm:mt-32 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-7">
            <Reveal delay={0.05} y={0}>
              <div className="aspect-[4/5] w-full overflow-hidden">
                <ParallaxImage src={IMG.teamStage} alt="On stage with the team, the Hall of Fame title card behind" />
              </div>
            </Reveal>
            <Reveal delay={0.25} y={0} className="absolute -right-6 -bottom-10 z-10 hidden w-40 rotate-3 sm:-right-10 sm:-bottom-14 sm:block sm:w-56">
              <div className="polaroid-frame">
                {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
                <img
                  src={IMG.candidProfile}
                  alt="Mid-sentence, profile, teammates soft-focus behind"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-left"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pl-6">
            <Reveal delay={0.15}>
              <span className="font-caption text-[11px] text-primary">Preparation</span>
              <p className="mt-4 text-lg leading-relaxed text-foreground sm:text-xl">
                Every speech starts long before the stage — reciting lines to no one in a kitchen, running through
                an opening line one more time in a hallway, standing in a green room with people who are just as
                nervous as you are.
              </p>
              <p className="mt-6 text-sm leading-relaxed text-foreground-muted">
                What people see on stage is maybe two minutes of the actual work.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Beat 4 — quiet close: a loose, small-scale cluster, not a hero image */}
      <div className="mx-auto mt-32 max-w-3xl px-6 sm:mt-44 sm:px-8">
        <Reveal y={0}>
          <div className="h-px w-16 bg-border-strong" />
        </Reveal>
        <Reveal delay={0.05}>
          <h3 className="font-serif mt-10 text-3xl text-foreground italic sm:text-4xl">What it means now.</h3>
        </Reveal>
        <Reveal delay={0.12} y={16}>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-foreground-muted">
            I don&apos;t think I&apos;ll ever stop feeling some version of nervous before I step up to a microphone.
            I&apos;ve just stopped mistaking that feeling for a sign I shouldn&apos;t be there.
          </p>
        </Reveal>
      </div>

      <div className="relative mx-auto mt-16 max-w-4xl px-6 pb-8 sm:mt-20 sm:px-8">
        <div className="grid grid-cols-2 items-end gap-6 sm:grid-cols-3 sm:gap-10">
          <Reveal delay={0.05} y={20} className="col-span-1">
            <div className="polaroid-frame rotate-[-3deg]">
              {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
              <img src={IMG.redCarpetPortrait} alt="Red carpet, holding flowers, a quiet moment" loading="lazy" decoding="async" className="aspect-[3/4] w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.15} y={20} className="col-span-1 sm:mt-10">
            <div className="polaroid-frame rotate-2">
              {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
              <img src={IMG.laureatesPortrait} alt="In front of the Leadership, Legacy, Integrity, Vision wall" loading="lazy" decoding="async" className="aspect-[3/4] w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.25} y={20} className="col-span-2 sm:col-span-1">
            <div className="polaroid-frame rotate-[-1deg]">
              {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
              <img src={IMG.flowersCandid} alt="Walking off after, still holding the flowers" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover sm:aspect-[3/4]" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <p className="mt-14 max-w-md text-lg leading-relaxed text-foreground sm:mt-20 sm:text-xl">
            Speaking, it turns out, was never really about the stage. It was about learning that my voice —
            trained, rehearsed, occasionally shaking — was worth using in the first place.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
