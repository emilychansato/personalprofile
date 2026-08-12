import { PlaceholderFrame } from "@/components/worlds/creating/CreatingArchive";
import { CaseShell } from "@/components/worlds/creating/cases/CaseShell";
import { StatRow, PullQuote } from "@/components/worlds/creating/cases/CaseBits";

const SAMPLE_QUESTIONS = [
  "Would people still act morally if no one was watching?",
  "Are we born with a purpose, or is it up to ourselves to find it?",
  "Is it worse to do harm or to allow harm?",
  "If aliens visited Earth, what would they think is the strangest human behavior?",
  "To what extent does admiring or idolizing someone become harmful to ourselves?",
];

export function MindOverMediaCase() {
  return (
    <CaseShell
      fileId="P-02"
      title="Mind Over Media"
      subtitle="Junior Achievement Company Program, VP of Finance"
      status="In production"
    >
      <PlaceholderFrame label="Photo pending" aspect="aspect-[4/3]" />

      <p className="text-base leading-relaxed text-foreground-muted">
        In January 2026, I joined Junior Achievement&rsquo;s Company Program, a 16-week program where a small
        team of high school students starts a real company from scratch: electing officers, raising money from
        shareholders, building a product, and running the business through to a final sale before winding it
        down at the end of the season. My team&rsquo;s starting point was a problem we all recognized: social
        media, the internet, and other outside influences were leaving younger people, especially elementary
        and high school students, with less room to build their own independent, critical thinking skills.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        So we built Mind Over Media, a deck of 50 open-ended philosophy prompts with no right answers and no
        outside influence steering the conversation. I served as Vice President of Finance, building the
        budget and cost structure, including margins that scaled from roughly 44% to 68% with volume. We priced
        the deck at $15 against competitors charging $27 and $40, and set aside 10% of every sale for Foundry
        BC, a nonprofit providing free youth mental health support. The whole project was built around two UN
        Sustainable Development Goals: Good Health &amp; Well-Being, and Quality Education.
      </p>

      <StatRow
        stats={[
          { value: "$15", label: "vs. $27-$40" },
          { value: "44→68%", label: "margin at scale" },
          { value: "10%", label: "to Foundry BC" },
        ]}
      />

      <p className="text-base leading-relaxed text-foreground-muted">
        Within the first week of finishing production, we&rsquo;d sold over half our stock and brought in more
        than $700 in revenue. We did turn a profit, but the bigger lesson was learning to collaborate with a
        large team to bring a real, visible product into the world, and learning what it means to take risks
        and work hard for it: we each put in over $100 of our own money just to get the product made.
      </p>

      <PullQuote>&ldquo;We each put in over $100 of our own money just to get the product made.&rdquo;</PullQuote>

      <p className="text-base leading-relaxed text-foreground-muted">
        The project later let me apply for Junior Achievement&rsquo;s Auditory and Presentation Skills Award,
        where I won a $2,500 scholarship award for sharing my experience in the Company Program. (More of that
        side of things lives in the Speaking &amp; Leadership world.)
      </p>

      <StatRow
        stats={[
          { value: "50%+", label: "stock sold in week 1" },
          { value: "$700+", label: "in revenue" },
          { value: "$2,500", label: "Presentation Skills Award" },
        ]}
      />

      <div className="space-y-2 border-t border-border-subtle pt-6">
        <span className="font-caption text-[9px] text-foreground-subtle">A few cards from the deck</span>
        {SAMPLE_QUESTIONS.map((question) => (
          <p key={question} className="font-signature text-lg text-foreground sm:text-xl">
            &ldquo;{question}&rdquo;
          </p>
        ))}
      </div>
    </CaseShell>
  );
}
