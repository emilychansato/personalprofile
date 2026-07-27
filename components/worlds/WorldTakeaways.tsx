import type { WorldTakeaways as WorldTakeawaysData } from "@/types";
import { Reveal, StaggerGroup, StaggerItem } from "@/public/animations/Reveal";

export function WorldTakeaways({ takeaways }: { takeaways: WorldTakeawaysData }) {
  // If every point is still a bracketed placeholder, an absent section reads
  // as intentional pacing; three repeated "[ PLACEHOLDER ]" lines read as a
  // template left un-filled. Skip rendering entirely until at least one
  // point is real.
  const realPoints = takeaways.points.filter((point) => !point.trim().startsWith("[ PLACEHOLDER"));
  if (realPoints.length === 0) return null;

  return (
    <section id="takeaways" className="scroll-mt-24 border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">{takeaways.heading}</span>
        </Reveal>

        <StaggerGroup className="mt-8 space-y-4" stagger={0.06}>
          {realPoints.map((point, index) => (
            <StaggerItem key={index}>
              <div className="flex items-baseline gap-3">
                <span aria-hidden className="text-primary">
                  —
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
