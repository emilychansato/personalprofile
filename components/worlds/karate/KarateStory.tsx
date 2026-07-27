"use client";

import { motion } from "framer-motion";
import type { WorldStory as WorldStoryData } from "@/types";
import { storyPhotos } from "@/data/karate";
import { Reveal } from "@/public/animations/Reveal";
import { useParallax } from "@/hooks/useParallax";
import { SplitStaggerText } from "@/components/ui/SplitStaggerText";
import { cn } from "@/lib/utils";

function EditorialPhoto({
  src,
  grayscale = true,
  objectPosition = "object-center",
}: {
  src: string;
  grayscale?: boolean;
  objectPosition?: string;
}) {
  const { ref, y } = useParallax(50);

  return (
    <div ref={ref} className="noise relative h-[60vh] w-full overflow-hidden sm:h-[70vh]">
      <motion.img
        src={src}
        alt=""
        aria-hidden
        style={{ y }}
        initial={{ scale: 1.15, opacity: 0 }}
        whileInView={{ scale: 1.05, opacity: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className={cn("h-[calc(100%+6rem)] w-full object-cover", objectPosition, grayscale && "grayscale")}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
    </div>
  );
}

export function KarateStory({ story }: { story: WorldStoryData }) {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">{story.heading}</span>
        </Reveal>

        {story.paragraphs[0] && (
          <Reveal delay={0.05}>
            <p className="font-serif mt-8 text-2xl leading-relaxed text-foreground italic sm:text-3xl">
              {story.paragraphs[0]}
            </p>
          </Reveal>
        )}
      </div>

      {storyPhotos[0] && (
        <div className="mt-20 sm:mt-28">
          <EditorialPhoto src={storyPhotos[0]} objectPosition="object-bottom" />
        </div>
      )}

      {story.paragraphs[1] && (
        <div className="mx-auto mt-20 max-w-3xl px-6 sm:mt-28 sm:px-8">
          <Reveal>
            <p className="text-lg leading-relaxed text-foreground sm:text-xl">{story.paragraphs[1]}</p>
          </Reveal>
        </div>
      )}

      {story.pullQuote && (
        <div className="mx-auto my-24 max-w-4xl px-6 sm:my-32 sm:px-8">
          <blockquote className="font-serif text-center text-4xl leading-tight text-primary italic sm:text-6xl">
            &ldquo;
            <SplitStaggerText text={story.pullQuote} />
            &rdquo;
          </blockquote>
        </div>
      )}

      {story.paragraphs[2] && (
        <div className="mx-auto max-w-3xl px-6 sm:px-8">
          <Reveal>
            <p className="text-lg leading-relaxed text-foreground sm:text-xl">{story.paragraphs[2]}</p>
          </Reveal>
        </div>
      )}

      {storyPhotos[1] && (
        <div className="mt-20 sm:mt-28">
          <EditorialPhoto src={storyPhotos[1]} grayscale={false} />
        </div>
      )}
    </section>
  );
}
