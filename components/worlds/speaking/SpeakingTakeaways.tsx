import type { WorldTakeaways as WorldTakeawaysData } from "@/types";
import { Reveal, StaggerGroup, StaggerItem } from "@/public/animations/Reveal";

// Adapted from Emily's Stitch mockup's "Lessons from the podium" section —
// manila-folder card, renamed to "Takeaways" per her request since the hero
// already has a "skip to takeaways" link pointing at this exact id/heading.
//
// Was a two-column layout (list left, a photo floating alone in a
// ~22rem-tall second column on the right) built assuming a longer list.
// With only two takeaways on file, vogue-critic flagged that second column
// as reading like a vacancy rather than a deliberate use of whitespace --
// mostly empty except for one small polaroid with nothing anchoring it.
// Single wide column now: each takeaway set at real pull-quote scale (so
// two entries still carry the section rather than feeling sparse), and the
// program photo sits inline as a small aside after the list instead of
// floating in its own oversized empty half.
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

              <StaggerGroup className="space-y-8" stagger={0.08}>
                {takeaways.points.map((point, index) => (
                  <StaggerItem key={index}>
                    <div
                      className="border-l-4 pl-6"
                      style={{ borderColor: `color-mix(in srgb, var(--primary) ${100 - index * 25}%, transparent)` }}
                    >
                      <span className="font-caption block text-primary">{String(index + 1).padStart(2, "0")}</span>
                      <p className="font-serif mt-2 text-2xl leading-snug text-foreground italic sm:text-3xl">
                        {point}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>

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
