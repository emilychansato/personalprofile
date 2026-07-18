import { karateClosingQuote } from "@/data/karate";
import { Reveal } from "@/components/animations/Reveal";

export function KarateClosing() {
  return (
    <section className="border-t border-border-subtle py-28 sm:py-40">
      <div className="mx-auto max-w-3xl px-6 text-center sm:px-8">
        <Reveal>
          <blockquote className="font-serif text-3xl leading-snug text-foreground italic sm:text-5xl">
            &ldquo;{karateClosingQuote}&rdquo;
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
