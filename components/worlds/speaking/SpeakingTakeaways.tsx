import type { WorldTakeaways as WorldTakeawaysData } from "@/types";
import { Reveal } from "@/public/animations/Reveal";
import { SpeakingCueCards } from "@/components/worlds/speaking/SpeakingCueCards";
import { AwardProgramCard } from "@/components/worlds/speaking/AwardProgramCard";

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

              {/* Was a stacked layout -- the cue-card stack sat big and
                  centered, then the award card floated small in the
                  bottom-right corner, leaving a wide empty gap between them.
                  Swapped which one is the prominent object (the award card
                  is now the larger, centered piece; the cue-card stack is
                  the smaller supporting one) and laid them out side by side
                  so the box's own whitespace reads as intentional margin,
                  not dead space. */}
              <div className="flex flex-col items-center gap-10 sm:flex-row sm:items-center sm:justify-center sm:gap-14">
                <AwardProgramCard />
                <Reveal delay={0.15}>
                  <SpeakingCueCards points={takeaways.points} />
                </Reveal>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
