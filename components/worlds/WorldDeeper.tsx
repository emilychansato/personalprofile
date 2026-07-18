import type { WorldDeeper as WorldDeeperData } from "@/types";
import { Reveal } from "@/components/animations/Reveal";

export function WorldDeeper({ deeper }: { deeper: WorldDeeperData }) {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">{deeper.heading}</span>
        </Reveal>
        {deeper.intro && (
          <Reveal delay={0.05}>
            <p className="mt-3 max-w-md text-lg text-foreground sm:text-xl">{deeper.intro}</p>
          </Reveal>
        )}

        <div className="mt-16 space-y-20 sm:space-y-28">
          {deeper.timeline.map((entry, index) => {
            const reversed = index % 2 === 1;
            return (
              <Reveal key={entry.id} delay={0.04}>
                <div
                  className={`flex flex-col items-center gap-8 sm:gap-12 ${
                    reversed ? "sm:flex-row-reverse" : "sm:flex-row"
                  }`}
                >
                  <div className="w-full sm:w-5/12 sm:shrink-0">
                    <div className="noise aspect-[4/5] w-full border border-border-strong bg-surface" />
                  </div>
                  <div className="w-full sm:w-7/12">
                    <span className="font-caption text-[11px] text-foreground-subtle">{entry.year}</span>
                    <h3 className="font-serif mt-2 text-2xl text-foreground italic sm:text-3xl">{entry.title}</h3>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground-muted sm:text-base">
                      {entry.description}
                    </p>
                    {entry.details.length > 0 && (
                      <ul className="mt-4 space-y-1.5">
                        {entry.details.map((detail) => (
                          <li key={detail} className="flex gap-2.5 text-sm text-foreground-muted">
                            <span className="mt-2 h-1 w-1 shrink-0 bg-primary" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
