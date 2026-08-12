import type { WorldTakeaways as WorldTakeawaysData } from "@/types";
import { Reveal, StaggerGroup, StaggerItem } from "@/public/animations/Reveal";

export function WorldTakeaways({ takeaways }: { takeaways: WorldTakeawaysData }) {
  return (
    <section id="takeaways" className="scroll-mt-24 border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">{takeaways.heading}</span>
        </Reveal>

        <StaggerGroup className="mt-8 space-y-4" stagger={0.06}>
          {takeaways.points.map((point, index) => (
            <StaggerItem key={index}>
              <div className="flex items-baseline gap-3">
                <span aria-hidden className="text-primary">
                  ·
                </span>
                <p className="text-lg leading-relaxed text-foreground sm:text-xl">{point}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
