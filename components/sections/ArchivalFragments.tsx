"use client";

import Image from "next/image";
import { Reveal } from "@/public/animations/Reveal";

// Corkboard of small personal notes, adapted from the Stitch homepage
// mockup's "Archival Fragments" section (references/stitch-home-v1).
// Per Emily: use the mockup's placeholder text for now (Little Joys, Quick
// Intel, Future Wishes) — she'll swap in her own real answers later — with
// one real substitution already in: the "Now Playing" song. Two aesthetic
// quote images and four corkboard pin/clip decorations (also supplied by
// Emily) are layered on top for the scrapbook feel.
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
            <div className="noise shadow-premium relative w-60 -rotate-2 border border-border-subtle bg-surface p-6">
              {/* Wooden pushpin (references/stitch-home-v1/layout/pin3.png) */}
              <div className="absolute -top-8 left-1/2 h-12 w-12 -translate-x-1/2 -rotate-6">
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
            <div className="noise shadow-premium relative w-48 rotate-3 bg-manila p-5">
              {/* Paperclip (references/stitch-home-v1/layout/pin2.png),
                  clipped onto the top edge like a real note. */}
              <div className="absolute -top-6 -right-3 h-14 w-14 rotate-45">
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
            {/* "Current fav song" — now-playing widget image (references/
                stitch-home-v1/layout/"now playing.png") as the base frame,
                the real album art ("transfoorm.jpg") composited into its
                art box, the vinyl record ("record player.png") layered on
                the bottom-right corner, and Miffy on the top-right. The
                vinyl is a plain static image for now — Emily's flagged it
                to be animated spinning later. */}
            <div className="relative mt-8 w-40 -rotate-1">
              <div className="absolute -top-9 -right-8 z-20 h-24 w-24 rotate-12">
                <Image
                  src="/homepage/miffy-headphones.png"
                  alt=""
                  aria-hidden
                  fill
                  sizes="96px"
                  className="object-contain drop-shadow-md"
                />
              </div>

              <div className="shadow-premium-lg relative aspect-[417/641] w-full overflow-hidden bg-white">
                <Image
                  src="/homepage/now-playing-widget.png"
                  alt="A music player widget"
                  fill
                  sizes="160px"
                  className="object-contain"
                />
                {/* Real album art, composited into the widget's art box. */}
                <div className="absolute top-[24%] left-[10%] h-[53%] w-[80%] overflow-hidden">
                  <Image
                    src="/homepage/transform-album-art.jpg"
                    alt="Transform — Daniel Caesar (album art)"
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* data-spin: hook for the future spinning animation. */}
              <div
                data-spin="pending"
                className="absolute -right-8 -bottom-8 z-10 h-20 w-20 rotate-12 drop-shadow-lg"
              >
                <Image
                  src="/homepage/vinyl-record.png"
                  alt="A vinyl record"
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>

              <div className="noise shadow-premium relative z-30 mx-auto mt-3 w-36 rotate-2 bg-manila px-3 py-2 text-center">
                <h3 className="font-caption text-[9px] font-bold tracking-widest uppercase">Current fav song</h3>
                <p className="font-mono mt-1 text-[11px] text-foreground italic">Transform — Daniel Caesar</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="noise shadow-premium relative w-56 rotate-2 border border-border-subtle bg-surface p-6">
              {/* Safety pin (references/stitch-home-v1/layout/pin4.png) */}
              <div className="absolute -top-6 left-6 h-12 w-12 rotate-90">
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
            <div className="shadow-premium-lg relative w-44 rotate-3 bg-white p-2 pb-4">
              <div className="absolute -top-7 left-1/2 h-14 w-14 -translate-x-1/2 -rotate-3">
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
            <div className="shadow-premium-lg relative w-56 -rotate-2 bg-white p-2 pb-3">
              <div className="absolute -top-6 -left-5 h-12 w-12 rotate-[-20deg]">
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
