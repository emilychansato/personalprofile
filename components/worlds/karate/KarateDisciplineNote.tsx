import { ArrowUpRight } from "lucide-react";
import type { World } from "@/types";
import { worlds } from "@/data/worlds";
import { Reveal } from "@/public/animations/Reveal";
import { MagneticLink } from "@/components/ui/MagneticLink";

// Adapted from the closing "Discipline as Design" manila-folder block in
// Emily's Stitch "02 Karate" mockup — a section this world didn't have yet.
// The mockup's own stat bullets (300+ matches, 15,000+ hours, 12 tours)
// aren't in any of her confirmed records, so they stay bracketed placeholders
// here rather than being invented, per her explicit choice.
const DISCIPLINE_STATS = [
  "[ PLACEHOLDER: total competition matches ]",
  "[ PLACEHOLDER: total training hours ]",
  "[ PLACEHOLDER: number of international tours ]",
];

// Same numbered-takeaway pattern as Speaking's Takeaways card -- Karate
// didn't have one yet. Third slot left for her, same bracketed-placeholder
// convention as everywhere else on the site pending real content.
const TAKEAWAYS = [
  "The best friendships don't always share a language.",
  "Individual sports can still be team sports.",
  "[ PLACEHOLDER: third takeaway ]",
];

export function KarateDisciplineNote({ world }: { world: World }) {
  const index = worlds.findIndex((w) => w.slug === world.slug);

  return (
    <section className="mt-24 border-t border-border-subtle py-24 sm:mt-32 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden border border-border-strong bg-background-alt p-8 shadow-premium-lg sm:p-14">
            <div className="relative z-10 flex flex-col gap-14 lg:flex-row">
              <div className="lg:w-1/2">
                <h3 className="font-serif text-3xl text-foreground sm:text-4xl">Discipline as Design</h3>
                <div className="mt-3 h-1 w-20 bg-primary" />

                <div className="mt-8 space-y-5 text-base leading-relaxed text-foreground-muted">
                  <p>
                    Beyond learning how to work hard, karate taught me how to lose. It also taught me the real
                    definition of commitment: twelve years in, over two-thirds of my life, and hundreds of hours
                    in exchange for thousands of memories.
                  </p>
                  <ul className="font-caption space-y-2 pt-2 text-[10px] tracking-widest uppercase">
                    {DISCIPLINE_STATS.map((stat) => (
                      <li key={stat} className="flex items-start gap-3 text-foreground-subtle">
                        <span aria-hidden className="mt-1 text-primary">
                          ·
                        </span>
                        {stat}
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-3 pt-2">
                    {TAKEAWAYS.map((point, i) => (
                      <div
                        key={point}
                        className="flex items-start gap-4 border-l-4 bg-white/40 p-4 text-sm normal-case dark:bg-white/5"
                        style={{ borderColor: `color-mix(in srgb, var(--primary) ${100 - i * 25}%, transparent)` }}
                      >
                        <span className="font-caption mt-0.5 text-primary">{String(i + 1).padStart(2, "0")}</span>
                        <p>{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-end lg:w-1/2">
                <div className="space-y-4 border-t border-b border-border-subtle py-8">
                  <div className="font-caption flex justify-between text-[10px] tracking-widest uppercase">
                    <span className="text-foreground-subtle">Tags</span>
                    <span className="font-bold text-primary">#DISCIPLINE #FOCUS #CONSISTENCY</span>
                  </div>
                  <div className="font-caption flex justify-between text-[10px] tracking-widest uppercase">
                    <span className="text-foreground-subtle">Location</span>
                    <span className="text-foreground">Global circuit</span>
                  </div>
                  <div className="font-caption flex justify-between text-[10px] tracking-widest uppercase">
                    <span className="text-foreground-subtle">Index</span>
                    <span className="text-foreground">
                      {world.number} / {String(worlds.length).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {index !== -1 && (
                  <MagneticLink
                    href={`/worlds/${worlds[(index + 1) % worlds.length].slug}`}
                    pull={0.15}
                    className="font-caption group mt-8 flex items-center justify-between bg-foreground px-8 py-4 text-[11px] tracking-widest text-background uppercase transition-[letter-spacing] duration-300 hover:tracking-[0.2em]"
                  >
                    Explore next world
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </MagneticLink>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
