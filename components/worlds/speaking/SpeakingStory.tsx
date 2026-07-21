"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/public/animations/Reveal";
import { cn } from "@/lib/utils";
import VariableProximity from "@/components/ui/VariableProximity";

const IMG = {
  hallOfFame: "/worlds/speaking/hall-of-fame-screens.jpg",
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
  const headlineRef = useRef<HTMLHeadingElement>(null);

  return (
    <div className="overflow-x-hidden">
      {/* Beat 1 — opening hero: full-bleed, headline + a smaller layered caption
          on the lower edge. Promoted to the opening spot after the original
          hero photo was dropped — this was already the strongest wide shot
          in the set (the symmetrical dual-screen composition). */}
      <section className="relative pt-4 pb-24 sm:pt-8 sm:pb-32">
        <Reveal y={0} className="w-full">
          <div className="noise relative aspect-[4/5] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
            <ParallaxImage
              src={IMG.hallOfFame}
              alt="On stage at the BC Business Laureates Hall of Fame, the room seated behind two flanking screens"
              range={22}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
          </div>
        </Reveal>

        <div className="relative z-10 mx-auto -mt-24 max-w-4xl px-6 sm:-mt-32 sm:px-8">
          <Reveal delay={0.1}>
            <h2
              ref={headlineRef}
              className="font-serif text-5xl leading-[0.95] tracking-tight text-foreground italic sm:text-7xl lg:text-8xl"
            >
              <VariableProximity
                label="I used to think"
                containerRef={headlineRef}
                fromFontVariationSettings="'wght' 500"
                toFontVariationSettings="'wght' 900"
              />
              <br />
              <VariableProximity
                label="confidence was"
                containerRef={headlineRef}
                fromFontVariationSettings="'wght' 500"
                toFontVariationSettings="'wght' 900"
              />{" "}
              <VariableProximity
                label="born."
                containerRef={headlineRef}
                fromFontVariationSettings="'wght' 500"
                toFontVariationSettings="'wght' 900"
                className="text-primary"
              />
            </h2>
          </Reveal>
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

      {/* Beat 2 — in the moment: asymmetric pair, one image overlapping the other */}
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-7">
            <Reveal delay={0.05} y={0}>
              <div className="aspect-[4/5] w-full overflow-hidden">
                <ParallaxImage src={IMG.candidProfile} alt="Mid-sentence, profile, teammates soft-focus behind" />
              </div>
            </Reveal>
            <Reveal delay={0.25} y={0} className="absolute -right-6 -bottom-10 z-10 hidden w-40 rotate-3 sm:-right-10 sm:-bottom-14 sm:block sm:w-56">
              <div className="polaroid-frame">
                {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
                <img src={IMG.teamStage} alt="On stage with the team" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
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

      {/* Full-bleed dark manifesto band — the one deliberate departure from
          the rest of the site's all-cream canvas, borrowed as a structural
          idea (oscillate light/dark for rhythm, right-aligned column, hairline
          rules instead of shadows) rather than any of Hyer's actual colors —
          this uses the site's own --primary burgundy, not their navy/ink. */}
      <div className="border-y border-border-strong/40">
        {/* Silk (components/ui/Silk.tsx) was tried here as an animated backdrop but
            pulled back after a WebGLRenderer "Context Lost" error showed up in dev —
            this site already runs a persistent global WebGL canvas (SplashCursor in
            layout.tsx) plus other WebGL galleries elsewhere, and stacking another
            always-on canvas risks exceeding the browser's concurrent-context budget.
            Re-enable only after confirming in a real browser that context count is fine. */}
        <section className="bg-primary py-24 sm:py-32">
          <div className="mx-auto max-w-5xl px-6 sm:px-8">
            <div className="ml-auto max-w-xl text-right">
              <Reveal delay={0.05}>
                <span className="font-caption text-[11px] text-primary-foreground/60">Support</span>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="font-serif mt-4 text-3xl leading-[1.05] text-primary-foreground italic sm:text-5xl">
                  None of it happened alone.
                </p>
              </Reveal>
              <Reveal delay={0.28} y={16}>
                <p className="mt-6 text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
                  Every competition had a team standing just off camera — the people who ran lines with me, who
                  told me honestly when a joke didn&apos;t land, who were somehow more nervous than I was.
                </p>
              </Reveal>
              <Reveal delay={0.38} y={16}>
                <p className="mt-4 text-sm leading-relaxed text-primary-foreground/60">
                  Karate taught me how to perform under pressure by myself. This taught me how to do it with
                  other people counting on me too.
                </p>
              </Reveal>
            </div>
          </div>
        </section>
      </div>

      {/* Beat 3 — the room: a wide shot with a second, smaller photo tucked
          over its corner — same overlap language as Beat 2, different
          proportions, so the page has rhythm rather than a repeated template. */}
      <div className="relative mx-auto mt-24 max-w-4xl px-6 sm:mt-32 sm:px-8">
        <Reveal delay={0.05} y={0}>
          <div className="aspect-[16/10] w-full overflow-hidden sm:aspect-[16/8]">
            <ParallaxImage src={IMG.galaWide} alt="The room, before the speech" range={20} />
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
