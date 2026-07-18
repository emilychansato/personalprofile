"use client";

import { infoCards, journey, stats } from "@/data/profile";
import { Reveal } from "@/components/animations/Reveal";
import { useCountUp } from "@/hooks/useCountUp";

function StatPull({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const { ref, value: animated } = useCountUp(value);
  return (
    <div ref={ref} className="flex flex-col">
      <span className="font-serif text-4xl italic text-primary sm:text-5xl">
        {animated}
        {suffix}
      </span>
      <span className="mt-1 text-xs font-medium text-foreground-subtle">{label}</span>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground-subtle">About</span>
        </Reveal>

        <div className="mt-8 space-y-6">
          <Reveal delay={0.05}>
            <p className="text-lg leading-relaxed text-foreground sm:text-xl">
              Emily is an incoming Grade 12 student at Sentinel Secondary School in West Vancouver. She&apos;s been on the
              Canadian National Karate Team since 2022 and became a three-time national champion in 2026. Alongside
              that, she&apos;s put in over 1,300 hours of paid work — currently as a Youth Leader at Hollyburn
              Country Club, and before that in a restaurant kitchen at Ancora Ambleside.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-foreground-muted sm:text-xl">
              She&apos;s fluent in Japanese, types 80+ words per minute, and is learning Mandarin in her spare time.
              In 2026 she was a finalist at Prosper Vancouver and won the $2,500 JABC Oratory and Presentation
              Skills Award for public speaking.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-14 grid grid-cols-3 gap-x-6 gap-y-10 border-y border-border-subtle py-10">
            {stats.map((stat) => (
              <StatPull key={stat.label} {...stat} />
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <dl className="mt-10 divide-y divide-border-subtle">
            {infoCards.map((card) => (
              <div key={card.label} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:gap-8">
                <dt className="w-40 shrink-0 text-xs font-semibold uppercase tracking-[0.1em] text-foreground-subtle">
                  {card.label}
                </dt>
                <dd className="text-sm text-foreground">{card.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-24">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground-subtle">
              The record
            </span>
          </Reveal>
          <div className="mt-8 divide-y divide-border-subtle">
            {journey.map((point, index) => (
              <Reveal key={point.year} delay={index * 0.03} y={16}>
                <div className="grid grid-cols-[4.5rem_1fr] gap-6 py-6 sm:grid-cols-[6rem_1fr] sm:gap-10 sm:py-8">
                  <span className="font-serif text-3xl italic text-foreground-subtle sm:text-4xl">
                    {point.year}
                  </span>
                  <div>
                    <p className="font-medium text-foreground sm:text-lg">{point.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted sm:text-base">
                      {point.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
