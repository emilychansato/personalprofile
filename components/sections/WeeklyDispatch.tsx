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
            {/* Camera-border PNG is gone (deleted from public/) -- just the
                photo itself now, framed simply rather than through the old
                camera-screen cutout. */}
            <div className="shadow-premium-lg relative mx-auto w-[340px] shrink-0 -rotate-12 sm:mr-[-1rem] sm:w-[460px]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/homepage/weekly-archive.png"
                  alt="This week's archive photo"
                  fill
                  sizes="460px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="noise shadow-premium z-10 w-full max-w-[220px] rotate-6 border border-border-subtle bg-manila p-5">
              <h3 className="font-caption border-b border-primary/20 pb-2 text-[10px] font-bold tracking-widest uppercase">
                Specimen label: 042
              </h3>
              <p className="font-mono mt-3 text-sm text-foreground italic">
                &ldquo;Buying four watermelon, $6.99 each!&rdquo;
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
