import { Reveal } from "@/public/animations/Reveal";
import { cn } from "@/lib/utils";

// First-draft reflective copy, grounded only in confirmed facts (Ancora's
// fast-paced kitchen shifts, Hollyburn's childcare leadership, the karate
// discipline throughline already established elsewhere on the site) —
// written for Emily to edit, revise, or replace with her own specific
// memories, same convention as KarateStory's paragraphs. Not asserted as
// her verbatim voice yet.
const DIRECTIVES = [
  {
    id: "directive-01",
    label: "Directive_01",
    title: "Efficiency isn't optional when the ticket line doesn't stop.",
    body: "An 8-hour kitchen shift doesn't wait for you to catch up. Every plate, every re-stock, every dish had a window to get done in — and the restaurant didn't care whether that was your first shift or your fiftieth. That's a different kind of pressure than a competition mat, but it's still pressure, and it still taught something.",
    rotate: "-rotate-1",
  },
  {
    id: "directive-02",
    label: "Directive_02",
    title: "Being trusted with someone else's kid is a different kind of responsibility.",
    body: "At Hollyburn, the job isn't just keeping kids entertained — it's keeping them safe, and being someone their parents can actually rely on for a few hours. That's not a responsibility you get handed lightly, and it's not one you get to phone in.",
    rotate: "rotate-1",
  },
  {
    id: "directive-03",
    label: "Directive_03",
    title: "Discipline doesn't stay on the mat.",
    body: "Karate taught me how to perform under pressure by myself. Work taught me how to do it on someone else's schedule, in someone else's system, with other people counting on me. Different rooms, same muscle.",
    rotate: "-rotate-2",
  },
];

export function WorkLessons() {
  return (
    <section id="takeaways" className="scroll-mt-24 border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">Section 03.2</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-serif mt-3 text-3xl text-foreground sm:text-4xl">
            Lessons from the <span className="italic text-primary">shifts</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-lg text-foreground-muted">
            A few things that came out of the actual hours worked, not just the resume line.
          </p>
        </Reveal>

        {/* Ref.32 — more scroll-driven reveal beats here specifically: each
            directive's label, title, and body now land as three sequential
            beats rather than one flat card fade, breaking the section's
            pacing up so it reads less like a static résumé block. */}
        <div className="mt-16 space-y-10">
          {DIRECTIVES.map((directive, index) => (
            <Reveal key={directive.id} delay={0.05 + index * 0.1}>
              <div
                className={cn(
                  "relative border border-border-strong bg-background-alt p-8 shadow-premium sm:p-10",
                  directive.rotate
                )}
              >
                <Reveal delay={0.05} y={10}>
                  <span className="font-caption absolute -top-3 left-8 bg-background-alt px-4 py-1 text-[9px] tracking-widest text-primary uppercase">
                    {directive.label}
                  </span>
                </Reveal>
                <Reveal delay={0.15} y={14}>
                  <h3 className="font-serif text-xl text-foreground italic sm:text-2xl">{directive.title}</h3>
                </Reveal>
                <Reveal delay={0.25} y={14}>
                  <p className="mt-4 text-sm leading-relaxed text-foreground-muted sm:text-base">{directive.body}</p>
                </Reveal>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
