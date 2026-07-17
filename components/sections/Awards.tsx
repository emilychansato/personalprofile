"use client";

import { motion } from "framer-motion";
import { Medal, Star, Trophy } from "lucide-react";
import { awards } from "@/data/awards";
import type { AwardEntry } from "@/types";
import { StaggerGroup, StaggerItem } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const tierStyles: Record<AwardEntry["tier"], { icon: React.ElementType; classes: string }> = {
  gold: { icon: Trophy, classes: "bg-amber-500/12 text-amber-500" },
  silver: { icon: Medal, classes: "bg-slate-400/15 text-slate-400" },
  bronze: { icon: Medal, classes: "bg-orange-500/12 text-orange-500" },
  honor: { icon: Star, classes: "bg-primary/10 text-primary" },
};

export function Awards() {
  return (
    <section id="awards" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Awards"
          title="Awards"
          description="Titles and honors from the last several years."
          align="center"
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2" stagger={0.06}>
          {awards.map((award) => {
            const { icon: Icon, classes } = tierStyles[award.tier];
            return (
              <StaggerItem key={award.id}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="flex items-start gap-4 rounded-2xl border border-border-subtle bg-surface p-5 shadow-sm transition-colors hover:border-primary/30 hover:shadow-premium sm:p-6"
                >
                  <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl", classes)}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="font-display text-base font-semibold text-foreground">{award.title}</h3>
                      <span className="text-xs font-medium text-foreground-subtle">{award.year}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-primary">{award.event}</p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{award.description}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
