import type { AwardEntry, WorldRecord as WorldRecordData } from "@/types";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

const tierLabel: Record<AwardEntry["tier"], string> = {
  gold: "Gold",
  silver: "Silver",
  bronze: "Bronze",
  honor: "Honor",
};

const tierColor: Record<AwardEntry["tier"], string> = {
  gold: "text-amber-600 dark:text-amber-400",
  silver: "text-slate-500 dark:text-slate-400",
  bronze: "text-orange-700 dark:text-orange-400",
  honor: "text-primary",
};

export function WorldRecord({ record }: { record: WorldRecordData }) {
  return (
    <section className="border-y border-border-subtle bg-background-alt py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">{record.heading}</span>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-3 max-w-md text-lg text-foreground sm:text-xl">{record.intro}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-y border-border-strong py-10 sm:grid-cols-3 lg:grid-cols-5">
            {record.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-serif text-4xl text-primary italic sm:text-5xl">{stat.value}</span>
                <span className="font-caption mt-2 text-[10px] text-foreground-subtle">{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 hidden grid-cols-[1fr_10rem_5rem] gap-4 border-b border-border-strong pb-3 sm:grid">
          <span className="font-caption text-[10px] text-foreground-subtle">Title</span>
          <span className="font-caption text-[10px] text-foreground-subtle">Event</span>
          <span className="font-caption text-right text-[10px] text-foreground-subtle">Tier</span>
        </div>

        <StaggerGroup className="divide-y divide-border-subtle" stagger={0.04}>
          {record.rows.map((row) => (
            <StaggerItem key={row.id}>
              <div className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-[1fr_10rem_5rem] sm:items-baseline sm:gap-4">
                <div>
                  <span className="font-medium text-foreground">{row.title}</span>
                  <span className="ml-2 text-xs text-foreground-subtle">{row.year}</span>
                  <p className="mt-1 text-sm text-foreground-muted sm:hidden">{row.description}</p>
                </div>
                <span className="hidden text-sm text-foreground-muted sm:block">{row.event}</span>
                <span
                  className={cn(
                    "font-caption text-[10px] sm:text-right",
                    tierColor[row.tier]
                  )}
                >
                  {tierLabel[row.tier]}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
