import type { WorldStory as WorldStoryData } from "@/types";
import { Reveal } from "@/public/animations/Reveal";
import { TextGenerateEffect } from "@/components/ui/TextGenerateEffect";

export function WorldStory({ story }: { story: WorldStoryData }) {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">{story.heading}</span>
        </Reveal>

        <div className="mt-8 space-y-6">
          {story.paragraphs.map((paragraph, index) =>
            index === 0 ? (
              <TextGenerateEffect key={index} text={paragraph} className="text-lg leading-relaxed sm:text-xl" />
            ) : (
              <Reveal key={index} delay={index * 0.06}>
                <p className="text-lg leading-relaxed text-foreground sm:text-xl">{paragraph}</p>
              </Reveal>
            )
          )}
        </div>

        {story.pullQuote && (
          <Reveal delay={0.15}>
            <blockquote className="font-signature mt-12 border-l-2 border-primary pl-6 text-2xl text-primary sm:text-3xl">
              &ldquo;{story.pullQuote}&rdquo;
            </blockquote>
          </Reveal>
        )}
      </div>
    </section>
  );
}
