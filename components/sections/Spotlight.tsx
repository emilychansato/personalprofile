"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";
import { spotlightVideo } from "@/data/social";
import { Reveal } from "@/components/animations/Reveal";
import { useParallax } from "@/hooks/useParallax";

export function Spotlight() {
  const [playing, setPlaying] = useState(false);
  const { ref: frameRef, y: frameY } = useParallax(20);

  return (
    <section id="spotlight" className="bg-background-alt py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground-subtle">Spotlight</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-serif mt-4 max-w-2xl text-3xl italic text-foreground sm:text-4xl">
            {spotlightVideo.title}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-lg text-foreground-muted">{spotlightVideo.description}</p>
        </Reveal>

        <Reveal delay={0.16}>
          <motion.div
            ref={frameRef}
            style={{ y: frameY }}
            className="relative mt-12 aspect-video w-full overflow-hidden border border-border-strong bg-surface"
          >
            {playing ? (
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${spotlightVideo.youtubeId}?autoplay=1`}
                title={spotlightVideo.title}
                allow="accelerated-video; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                onClick={() => setPlaying(true)}
                aria-label={`Play video: ${spotlightVideo.title}`}
                className="group absolute inset-0 flex items-center justify-center"
                style={{
                  backgroundImage: `url(https://img.youtube.com/vi/${spotlightVideo.youtubeId}/hqdefault.jpg)`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/30 transition-colors group-hover:from-black/75" />
                <motion.span
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.96 }}
                  className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-primary sm:h-20 sm:w-20"
                >
                  <Play className="ml-1 h-6 w-6 fill-current sm:h-7 sm:w-7" />
                </motion.span>
                <span className="absolute bottom-5 left-6 text-left text-white">
                  <p className="text-sm font-semibold sm:text-base">{spotlightVideo.title}</p>
                  <p className="text-xs text-white/80">{spotlightVideo.subtitle}</p>
                </span>
              </button>
            )}
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
