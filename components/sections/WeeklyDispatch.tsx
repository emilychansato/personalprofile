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
                inset percentages below line up with the screen exactly. */}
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
                {/* Shrunk in slightly from the screen's outer bounds (was
                    flush to the edges) as a safety margin -- any tiny
                    misalignment between this overlay and the PNG's actual
                    screen boundary was showing as the photo spilling onto
                    the camera's plastic body. object-position pushed hard
                    toward bottom-left so the visible crop trims heavily off
                    the top and right instead of centering. */}
                <div className="absolute top-[40%] left-[8%] h-[26%] w-[58%] overflow-hidden border border-black/10">
                  {/* object-position alone was already maxed toward the
                      bottom/left (as far as it can crop without zooming) --
                      anchored top-left and scaled up instead, so the extra
                      size extends past the box's bottom-right edge, which
                      overflow-hidden then clips off. */}
                  <Image
                    src="/homepage/weekly-archive.jpeg"
                    alt="This week's archive photo"
                    fill
                    sizes="200px"
                    className="origin-top-left scale-150 object-cover object-left-top"
                  />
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
