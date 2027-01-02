"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { CardFan } from "@/components/worlds/creating/CardFan";
import { InViewVideo, VisitSiteButton } from "@/components/worlds/creating/CreatingPrimitives";
import { ReadFullCaseButton } from "@/components/worlds/creating/ReadFullCaseButton";
import type { CreatingProjectSlug } from "@/components/worlds/creating/CreatingProjectCard";

type Reel = {
  slug: CreatingProjectSlug;
  name: string;
  status: string;
  thumb: string;
  line: string;
  video?: string;
  poster?: string;
  site?: string;
};

const REELS: Reel[] = [
  {
    slug: "karate-log",
    thumb: "/worlds/creating/karateos-cover.jpg",
    name: "KarateOS",
    status: "In beta",
    line: "A training log, plus Unfiltered, a journaling space for the mental side of the sport.",
    video: "/worlds/creating/karatetraininglog.mp4",
    poster: "/worlds/creating/karatetraininglog-poster.jpg",
    site: "https://karate-os.com",
  },
  {
    slug: "mind-over-media",
    thumb: "/worlds/creating/AA0A0C40-1116-4762-A379-465DE8EB1177.jpeg",
    name: "Mind Over Media",
    status: "Completed",
    line: "A real card deck we designed, printed and sold: 50 open-ended philosophy questions, built through Junior Achievement.",
  },
  {
    slug: "homeroom",
    thumb: "/worlds/creating/homeroom-poster.jpg",
    name: "Homeroom",
    status: "Live",
    line: "One page for school, deadlines, email drafts, languages and news. Others can make their own.",
    video: "/worlds/creating/homeroom.mp4",
    poster: "/worlds/creating/homeroom-poster.jpg",
    site: "https://homeroom-friends.vercel.app",
  },
  {
    slug: "firstday",
    thumb: "/worlds/creating/FirstDay-poster.jpg",
    name: "FirstDay",
    status: "Live",
    line: "A searchable place for trial days and drop-in sessions, built with my team at Ivey.",
    video: "/worlds/creating/FirstDay.mp4",
    poster: "/worlds/creating/FirstDay-poster.jpg",
    site: "https://www.firstday.space/",
  },
];

// A spark flies into the lens first, then the picture and its light leave it.
// Only transform and opacity move, so the browser can keep it smooth.
const SPARK = 0.15;
const THROW = { duration: 0.5, delay: SPARK, ease: [0.22, 1, 0.36, 1] } as const;

function Spark({ from, to }: { from: { left: string; top: string }; to: { left: string; top: string } }) {
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute z-20 -mt-1 -ml-1 h-2 w-2 rounded-full bg-white shadow-[0_0_12px_5px_rgba(255,255,255,0.65)]"
      initial={{ ...from, opacity: 0 }}
      animate={{ ...to, opacity: [0, 1, 1, 0] }}
      transition={{ duration: SPARK + 0.05, ease: "linear" }}
    />
  );
}

// Flat drawing, no gradients. The lens sits on top and points at the screen.
function Projector() {
  return (
    <svg aria-hidden viewBox="0 0 160 96" className="relative w-36 sm:w-44">
      <circle cx="34" cy="36" r="17" fill="#590d2a" stroke="#f3ebe6" strokeWidth="4" />
      <circle cx="126" cy="36" r="17" fill="#590d2a" stroke="#f3ebe6" strokeWidth="4" />
      <circle cx="34" cy="36" r="4" fill="#f3ebe6" />
      <circle cx="126" cy="36" r="4" fill="#f3ebe6" />
      <rect x="14" y="34" width="132" height="52" rx="14" fill="#f3ebe6" />
      <rect x="14" y="70" width="132" height="16" rx="8" fill="#d8c9c3" />
      <path d="M58 36 64 8h32l6 28Z" fill="#d8c9c3" />
      <ellipse cx="80" cy="8" rx="17" ry="7" fill="#fff" stroke="#f3ebe6" strokeWidth="3" />
      <path d="M56 50h48M64 60h32" stroke="#590d2a" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 86v8M128 86v8" stroke="#f3ebe6" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function CreatingProjector() {
  const [index, setIndex] = useState(0);
  const reel = REELS[index];
  const still = useReducedMotion();

  return (
    <div className="bg-[#1b0a10] px-5 py-8 text-[#f6eeea] sm:px-10 sm:py-12 lg:px-8 lg:py-6">
      <p className="font-serif text-2xl italic sm:text-3xl">Four projects. Pick one to play it.</p>
      <div role="tablist" aria-label="Projects" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {REELS.map((r, i) => {
          const on = i === index;
          return (
            <button
              key={r.slug}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setIndex(i)}
              style={{ borderColor: on ? "#f6eeea" : "rgba(246,238,234,0.25)" }}
              className={`group cursor-pointer border-2 p-2 text-left transition-transform duration-300 hover:-translate-y-1 lg:flex lg:items-center lg:gap-3 ${
                on ? "bg-[#f6eeea] text-[#1b0a10]" : "bg-[#2a1118] text-[#f6eeea]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- local static file */}
              <img src={r.thumb} alt="" className={`aspect-[4/3] w-full object-cover lg:w-20 lg:shrink-0 ${r.slug === "mind-over-media" ? "object-center" : "object-top"}`} />
              <span className="block">
                <span className="font-serif mt-2 block text-base leading-tight italic sm:text-lg lg:mt-0">{r.name}</span>
                <span className="mt-1 block text-xs opacity-70">{on ? "Now playing" : "▶ Play"}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative mt-8 lg:mt-5 lg:grid lg:grid-cols-[170px_minmax(0,1fr)_280px]">
        {/* One box for screen, beam and lens, so the light and the picture grow from the same point at the same pace. */}
        <div className="relative lg:col-start-2 lg:row-start-1 lg:self-start">
        {/* Desktop: the projector sits bottom left and throws the picture up to the screen. */}
        <div aria-hidden className="absolute inset-y-0 right-full hidden w-[170px] lg:block">
          <motion.div
            key={reel.slug}
            className="pointer-events-none absolute inset-0 origin-[55%_75%] will-change-transform"
            initial={still ? false : { scale: 0.04 }}
            animate={{ scale: 1 }}
            transition={THROW}
          >
            <motion.div
              className="absolute inset-0 bg-[#f6eeea]"
              style={{ clipPath: "polygon(100% 0%, 100% 100%, 55% 75%)" }}
              animate={{ opacity: [0.22, 0.3, 0.24, 0.32, 0.22] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
          <div className="absolute bottom-0 left-0 rotate-[35deg]">
            <Projector />
          </div>
          {!still && <Spark key={`spark-${reel.slug}`} from={{ left: "100%", top: "25%" }} to={{ left: "55%", top: "75%" }} />}
        </div>
        {/* Keyed by reel, so every pick throws a fresh screen out of the lens: below it on phones, bottom left on desktop. */}
        <motion.div
          key={reel.slug}
          initial={still ? false : { opacity: 0, scale: 0.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...THROW, opacity: { duration: 0.15, delay: SPARK } }}
          className="relative z-10 will-change-transform aspect-[4/3] w-full origin-[50%_calc(100%+96px)] overflow-hidden border-4 border-[#f6eeea] bg-[#2a1118] shadow-[0_18px_40px_rgba(0,0,0,0.55)] sm:aspect-video sm:origin-[50%_calc(100%+144px)] lg:origin-[-76.5px_75%]"
        >
          {reel.video ? (
            <InViewVideo
              src={reel.video}
              poster={reel.poster}
              viewerControls
              className="h-full w-full object-contain"
            />
          ) : (
            <CardFan />
          )}
          {!still && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[#f6eeea]"
              initial={{ opacity: 0.85 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.45, delay: SPARK + 0.1, ease: "easeOut" }}
            />
          )}
        </motion.div>
        </div>
        {/* The beam: narrow at the lens, as wide as the screen where it lands. */}
        <motion.div
          key={`beam-${reel.slug}`}
          aria-hidden
          className="pointer-events-none h-24 w-full origin-bottom will-change-transform sm:h-36 lg:hidden"
          initial={still ? false : { scale: 0.04 }}
          animate={{ scale: 1 }}
          transition={THROW}
        >
          <motion.div
            className="h-full w-full bg-[#f6eeea]"
            style={{ clipPath: "polygon(0 0, 100% 0, calc(50% + 17px) 100%, calc(50% - 17px) 100%)" }}
            animate={{ opacity: [0.22, 0.3, 0.24, 0.32, 0.22] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
        <div className="relative -mt-2 flex justify-center lg:hidden">
          {!still && <Spark key={`spark-${reel.slug}`} from={{ left: "85%", top: "-60px" }} to={{ left: "50%", top: "4px" }} />}
          <Projector />
        </div>

        <div className="mt-8 border-t border-[#f6eeea]/20 pt-6 lg:col-start-3 lg:row-start-1 lg:mt-0 lg:border-t-0 lg:pt-0 lg:pl-6">
        <p className="text-lg leading-relaxed sm:text-xl lg:text-base lg:leading-normal">{reel.line}</p>
          {reel.slug === "mind-over-media" && (
            <div className="mt-4 flex justify-center gap-3 sm:gap-5">
              {[
                { src: "/worlds/creating/IMG_3328.jpeg", caption: "Our production run" },
                { src: "/worlds/creating/AA0A0C40-1116-4762-A379-465DE8EB1177.jpeg", caption: "A finished box" },
              ].map((photo, i) => (
                <figure key={photo.src} className={`w-32 bg-[#f6eeea] p-1.5 sm:w-44 ${i ? "rotate-2" : "-rotate-2"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- local static file */}
                  <img src={photo.src} alt={`Mind Over Media: ${photo.caption.toLowerCase()}`} className="aspect-[4/5] w-full object-cover" />
                  <figcaption className="font-serif pt-1 text-xs text-[#590d2a] italic">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
        <p className="mt-1 text-sm text-[#f6eeea]/60">{reel.status}</p>
        <div className="mt-6 lg:mt-4 flex flex-wrap items-center gap-4 lg:gap-3 [--border-strong:#f6eeea66] [--foreground-subtle:#f6eeeacc] [--primary-foreground:#590d2a] [--primary:#f6eeea]">
          <ReadFullCaseButton href={`/worlds/creating/${reel.slug}`} />
          {reel.site && <VisitSiteButton key={reel.slug} href={reel.site} label={`Visit ${reel.name}`} />}
        </div>
        </div>
      </div>
    </div>
  );
}
