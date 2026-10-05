import { Reveal } from "@/public/animations/Reveal";
import { PaintText } from "@/components/ui/PaintText";
import { cn } from "@/lib/utils";

// First-draft reflective copy, grounded only in confirmed facts (Ancora's
// fast-paced kitchen shifts, Hollyburn's childcare leadership, the karate
// discipline throughline already established elsewhere on the site) —
// written for Emily to edit, revise, or replace with her own specific
// memories, same convention as KarateStory's paragraphs. Not asserted as
// her verbatim voice yet.
// The old "gaslighting yourself through a shift" directive moved out of
// this serious-takeaways list entirely -- it reads as a much lighter,
// jokier lesson than the other two, so it's now a small fun sticky note
// in WorkHero instead (see WorkFunNote.tsx), higher up the page.
const DIRECTIVES = [
  {
    id: "directive-01",
    label: "Directive_01",
    // First-pass draft, grounded in the real detail already told in
    // WorkStory.tsx (Ancora's staff leaving in Aug 2023, and quitting soon
    // after since the people were what she valued most about being
    // there) -- written for Emily to edit or replace, not final copy.
    title: "The people you work with matter the most.",
    body: "Having worked in three separate work environments, I learned it really is the people you work with that make the biggest difference. A great work environment and team changes what is supposed to be work into fun. When many great coworkers at Ancora started leaving for other jobs, I didn't stick around much longer either, as the reason I loved the job was never really the job itself.",
    rotate: "rotate-1",
  },
  {
    id: "directive-02",
    label: "Directive_02",
    title: "The best way to learn is to start before you're ready.",
    body: "Whether it was drowning in over 200 plates and bowls at Joey's Shipyards while three different waitresses asked me where the cutlery was, or trying to manage a rush of more than 50 kids on my first day as a youth leader at Hollyburn, I've learned that you rarely feel ready when you actually have to figure things out. Sometimes the best way to learn, improve, and grow is to just get thrown into it. I'd rather be scrambling to figure things out than sitting at home waiting until I feel ready enough to start.",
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
          {/* Single-color paint-trace reveal instead of the two-tone
              plain/italic-primary split -- PaintText's per-character model
              doesn't support mixed inline styling, so the "shifts"
              highlight is traded for the hover-trace interaction instead. */}
          <h2 className="font-serif mt-3 text-3xl text-foreground italic sm:text-4xl">
            <PaintText text="Lessons from the shifts." autoSweep autoSweepIntervalMs={4000} />
          </h2>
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
