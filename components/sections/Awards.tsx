"use client";

import { awards } from "@/data/awards";
import type { AwardEntry } from "@/types";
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
  bronze: "text-orange-600 dark:text-orange-400",
  honor: "text-primary",
};

export function Awards() {
  return (
    <section id="awards" className="bg-background-alt py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground-subtle">Awards</span>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-3 max-w-md text-lg text-foreground sm:text-xl">
            Titles and honors from the last several years.
          </p>
        </Reveal>

        <div className="mt-12 hidden grid-cols-[1fr_10rem_5rem] gap-4 border-b border-border-strong pb-3 text-xs font-semibold uppercase tracking-[0.1em] text-foreground-subtle sm:grid">
          <span>Title</span>
          <span>Event</span>
          <span className="text-right">Tier</span>
        </div>

        <StaggerGroup className="divide-y divide-border-subtle sm:mt-0" stagger={0.04}>
          {awards.map((award) => (
            <StaggerItem key={award.id}>
              <div className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-[1fr_10rem_5rem] sm:items-baseline sm:gap-4">
                <div>
                  <span className="font-medium text-foreground">{award.title}</span>
                  <span className="ml-2 text-xs text-foreground-subtle">{award.year}</span>
                  <p className="mt-1 text-sm text-foreground-muted sm:hidden">{award.description}</p>
                </div>
                <span className="hidden text-sm text-foreground-muted sm:block">{award.event}</span>
                <span
                  className={cn(
                    "text-xs font-semibold uppercase tracking-[0.08em] sm:text-right",
                    tierColor[award.tier]
                  )}
                >
                  {tierLabel[award.tier]}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
