"use client";

import Image from "next/image";
import { Reveal } from "@/public/animations/Reveal";

// Corkboard of small personal notes, adapted from the Stitch homepage
// mockup's "Archival Fragments" section (references/stitch-home-v1).
// Per Emily: use the mockup's placeholder text for now (Little Joys, Quick
// Intel, Future Wishes) — she'll swap in her own real answers later — with
// one real substitution already in: the "Now Playing" song. The mockup's
// two purely-photographic cards (an analog camera polaroid, a vinyl/photo
// backdrop behind the rotation note) are dropped rather than faked, since
// there's no real photo for either yet.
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

        <div className="mt-16 flex flex-wrap items-start justify-center gap-10 sm:gap-14">
          <Reveal delay={0.05}>
            <div className="noise shadow-premium w-60 -rotate-2 border border-border-subtle bg-surface p-6">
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
            <div className="noise shadow-premium w-48 rotate-3 bg-manila p-5">
              <h3 className="font-caption text-[10px] font-bold uppercase">Quick intel</h3>
              <div className="font-mono mt-3 space-y-2 text-xs text-foreground italic">
                {QUICK_INTEL.map((fact) => (
                  <p key={fact}>— {fact}</p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="noise shadow-premium relative w-52 -rotate-1 bg-manila p-5">
              {/* Miffy-with-headphones sticker (references/stitch-home-v1/
                  layout/miffy musicc.png) — tucked onto the corner like a
                  real sticker, since this card is literally about music. */}
              <div className="absolute -top-12 -right-10 h-28 w-28 rotate-12">
                <Image
                  src="/homepage/miffy-headphones.png"
                  alt=""
                  aria-hidden
                  fill
                  sizes="112px"
                  className="object-contain drop-shadow-md"
                />
              </div>
              <h3 className="font-caption text-[10px] font-bold tracking-widest uppercase">Now playing // rotation</h3>
              <p className="font-mono mt-3 text-sm text-foreground italic">Transform — Daniel Caesar</p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="noise shadow-premium w-56 rotate-2 border border-border-subtle bg-surface p-6">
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
        </div>
      </div>
    </section>
  );
}
