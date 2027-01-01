"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { InViewVideo, VisitSiteButton } from "@/components/worlds/creating/CreatingPrimitives";
import { ReadFullCaseButton } from "@/components/worlds/creating/ReadFullCaseButton";
import type { CreatingProjectSlug } from "@/components/worlds/creating/CreatingProjectCard";

type Reel = {
  slug: CreatingProjectSlug;
  name: string;
  status: string;
  line: string;
  video?: string;
  image?: string;
  poster?: string;
  site?: string;
};

const REELS: Reel[] = [
  {
    slug: "homeroom",
    name: "Homeroom",
    status: "Live",
    line: "One page for school, deadlines, email drafts, languages and news. Others can make their own.",
    video: "/worlds/creating/homeroom.mp4",
    poster: "/worlds/creating/homeroom-poster.jpg",
    site: "https://homeroom-friends.vercel.app",
  },
  {
    slug: "firstday",
    name: "FirstDay",
    status: "Live",
    line: "A searchable place for trial days and drop-in sessions, built with my team at Ivey.",
    video: "/worlds/creating/FirstDay.mp4",
    poster: "/worlds/creating/FirstDay-poster.jpg",
    site: "https://www.firstday.space/",
  },
  {
    slug: "mind-over-media",
    name: "Mind Over Media",
    status: "Completed",
    line: "A deck of 50 open-ended philosophy questions, built through Junior Achievement.",
    image: "/worlds/creating/4D78E0C1-4CCE-444A-B6A1-469382182891.jpeg",
  },
  {
    slug: "karate-log",
    name: "KarateOS",
    status: "In beta",
    line: "A training log for my club and teammates, built for a sport that didn’t have one.",
    video: "/worlds/creating/karatetraininglog.mp4",
    poster: "/worlds/creating/karatetraininglog-poster.jpg",
    site: "https://karate-training-log.vercel.app/welcome",
  },
];

// Flat drawing: no gradients, the beam is a single translucent shape.
function Projector() {
  return (
    <svg aria-hidden viewBox="0 0 150 100" className="w-28 sm:w-36">
      <rect x="18" y="30" width="104" height="52" rx="14" fill="#f3ebe6" />
      <rect x="18" y="66" width="104" height="16" rx="8" fill="#d8c9c3" />
      <circle cx="46" cy="28" r="17" fill="#590d2a" stroke="#f3ebe6" strokeWidth="4" />
      <circle cx="82" cy="24" r="13" fill="#590d2a" stroke="#f3ebe6" strokeWidth="4" />
      <circle cx="46" cy="28" r="4" fill="#f3ebe6" />
      <circle cx="82" cy="24" r="3" fill="#f3ebe6" />
      <circle cx="118" cy="54" r="15" fill="#2a1118" stroke="#d8c9c3" strokeWidth="4" />
      <circle cx="123" cy="49" r="4" fill="#fff" />
      <path d="M32 46h42M32 54h30" stroke="#590d2a" strokeWidth="3" strokeLinecap="round" />
      <path d="M34 82v9M106 82v9" stroke="#f3ebe6" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function CreatingProjector() {
  const [index, setIndex] = useState(0);
  const reel = REELS[index];

  return (
    <div className="bg-[#1b0a10] px-5 py-8 text-[#f6eeea] sm:px-10 sm:py-12">
      <div role="tablist" aria-label="Projects" className="flex flex-wrap gap-x-7 gap-y-2">
        {REELS.map((r, i) => (
          <button
            key={r.slug}
            type="button"
            role="tab"
            aria-selected={i === index}
            onClick={() => setIndex(i)}
            style={{ borderBottomColor: i === index ? "#f6eeea" : "transparent" }}
            className={`font-serif cursor-pointer border-b-2 pb-1 text-lg italic transition-colors sm:text-2xl ${
              i === index ? "text-[#f6eeea]" : "text-[#f6eeea]/55 hover:text-[#f6eeea]"
            }`}
          >
            {r.name}
          </button>
        ))}
      </div>

      <div className="relative mt-8">
        <div className="relative aspect-video w-full overflow-hidden bg-[#2a1118] sm:ml-auto sm:w-[86%]">
          <AnimatePresence mode="wait">
            <motion.div
              key={reel.slug}
              initial={{ opacity: 0, scale: 1.04, filter: "brightness(2.2)" }}
              animate={{ opacity: 1, scale: 1, filter: "brightness(1)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              {reel.video ? (
                <InViewVideo
                  src={reel.video}
                  poster={reel.poster}
                  viewerControls={reel.slug === "homeroom"}
                  className="h-full w-full object-contain"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element -- local static file
                <img src={reel.image} alt={`${reel.name}, cover art`} className="h-full w-full object-contain" />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <svg
          aria-hidden
          viewBox="0 0 100 40"
          preserveAspectRatio="none"
          className="pointer-events-none hidden h-20 w-full sm:block"
        >
          <polygon points="12,40 14,0 100,0" fill="#f6eeea" opacity="0.07" />
        </svg>
        <div className="mt-4 sm:-mt-10">
          <Projector />
        </div>
      </div>

      <div className="mt-8 border-t border-[#f6eeea]/20 pt-6">
        <p className="text-lg leading-relaxed sm:text-xl">{reel.line}</p>
        <p className="mt-1 text-sm text-[#f6eeea]/60">{reel.status}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4 [--border-strong:#f6eeea66] [--foreground-subtle:#f6eeeacc] [--primary-foreground:#590d2a] [--primary:#f6eeea]">
          <ReadFullCaseButton href={`/worlds/creating/${reel.slug}`} />
          {reel.site && <VisitSiteButton key={reel.slug} href={reel.site} label={`Visit ${reel.name}`} />}
        </div>
      </div>
    </div>
  );
}
