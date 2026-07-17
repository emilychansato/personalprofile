"use client";

import { GraduationCap, Heart, Languages, MapPin, Target } from "lucide-react";
import { infoCards, journey, profile, stats } from "@/data/profile";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { useCountUp } from "@/hooks/useCountUp";

const iconMap: Record<string, React.ElementType> = {
  MapPin,
  GraduationCap,
  Languages,
  Heart,
  Target,
};

function StatCard({ label, value, suffix }: { label: string; value: number; suffix?: string }) {
  const { ref, value: animated } = useCountUp(value);
  return (
    <div ref={ref} className="shadow-premium rounded-2xl border border-border-subtle bg-surface p-5 text-center">
      <p className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
        {animated}
        {suffix}
      </p>
      <p className="mt-1.5 text-xs font-medium text-foreground-muted">{label}</p>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <AnimatedBackground className="opacity-60" />
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading eyebrow="About" title="A bit about Emily" />

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <div className="relative mx-auto max-w-xs lg:mx-0">
                <div className="animate-float-slow absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/30 to-accent/30 blur-xl" />
                <div className="glass noise shadow-premium-lg relative flex aspect-[4/5] items-center justify-center rounded-[1.75rem] border border-border-subtle">
                  <span className="font-display bg-gradient-to-br from-primary to-accent bg-clip-text text-6xl font-semibold text-transparent">
                    {profile.avatarInitials}
                  </span>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {stats.map((stat) => (
                  <StatCard key={stat.label} {...stat} />
                ))}
              </div>
            </div>
          </Reveal>

          <div>
            <StaggerGroup className="space-y-5">
              {profile.longBio.map((paragraph, index) => (
                <StaggerItem key={index}>
                  <p className="text-base leading-relaxed text-foreground-muted sm:text-lg">{paragraph}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {infoCards.map((card) => {
                const Icon = iconMap[card.icon] ?? MapPin;
                return (
                  <StaggerItem key={card.label}>
                    <div className="group flex items-start gap-3 rounded-2xl border border-border-subtle bg-surface p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-premium">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-foreground-subtle">{card.label}</p>
                        <p className="mt-0.5 text-sm font-medium text-foreground">{card.value}</p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>

            <div className="mt-14">
              <Reveal>
                <h3 className="font-display text-xl font-semibold text-foreground">Her journey so far</h3>
              </Reveal>
              <div className="relative mt-8 space-y-8 border-l border-border-subtle pl-8">
                {journey.map((point, index) => (
                  <Reveal key={point.year} delay={index * 0.04} y={16}>
                    <div className="relative">
                      <span className="absolute -left-[2.35rem] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-background bg-primary shadow-[0_0_0_3px_color-mix(in_srgb,var(--primary)_20%,transparent)]" />
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">{point.year}</p>
                      <p className="mt-1 text-sm font-semibold text-foreground sm:text-base">{point.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-foreground-muted">{point.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
