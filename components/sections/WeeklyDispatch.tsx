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
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-6">
            <h2 className="font-caption text-xs tracking-[0.4em] text-foreground-muted uppercase">Weekly Dispatch</h2>
            <span className="h-px flex-grow bg-border-subtle" />
            <span className="font-caption text-[10px] text-foreground-subtle opacity-60">Vol_01 // Issue_42</span>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 sm:grid-cols-[minmax(0,220px)_1fr] sm:gap-12">
          <Reveal delay={0.05}>
            {/* Real camera image (references/stitch-home-v1/layout/cameraborder.png)
                — the grey rectangle is its actual LCD screen. Sized to the
                photo's own aspect ratio so the inset percentages below line
                up with the screen exactly. Swap the placeholder div for a
                real <Image> once there's a photo to drop in. */}
            <div className="relative mx-auto aspect-[267/203] w-full max-w-[240px] -rotate-2">
              <Image
                src="/homepage/camera-border.png"
                alt="A digital camera, back-facing, with its LCD screen visible"
                fill
                sizes="240px"
                className="object-contain drop-shadow-lg"
              />
              <div className="absolute top-[27%] left-[7%] flex h-[58%] w-[50%] items-center justify-center border border-black/10 bg-foreground-subtle/20">
                <span className="font-caption px-1 text-center text-[8px] leading-tight text-foreground-subtle/70 uppercase">
                  Photo pending
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="noise shadow-premium rotate-1 border border-border-subtle bg-manila p-8 sm:p-10">
              <h3 className="font-caption border-b border-primary/20 pb-3 text-[11px] font-bold tracking-widest uppercase">
                Specimen label: 042
              </h3>
              <p className="font-mono mt-6 text-lg text-foreground italic">
                &ldquo;Item 042 // Weekly Highlight: Finding the right light in the archives.&rdquo;
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-primary/10 pt-6">
                <div>
                  <span className="font-caption block text-[9px] text-foreground-subtle uppercase">Date</span>
                  <span className="text-sm text-foreground">2026.07.25</span>
                </div>
                <div>
                  <span className="font-caption block text-[9px] text-foreground-subtle uppercase">Status</span>
                  <span className="text-sm font-bold text-primary">Curated</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.16}>
          <p className="mt-8 max-w-md border-l-2 border-border-strong pl-4 text-sm leading-relaxed text-foreground-muted italic">
            A recurring log of visual discoveries and structural observations from the ongoing digitization of the
            Chan-Sato archives.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
