"use client";

import Image from "next/image";
import { Reveal } from "@/public/animations/Reveal";

// A single static entry, adapted from the Stitch homepage mockup's "Weekly
// Dispatch" section (references/stitch-home-v1) — per Emily's call, a
// one-off rather than a real recurring feature (that would need an actual
// content pipeline this site doesn't have yet). Text is the mockup's
// placeholder copy, pending her real edit.
export function WeeklyDispatch() {
  return (
    <section className="border-t border-border-subtle py-24 sm:py-32">
      {/* Section-wide fade-up on top of the individual staggered Reveals
          below, so the whole section reads as one entrance rather than
          just its inner pieces. */}
      <Reveal>
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-6">
            <h2 className="font-caption text-xs tracking-[0.4em] text-foreground-muted uppercase">Weekly Dispatch</h2>
            <span className="h-px flex-grow bg-border-subtle" />
            <span className="font-caption text-[10px] text-foreground-subtle opacity-60">Vol_01 // Issue_42</span>
          </div>
        </Reveal>

        {/* Camera and specimen label side by side, each tilted a touch the
            opposite way, like two things dropped next to each other on a
            desk — rather than stacked one above the other. */}
        <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-center sm:gap-2">
          <Reveal delay={0.05}>
            {/* Real camera image (references/stitch-home-v1/layout/
                "digi cam boroder.jpg") — the white rectangle is its actual
                LCD screen. Sized to the photo's own aspect ratio so the
                inset percentages below line up with the screen exactly.
                Swap the placeholder div for a real <Image> once there's a
                photo to drop in. */}
            <div className="relative mx-auto w-[260px] shrink-0 -rotate-12 sm:mr-[-1rem] sm:w-[340px]">
              <div className="relative aspect-[360/640] w-full">
                <Image
                  src="/homepage/digicam-border.png"
                  alt="A digital camera, back-facing, with its LCD screen visible, decorated with stars and a flower"
                  fill
                  sizes="340px"
                  className="object-contain drop-shadow-lg"
                  priority
                />
                <div className="absolute top-[35%] left-[6%] flex h-[27%] w-[58%] items-center justify-center border border-black/10 bg-foreground-subtle/10">
                  <span className="font-caption px-1 text-center text-[8px] leading-tight text-foreground-subtle/70 uppercase">
                    Photo pending
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="noise shadow-premium z-10 w-full max-w-[220px] rotate-6 border border-border-subtle bg-manila p-5">
              <h3 className="font-caption border-b border-primary/20 pb-2 text-[10px] font-bold tracking-widest uppercase">
                Specimen label: 042
              </h3>
              <p className="font-mono mt-3 text-sm text-foreground italic">
                &ldquo;Item 042 // Weekly Highlight: Finding the right light in the archives.&rdquo;
              </p>
              <div className="font-caption mt-3 flex items-center gap-3 border-t border-primary/10 pt-3 text-[9px] text-foreground-subtle uppercase">
                <span>2026.07.25</span>
                <span aria-hidden>·</span>
                <span className="text-primary">Curated</span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.18}>
          <p className="mt-10 max-w-md border-l-2 border-border-strong pl-4 text-sm leading-relaxed text-foreground-muted italic">
            A recurring log of visual discoveries and structural observations from the ongoing digitization of the
            Chan-Sato archives.
          </p>
        </Reveal>
      </div>
      </Reveal>
    </section>
  );
}
