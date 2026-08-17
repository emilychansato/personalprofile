import type { WorldTakeaways as WorldTakeawaysData } from "@/types";
import { Reveal, StaggerGroup, StaggerItem } from "@/public/animations/Reveal";

// Adapted from Emily's Stitch mockup's "Lessons from the podium" section —
// same manila-folder two-column layout (numbered takeaways + a floating
// mantra note + a small corner photo), renamed to "Takeaways" per her
// request since the hero already has a "skip to takeaways" link pointing
// at this exact id/heading.
export function SpeakingTakeaways({ takeaways }: { takeaways: WorldTakeawaysData }) {
  return (
    <section id="takeaways" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="relative">
            <div aria-hidden className="absolute inset-0 -rotate-1 translate-y-3 bg-[#e8dcc8]" />

            <div className="relative border-t-8 border-primary bg-[#f2e8da] p-8 shadow-premium-lg sm:p-14">
              <div className="font-caption absolute -top-8 right-8 border-t border-x border-border-strong/40 bg-[#f2e8da] px-6 py-2.5 text-[10px] tracking-widest text-primary uppercase">
                Takeaways
              </div>

              <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
                <div>
                  {/* Dropped the "Lessons from the podium" heading (the
                      folder tab above already says "Takeaways") and the
                      "A few things I keep coming back to..." lead-in --
                      neither added anything the numbered list below doesn't
                      already say on its own. */}
                  <StaggerGroup className="space-y-4" stagger={0.06}>
                    {takeaways.points.map((point, index) => (
                      <StaggerItem key={index}>
                        <div
                          className="flex items-start gap-4 border-l-4 bg-white/40 p-4"
                          style={{ borderColor: `color-mix(in srgb, var(--primary) ${100 - index * 25}%, transparent)` }}
                        >
                          <span className="font-caption mt-0.5 text-primary">{String(index + 1).padStart(2, "0")}</span>
                          <p className="text-foreground-muted">{point}</p>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                </div>

                <div className="relative lg:min-h-[22rem]">
                  {/* Mantra note dropped -- placeholder content, never
                      filled in, and not needed.
                      This column used to need a tall min-height so the
                      absolutely-positioned photo had room to float near its
                      bottom -- fine at lg+ where it sits beside the
                      takeaways list, but on mobile (columns stacked) that
                      same absolute-bottom positioning left a ~22rem empty
                      gap between takeaway 3 and the photo. Mobile now flows
                      the photo in normally, right after the list; lg+
                      keeps the original floating placement. */}
                  <Reveal delay={0.18} className="mx-auto w-56 -rotate-6 sm:w-64 lg:absolute lg:right-0 lg:bottom-4 lg:mx-0">
                    <div className="bg-background-alt p-4 shadow-premium-lg">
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
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
