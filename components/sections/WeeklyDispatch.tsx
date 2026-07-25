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
              real <Image> once there's a photo to drop in. */}
          <div className="relative mx-auto mt-10 aspect-[267/203] w-full max-w-[520px] -rotate-1">
            <Image
              src="/homepage/camera-border.png"
              alt="A digital camera, back-facing, with its LCD screen visible"
              fill
              sizes="(min-width: 640px) 520px, 100vw"
              className="object-contain drop-shadow-lg"
              priority
            />
            <div className="absolute top-[27%] left-[7%] flex h-[58%] w-[50%] items-center justify-center border border-black/10 bg-foreground-subtle/20">
              <span className="font-caption px-1 text-center text-[10px] leading-tight text-foreground-subtle/70 uppercase">
                Photo pending
              </span>
            </div>
          </div>
        </Reveal>

        {/* Specimen label — a caption now, not a card. */}
        <Reveal delay={0.12}>
          <div className="mx-auto mt-6 max-w-[520px] border-t border-border-subtle pt-3">
            <p className="font-mono text-sm text-foreground-muted italic">
              &ldquo;Item 042 // Weekly Highlight: Finding the right light in the archives.&rdquo;
            </p>
            <div className="font-caption mt-2 flex items-center gap-4 text-[10px] text-foreground-subtle uppercase">
              <span>Specimen 042</span>
              <span aria-hidden>·</span>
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
