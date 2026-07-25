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
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-6">
            <h2 className="font-caption text-xs tracking-[0.4em] text-foreground-muted uppercase">Weekly Dispatch</h2>
            <span className="h-px flex-grow bg-border-subtle" />
            <span className="font-caption text-[10px] text-foreground-subtle opacity-60">Vol_01 // Issue_42</span>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          {/* Real camera image (references/stitch-home-v1/layout/cameraborder.png)
              — the grey rectangle is its actual LCD screen. Sized to the
              photo's own aspect ratio so the inset percentages below line
              up with the screen exactly. Swap the placeholder div for a
              real <Image> once there's a photo to drop in. Native source is
              only 267x203 — kept under ~380px wide (roughly 1.4x) rather
              than the earlier 520px (~2x) so the upscale doesn't visibly
              soften it; a higher-resolution source would let this go bigger. */}
          <div className="relative mx-auto mt-10 aspect-[267/203] w-full max-w-[380px] -rotate-1">
            <Image
              src="/homepage/camera-border.png"
              alt="A digital camera, back-facing, with its LCD screen visible"
              fill
              sizes="(min-width: 640px) 380px, 70vw"
              className="object-contain drop-shadow-lg"
              priority
            />
            <div className="absolute top-[27%] left-[7%] flex h-[58%] w-[50%] items-center justify-center border border-black/10 bg-foreground-subtle/20">
              <span className="font-caption px-1 text-center text-[9px] leading-tight text-foreground-subtle/70 uppercase">
                Photo pending
              </span>
            </div>
          </div>
        </Reveal>

        {/* Specimen label — back to a card, just smaller than the original. */}
        <Reveal delay={0.12}>
          <div className="noise shadow-premium mx-auto mt-8 max-w-[380px] rotate-1 border border-border-subtle bg-manila p-5">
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

        <Reveal delay={0.18}>
          <p className="mt-8 max-w-md border-l-2 border-border-strong pl-4 text-sm leading-relaxed text-foreground-muted italic">
            A recurring log of visual discoveries and structural observations from the ongoing digitization of the
            Chan-Sato archives.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
