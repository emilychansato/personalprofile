import type { WorldTakeaways as WorldTakeawaysData } from "@/types";
import { Reveal } from "@/public/animations/Reveal";
import { SpeakingCueCards } from "@/components/worlds/speaking/SpeakingCueCards";

// Adapted from Emily's Stitch mockup's "Lessons from the podium" section —
// manila-folder card, renamed to "Takeaways" per her request since the hero
// already has a "skip to takeaways" link pointing at this exact id/heading.
//
// The takeaways themselves are now a real physical object -- a stack of
// cue cards (SpeakingCueCards) you can tap or drag, the actual note cards
// a speaker holds mid-speech, rather than a plain pull-quote list. Chosen
// from a side-by-side comparison of object concepts for this page.
export function SpeakingTakeaways({ takeaways }: { takeaways: WorldTakeawaysData }) {
  return (
    <section id="takeaways" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <div className="relative">
            <div aria-hidden className="absolute inset-0 -rotate-1 translate-y-3 bg-[#e8dcc8]" />

            <div className="relative border-t-8 border-primary bg-[#f2e8da] p-8 shadow-premium-lg sm:p-14">
              <div className="font-caption absolute -top-8 right-8 border-t border-x border-border-strong/40 bg-[#f2e8da] px-6 py-2.5 text-[10px] tracking-widest text-primary uppercase">
                Takeaways
              </div>

              <SpeakingCueCards points={takeaways.points} />

              <Reveal delay={0.2} className="mt-12 flex items-end justify-end">
                <div className="w-40 -rotate-3 bg-background-alt p-3 shadow-premium-lg sm:w-48">
                  {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
                  <img
                    src="/worlds/speaking/award-program-listing.jpg"
                    alt="The printed BLBC Hall of Fame program, listing this year's JABC Oratory Award recipients"
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full object-cover object-top"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
