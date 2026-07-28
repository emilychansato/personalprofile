"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { WorldStory as WorldStoryData } from "@/types";
import { Reveal } from "@/public/animations/Reveal";

// Ref.20 — the site's one blur-to-sharp pull-quote reveal (per her/the
// critic's own caution: max one, used deliberately, not rolled out broadly).
function BlurQuote({ quote }: { quote: string }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <motion.blockquote
      ref={ref}
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={inView ? { opacity: 1, filter: "blur(0px)" } : undefined}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="font-signature mt-12 border-l-2 border-primary pl-6 text-2xl text-primary sm:text-3xl"
    >
      &ldquo;{quote}&rdquo;
    </motion.blockquote>
  );
}

export function WorldStory({ story }: { story: WorldStoryData }) {
  return (
    // Ref.03 — whitespace-as-hierarchy applied concretely: this section
    // follows the World's hero image directly (no border/background tint
    // between them), so the gap is widened here instead of adding a divider
    // -- the extra breathing room itself signals "new section."
    <section className="pt-36 pb-24 sm:pt-48 sm:pb-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">{story.heading}</span>
        </Reveal>

        <div className="mt-8 space-y-6">
          {story.paragraphs.map((paragraph, index) => (
            <Reveal key={index} delay={index * 0.06}>
              <p className="text-lg leading-relaxed text-foreground sm:text-xl">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        {story.pullQuote && <BlurQuote quote={story.pullQuote} />}
      </div>
    </section>
  );
}
