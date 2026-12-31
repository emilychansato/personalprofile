import Link from "next/link";
import { CaseShell } from "@/components/worlds/creating/cases/CaseShell";
import { PullQuote } from "@/components/worlds/creating/cases/CaseBits";
import { PhotoGallery } from "@/components/worlds/creating/cases/PhotoGallery";
import { MindOverMediaReceipt } from "@/components/worlds/creating/cases/MindOverMediaReceipt";
import { SampleQuestionDeck } from "@/components/worlds/creating/cases/SampleQuestionDeck";
import { ShinyText } from "@/components/ui/ShinyText";

export function MindOverMediaCase() {
  return (
    <CaseShell
      fileId="P-03"
      title="Mind Over Media"
      subtitle="Junior Achievement Company Program, VP of Finance"
      status="Completed"
      slug="mind-over-media"
    >
      <PhotoGallery
        hero={{ src: "/worlds/creating/4D78E0C1-4CCE-444A-B6A1-469382182891.jpeg", alt: "Mind Over Media, cover art" }}
        heroAspect="aspect-[5/7]"
        photos={[
          { src: "/worlds/creating/AA0A0C40-1116-4762-A379-465DE8EB1177.jpeg", alt: "Holding a finished box outside" },
          { src: "/worlds/creating/9EDB1C11-0F58-4535-B066-2EDAB1CCCAD9.jpeg", alt: "A sample question card from the deck" },
          { src: "/worlds/creating/4BCE0783-BE27-43D8-908B-CFC9FD408E37.jpeg", alt: "The back of the box, mission and about us" },
          { src: "/worlds/creating/IMG_3328.jpeg", alt: "A full production run of boxes" },
        ]}
      />

      <p className="text-base leading-relaxed text-foreground-muted">
        In January of 2026, I joined Junior Achievement&rsquo;s Company Program, a 16-week program where a team
        of high school students starts a real company from scratch: assigning roles and positions, raising
        money from shareholders, building a product, and running the business through to a final sale before
        winding it down at the end of the season. My team&rsquo;s starting point was a problem we all
        recognized: social media and other outside influences were leaving younger people, especially
        elementary and high school students, less room to build independent, critical thinking skills.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        The result was <ShinyText text="Mind Over Media" className="font-medium" />, a deck of 50 open-ended
        philosophy prompts with no right answers and no outside influence steering the conversation. We priced
        the deck at $15 against competitors charging $27 to $40, and set aside 10% of every sale for Foundry
        BC, a nonprofit providing free youth mental health support.
        The whole project was anchored to two UN Sustainable Development Goals from day one: Good Health &amp;
        Well-Being, and Quality Education.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        We sold through more than half our stock within the first week of production, bringing in over $700 in
        revenue. We did turn a profit, but the bigger lesson was learning to collaborate with a large team to
        bring a real, visible product into the world, and learning what it means to take risks and work hard
        for it.
      </p>

      <PullQuote>&ldquo;We each put in over $100 of our own money just to get the product made.&rdquo;</PullQuote>

      <p className="text-base leading-relaxed text-foreground-muted">
        The project later let me apply for Junior Achievement&rsquo;s Oratory and Presentation Skills Award,
        where I won a $2,500 scholarship for sharing my experience in the Company Program, a story told in
        full over in the{" "}
        <Link
          href="/worlds/speaking"
          className="underline decoration-2 underline-offset-2 text-primary decoration-primary/70 hover:decoration-primary"
        >
          Speaking world
        </Link>
        .
      </p>

      <MindOverMediaReceipt />

      <div className="space-y-2 border-t border-border-subtle pt-2">
        <span className="font-caption text-[9px] text-foreground-subtle">A few cards from the deck</span>
        <SampleQuestionDeck />
      </div>
    </CaseShell>
  );
}
