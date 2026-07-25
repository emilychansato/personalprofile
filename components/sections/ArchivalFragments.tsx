"use client";

import Image from "next/image";
import { Reveal } from "@/public/animations/Reveal";

// Corkboard of small personal notes, adapted from the Stitch homepage
// mockup's "Archival Fragments" section (references/stitch-home-v1).
// Per Emily: use the mockup's placeholder text for now (Little Joys, Quick
// Intel, Future Wishes) — she'll swap in her own real answers later — with
// one real substitution already in: the "Current fav song" card. Two
// aesthetic quote images and four corkboard pin/clip decorations (also
// supplied by Emily) are layered on top for the scrapbook feel.
//
// Each card carries the mockup's own hover-wiggle interaction (wobbles
// around its resting tilt on hover — see .hover-wiggle/@keyframes wiggle in
// globals.css) via an inline --orig-rotation matching its Tailwind rotate
// class, and each pinned decoration gets the mockup's .float-element
// ambient bob. Missed both on the first pass — Reveal only covers the
// scroll-in fade, not these.
const LITTLE_JOYS = ["Fresh matcha", "Rainy days in Vancouver", "The perfect kata", "Ink on heavy paper"];

const QUICK_INTEL = ["Fluent in 3 languages", "Started working at 13", "Night owl by design"];

const FUTURE_WISHES = ["Somehow find a golden retriever x dachshund", "Yogurt prices drop", "[ placeholder for etc ]"];

export function ArchivalFragments() {
  return (
    <section className="border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-6">
            <h2 className="font-caption text-xs tracking-[0.4em] text-foreground-muted uppercase">
              Archival Fragments
            </h2>
            <span className="h-px flex-grow bg-border-subtle" />
            <span className="font-caption text-[10px] text-foreground-subtle opacity-60">Box_ref: misc_04</span>
          </div>
        </Reveal>

        <div className="mt-20 flex flex-wrap items-start justify-center gap-x-10 gap-y-16 sm:gap-x-14">
          <Reveal delay={0.05}>
            <div
              className="noise shadow-premium hover-wiggle relative w-60 -rotate-2 cursor-pointer border border-border-subtle bg-surface p-6"
              style={{ "--orig-rotation": "-2deg" } as React.CSSProperties}
            >
              {/* Wooden pushpin (references/stitch-home-v1/layout/pin3.png) */}
              <div className="float-element absolute -top-8 left-1/2 h-12 w-12 -translate-x-1/2 -rotate-6">
                <Image src="/homepage/pin-pushpin.png" alt="" aria-hidden fill sizes="48px" className="object-contain" />
              </div>
              <h3 className="font-caption border-b border-primary/20 pb-2 text-[10px] tracking-widest text-primary uppercase">
                Little joys // log
              </h3>
              <ul className="font-mono mt-4 space-y-2 text-sm text-foreground-muted">
                {LITTLE_JOYS.map((joy) => (
                  <li key={joy}>• {joy}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              className="noise shadow-premium hover-wiggle relative w-48 rotate-3 cursor-pointer bg-manila p-5"
              style={{ "--orig-rotation": "3deg" } as React.CSSProperties}
            >
              {/* Paperclip (references/stitch-home-v1/layout/pin2.png),
                  clipped onto the top edge like a real note. */}
              <div className="float-element absolute -top-6 -right-3 h-14 w-14 rotate-45">
                <Image
                  src="/homepage/pin-paperclip.png"
                  alt=""
                  aria-hidden
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <h3 className="font-caption text-[10px] font-bold uppercase">Quick intel</h3>
              <div className="font-mono mt-3 space-y-2 text-xs text-foreground italic">
                {QUICK_INTEL.map((fact) => (
                  <p key={fact}>— {fact}</p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            {/* "Current fav song" — the real album art ("transfoorm.jpg")
                as the base image (no widget frame), Miffy tucked on the
                top-right corner of the image itself (not overlapping the
                heading above), and the vinyl record hanging off the
                bottom-right corner — left hanging off deliberately, since
                Emily's going to animate it spinning later. Heading sits
                above, song credit below — split instead of one combined
                note. */}
            <div
              className="hover-wiggle mt-8 w-40 -rotate-1 cursor-pointer"
              style={{ "--orig-rotation": "-1deg" } as React.CSSProperties}
            >
              <span className="font-caption mb-2 block text-center text-[9px] font-bold tracking-widest text-primary uppercase">
                Current fav song
              </span>

              <div className="relative">
                {/* Bigger and hangs off further than before, but the top
                    offset stays modest so it doesn't creep back up into
                    the "Current fav song" heading above. */}
                <div className="float-element absolute -top-5 -right-9 z-20 h-28 w-28 rotate-12">
                  <Image
                    src="/homepage/miffy-headphones.png"
                    alt=""
                    aria-hidden
                    fill
                    sizes="112px"
                    className="object-contain drop-shadow-md"
                  />
                </div>

                <div className="shadow-premium-lg relative aspect-square w-full overflow-hidden">
                  <Image
                    src="/homepage/transform-album-art.jpg"
                    alt="Transform — Daniel Caesar (album art)"
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>

                {/* Spinning vinyl — animate-vinyl-spin (3s linear infinite,
                    defined in globals.css) instead of Tailwind's built-in
                    animate-spin, which is a fast 1s loading-spinner speed.
                    No static rotate class here on purpose: a "to: 360deg"
                    keyframe animates from whatever transform is already on
                    the element, so a static rotate would make it jump once
                    per loop instead of spinning seamlessly. Hangs off the
                    bottom-left corner deliberately. */}
                <div className="absolute -bottom-8 -left-8 z-10 h-20 w-20 animate-vinyl-spin drop-shadow-lg">
                  <Image
                    src="/homepage/vinyl-record.png"
                    alt="A vinyl record"
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </div>
              </div>

              <p className="font-mono mt-3 text-center text-[11px] text-foreground italic">
                Transform — Daniel Caesar
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div
              className="noise shadow-premium hover-wiggle relative w-56 rotate-2 cursor-pointer border border-border-subtle bg-surface p-6"
              style={{ "--orig-rotation": "2deg" } as React.CSSProperties}
            >
              {/* Safety pin (references/stitch-home-v1/layout/pin4.png) */}
              <div className="float-element absolute -top-6 left-6 h-12 w-12 rotate-90">
                <Image
                  src="/homepage/pin-safetypin.png"
                  alt=""
                  aria-hidden
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <h3 className="font-caption border-b border-primary/20 pb-2 text-[10px] tracking-widest text-primary uppercase">
                Future wishes // log
              </h3>
              <ul className="font-mono mt-4 space-y-2 text-[13px] text-foreground-muted">
                {FUTURE_WISHES.map((wish) => (
                  <li key={wish}>- {wish}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Two aesthetic quote images Emily added — pinned to the board
              like the rest of the fragments rather than laid out as
              separate "content" cards. */}
          <Reveal delay={0.25}>
            <div
              className="shadow-premium-lg hover-wiggle relative w-44 rotate-3 cursor-pointer bg-white p-2 pb-4"
              style={{ "--orig-rotation": "3deg" } as React.CSSProperties}
            >
              <div className="float-element absolute -top-7 left-1/2 h-14 w-14 -translate-x-1/2 -rotate-3">
                <Image src="/homepage/pin-clip.png" alt="" aria-hidden fill sizes="56px" className="object-contain" />
              </div>
              <div className="relative aspect-[736/910] w-full overflow-hidden">
                <Image
                  src="/homepage/quote-card-1.jpg"
                  alt="&ldquo;If not now, when?&rdquo; — a printed quote card"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div
              className="shadow-premium-lg hover-wiggle relative w-56 -rotate-2 cursor-pointer bg-white p-2 pb-3"
              style={{ "--orig-rotation": "-2deg" } as React.CSSProperties}
            >
              <div className="float-element absolute -top-6 -left-5 h-12 w-12 rotate-[-20deg]">
                <Image src="/homepage/pin-pushpin.png" alt="" aria-hidden fill sizes="48px" className="object-contain" />
              </div>
              <div className="relative aspect-[455/307] w-full overflow-hidden">
                <Image
                  src="/homepage/quote-card-2.jpg"
                  alt="A postcard reading &ldquo;always find time for the things that make you feel happy to be alive&rdquo;"
                  fill
                  sizes="224px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
