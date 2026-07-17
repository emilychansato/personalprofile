"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";
import { spotlightVideo } from "@/data/social";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { useParallax } from "@/hooks/useParallax";

export function Spotlight() {
  const [playing, setPlaying] = useState(false);
  const { ref: frameRef, y: frameY } = useParallax(24);

  return (
    <section id="spotlight" className="relative py-28 sm:py-36">
      <AnimatedBackground variant="reverse" className="opacity-50" />
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <SectionHeading eyebrow="Spotlight" title={spotlightVideo.title} align="center" />
        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-xl text-center text-sm text-foreground-muted sm:text-base">
            {spotlightVideo.description}
          </p>
        </Reveal>

        <Reveal delay={0.16}>
          <motion.div
            ref={frameRef}
            style={{ y: frameY }}
            className="shadow-premium-lg relative mt-12 aspect-video w-full overflow-hidden rounded-[1.75rem] border border-border-subtle bg-surface"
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
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-slate-950/40 transition-colors group-hover:from-slate-950/80" />
                <motion.span
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.96 }}
                  className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-primary shadow-premium-lg backdrop-blur-md sm:h-20 sm:w-20"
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
