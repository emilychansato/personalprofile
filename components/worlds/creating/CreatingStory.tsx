"use client";

import { useRef } from "react";
import { Reveal } from "@/public/animations/Reveal";
import VariableProximity from "@/components/ui/VariableProximity";
import { ScrollStack, ScrollStackItem } from "@/components/ui/ScrollStack";
import { cn } from "@/lib/utils";

// A labeled empty frame for assets that don't exist yet — the real 3D card
// deck model and product photos need to be dropped in later (public/worlds/
// creating/), not fabricated here.
function PlaceholderFrame({ label, className, aspect = "aspect-[4/3]" }: { label: string; className?: string; aspect?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center border border-dashed border-border-strong bg-background-alt p-6 text-center",
        aspect,
        className
      )}
    >
      <span className="font-caption text-[10px] text-foreground-subtle">{label}</span>
    </div>
  );
}

const SAMPLE_QUESTIONS = [
  "Would people still act morally if no one was watching?",
  "Are we born with a purpose, or is it up to ourselves to find it?",
  "Does social media connect or isolate us, or both?",
  "Is cereal soup?",
  "Do expectations motivate us, or do they limit our happiness?",
];

const COMPARISON_ROWS: { feature: string; mindOverMedia: boolean; cah: boolean; dailyQuestion: boolean }[] = [
  { feature: "Promotes critical thinking", mindOverMedia: true, cah: false, dailyQuestion: false },
  { feature: "Individual use", mindOverMedia: true, cah: false, dailyQuestion: true },
  { feature: "Open-ended questions", mindOverMedia: true, cah: false, dailyQuestion: true },
  { feature: "Classroom appropriate", mindOverMedia: true, cah: false, dailyQuestion: true },
];

function Check({ value }: { value: boolean }) {
  return <span className={value ? "text-primary" : "text-foreground-subtle"}>{value ? "✓" : "–"}</span>;
}

export function CreatingStory() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  return (
    <div className="overflow-x-hidden">
      {/* Beat 1 — the world this lives in, plain intro */}
      <section className="mx-auto max-w-3xl px-6 pt-4 pb-20 sm:px-8 sm:pb-28">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">The world I built this in</span>
        </Reveal>
        <Reveal delay={0.1} y={16}>
          <p className="mt-6 text-lg leading-relaxed text-foreground-muted">
            Somewhere between school and karate, I started saying yes to things that had nothing to do with either.
            This is where I learned that an idea is easy — a business is not. It&apos;s the world where I&apos;ve
            been VP of Finance, pitch-deck builder, spreadsheet-wrangler, and occasional late-night email-writer to
            printing companies.
          </p>
        </Reveal>
      </section>

      {/* Beat 2 — Mind Over Media intro */}
      <section className="bg-primary py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center sm:px-8">
          <Reveal>
            <h2 ref={headlineRef} className="font-serif text-5xl italic text-primary-foreground sm:text-7xl">
              <VariableProximity
                label="Mind Over Media"
                containerRef={headlineRef}
                fromFontVariationSettings="'wght' 500"
                toFontVariationSettings="'wght' 900"
              />
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-caption mt-4 text-xs tracking-widest text-primary-foreground/70">
              Think. Reflect. Wonder.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Beat 3 — problem / solution */}
      <section className="mx-auto mt-24 grid max-w-5xl grid-cols-1 gap-16 px-6 sm:mt-32 sm:px-8 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="font-caption text-[11px] text-primary">The problem</span>
          </Reveal>
          <Reveal delay={0.08} y={16}>
            <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
              Everyone&apos;s on their phone, and nobody&apos;s actually thinking. We scroll past a hundred opinions
              before lunch and rarely sit with one long enough to form our own.
            </p>
          </Reveal>
        </div>
        <div>
          <Reveal delay={0.05}>
            <span className="font-caption text-[11px] text-primary">Our solution</span>
          </Reveal>
          <Reveal delay={0.13} y={16}>
            <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
              A deck of 50 open-ended philosophy questions. No right answers, no screens, no app deciding what you
              think about next — just a card, a question, and whoever&apos;s sitting across from you. Built for
              classrooms, family dinners, team icebreakers, or five minutes alone with your own thoughts.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Beat 4 — SDG note */}
      <section className="mx-auto mt-20 max-w-3xl px-6 sm:mt-24 sm:px-8">
        <Reveal>
          <p className="text-base leading-relaxed text-foreground-muted">
            We built it around two UN Sustainable Development Goals — Good Health &amp; Well-Being, and Quality
            Education — because a deck of cards can&apos;t fix the world, but it can start a better conversation.
          </p>
        </Reveal>
      </section>

      {/* Beat 5 — target market stats */}
      <section className="mx-auto mt-20 max-w-4xl px-6 sm:mt-28 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">Who it&apos;s for</span>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-8 border-y border-border-subtle py-10 sm:grid-cols-3">
          {[
            { value: "440,000+", label: "Teachers across Canada" },
            { value: "~3.94M", label: "Households with kids under 18" },
            { value: "~5.5M", label: "K–12 students" },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <p className="font-serif text-4xl italic text-primary sm:text-5xl">{stat.value}</p>
              <p className="mt-2 text-sm text-foreground-muted">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Beat 6 — sample questions, physically stacked on scroll */}
      <section className="mx-auto mt-24 max-w-2xl px-6 sm:mt-32 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">A few cards from the deck</span>
        </Reveal>
        <div className="mt-8">
          <ScrollStack itemGap={260}>
            {SAMPLE_QUESTIONS.map(question => (
              <ScrollStackItem key={question}>
                <p className="font-serif text-2xl leading-snug text-foreground italic sm:text-3xl">{question}</p>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      </section>

      {/* Beat 7 — competitor comparison */}
      <section className="mx-auto mt-24 max-w-3xl px-6 sm:mt-32 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">How it stacks up</span>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-6 overflow-x-auto border border-border-subtle">
            <table className="w-full min-w-[480px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border-subtle text-left">
                  <th className="p-4 font-normal text-foreground-subtle"></th>
                  <th className="p-4 font-semibold text-primary">Mind Over Media</th>
                  <th className="p-4 font-normal text-foreground-muted">Cards Against Humanity</th>
                  <th className="p-4 font-normal text-foreground-muted">The Daily Question</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border-subtle">
                  <td className="p-4 text-foreground-muted">Price</td>
                  <td className="p-4 font-semibold text-primary">$15</td>
                  <td className="p-4 text-foreground-muted">$15</td>
                  <td className="p-4 text-foreground-muted">$40</td>
                </tr>
                {COMPARISON_ROWS.map(row => (
                  <tr key={row.feature} className="border-b border-border-subtle last:border-0">
                    <td className="p-4 text-foreground-muted">{row.feature}</td>
                    <td className="p-4">
                      <Check value={row.mindOverMedia} />
                    </td>
                    <td className="p-4">
                      <Check value={row.cah} />
                    </td>
                    <td className="p-4">
                      <Check value={row.dailyQuestion} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* Beat 8 — the business side + placeholders */}
      <section className="mx-auto mt-24 max-w-5xl px-6 sm:mt-32 sm:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <Reveal>
              <span className="font-caption text-[11px] text-primary">What I actually did</span>
            </Reveal>
            <Reveal delay={0.08} y={16}>
              <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
                As VP of Finance, I priced the deck at $15 — against competitors sitting at $27 and $40 — and built
                out the cost structure: $8.40 all-in per unit at 100 units, margin climbing from roughly 44% to 68%
                as volume scales. We committed 10% of every sale to Foundry BC, a nonprofit providing free mental
                health support to youth across the province.
              </p>
            </Reveal>
            <Reveal delay={0.16} y={16}>
              <p className="mt-4 text-base leading-relaxed text-foreground-muted">
                I built the financial plan and break-even analysis, priced the product against competitors,
                negotiated with suppliers, and helped a small team of other high schoolers turn a Google Doc full of
                half-finished philosophical questions into a physical product that&apos;s now in production.
              </p>
            </Reveal>
          </div>

          <div className="flex flex-col gap-6">
            <PlaceholderFrame label="3D card deck model — pending" aspect="aspect-square" />
            <div className="grid grid-cols-2 gap-6">
              <PlaceholderFrame label="Product photo" />
              <PlaceholderFrame label="Production photo" />
            </div>
          </div>
        </div>
      </section>

      {/* Beat 9 — closing */}
      <div className="mx-auto mt-24 max-w-3xl px-6 pb-8 sm:mt-32 sm:px-8">
        <Reveal>
          <div className="h-px w-16 bg-border-strong" />
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-8 text-base leading-relaxed text-foreground-muted">
            More from this world — presentations, side projects, and whatever&apos;s next — coming soon.
          </p>
        </Reveal>
      </div>
    </div>
  );
}

export default CreatingStory;
