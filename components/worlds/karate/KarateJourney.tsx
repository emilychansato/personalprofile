"use client";

import dynamic from "next/dynamic";
import { Special_Elite } from "next/font/google";
import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { journeyEntries } from "@/data/karate";
import { Reveal } from "@/public/animations/Reveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { KarateEra } from "@/types/karate";
import { cn } from "@/lib/utils";
import styles from "./KarateJourney.module.css";

// A second instantiation of the same font already loaded in app/layout.tsx —
// next/font dedupes the actual file fetch; this one exists purely to read
// `.style.fontFamily`, since canvas 2D text can't resolve a CSS variable.
const specialElite = Special_Elite({ subsets: ["latin"], weight: "400" });

// The vendored gallery has no "current index" callback to hook into, so era
// isn't synced to scroll position — it just frames the section as a legend
// and drives the reduced-motion fallback below.
const ERA_LABEL: Record<KarateEra, string> = {
  beginnings: "Beginnings",
  "national-team": "Team Canada",
  international: "International",
};

// ssr:false is only valid inside a Client Component — fine here, and it keeps
// the ~30kb `ogl` chunk out of the initial page bundle since it's only needed
// once this section is about to mount.
const CircularGallery = dynamic(() => import("@/components/ui/CircularGallery"), { ssr: false });

function JourneyFallback() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {journeyEntries.map((entry, i) => (
        <div
          key={i}
          className="w-56 shrink-0 border-l-2 border-primary/60 bg-surface p-4"
        >
          <span className="font-caption text-[10px] text-foreground-subtle">
            {entry.year} · {ERA_LABEL[entry.era]}
          </span>
          <p className="font-serif mt-2 text-lg text-foreground italic">{entry.title}</p>
          {entry.location && <p className="mt-1 text-sm text-foreground-muted">{entry.location}</p>}
        </div>
      ))}
    </div>
  );
}

export function KarateJourney() {
  const reducedMotion = usePrefersReducedMotion();
  // usePrefersReducedMotion reads matchMedia synchronously on the client but
  // is always false during SSR — branching render on it directly would make
  // the client's first paint disagree with the server-rendered HTML. Gate the
  // switch to the fallback behind a mount flag so both the server and the
  // client's first paint render the gallery branch, and only swap to the
  // fallback afterward if reduced motion is actually on.
  const [mounted, setMounted] = useState(false);
  // Deliberate one-time mount flag to avoid a hydration mismatch (see above) —
  // not syncing to an external system, so the cascading-render concern this
  // rule guards against doesn't apply here.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);
  const showFallback = mounted && reducedMotion;

  // journeyEntries is a static module-level array, but `.map()` on every
  // render still produced a brand-new array/objects each time -- CircularGallery's
  // effect depends on `items` by reference, so any unrelated re-render here
  // (the showSwipeHint flash interval below fires every 5s while this
  // section is in view) tore the whole WebGL gallery down and rebuilt it
  // from scratch, snapping the scroll position back to 0 mid-swipe. Memoizing
  // keeps the same array reference across re-renders so the gallery only
  // actually rebuilds if the underlying data changes.
  const galleryItems = useMemo(
    () => journeyEntries.map((entry) => ({ image: entry.photo, text: entry.galleryText })),
    []
  );

  // Was a one-shot reveal that dismissed permanently on the first touch/
  // scroll/click anywhere on the gallery -- on mobile, a finger just
  // passing over the gallery on its way to scrolling the PAGE past this
  // section counted as a dismiss, so this often vanished before anyone
  // consciously registered it, with no way back short of a reload. Same
  // repeating-flash fix as the Miffy/dachshund mobile hints in
  // ArchivalFragments: flashes on an interval the whole time the gallery is
  // in view, pausing (not permanently stopping) once it scrolls out.
  const [showSwipeHint, setShowSwipeHint] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    let flashInterval: ReturnType<typeof setInterval> | undefined;
    let hideTimeout: ReturnType<typeof setTimeout> | undefined;

    const flashOnce = () => {
      setShowSwipeHint(true);
      hideTimeout = setTimeout(() => setShowSwipeHint(false), 2200);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          flashOnce();
          flashInterval = setInterval(flashOnce, 5000);
        } else {
          clearTimeout(hideTimeout);
          clearInterval(flashInterval);
          setShowSwipeHint(false);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(frame);

    return () => {
      observer.disconnect();
      clearTimeout(hideTimeout);
      clearInterval(flashInterval);
    };
  }, []);

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">The Journey</span>
        </Reveal>
        <Reveal delay={0.05}>
          {/* Baking "swipe through" into this permanent, normal-sized intro
              line instead of relying on the tiny caption below the gallery
              or a hint overlay that can fade before it's ever seen -- this
              text is always there at a size that already reads fine. */}
          <p className="mt-3 max-w-md text-lg text-foreground sm:text-xl">
            2015 to 2026: swipe through the years, from a first white belt to a third national title.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {(Object.keys(ERA_LABEL) as KarateEra[]).map((era) => (
              <span key={era} className="font-caption text-[10px] text-foreground-subtle">
                {ERA_LABEL[era]}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.12}>
        <div className="mt-10">
          {showFallback ? (
            <div className="mx-auto max-w-5xl px-6 sm:px-8">
              <JourneyFallback />
            </div>
          ) : (
            <div ref={frameRef} className={cn(styles.frame, "noise")}>
              <div style={{ height: "560px" }}>
                <CircularGallery
                  items={galleryItems}
                  bend={0}
                  borderRadius={0}
                  textColor="#f2e9d8"
                  font={`24px ${specialElite.style.fontFamily}`}
                  scrollSpeed={1.6}
                  scrollEase={0.08}
                />
              </div>
              <div className={styles.vignette} aria-hidden />
              {showSwipeHint && (
                <motion.div
                  aria-hidden
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="font-caption pointer-events-none absolute inset-x-0 bottom-6 z-10 flex items-center justify-center gap-3 text-[13px] tracking-widest text-[#f2e9d8] uppercase"
                >
                  <motion.span animate={{ x: [0, -8, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}>
                    ‹
                  </motion.span>
                  This is a timeline, swipe
                  <motion.span animate={{ x: [0, 8, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}>
                    ›
                  </motion.span>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </Reveal>

      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal delay={0.15}>
          <p className="font-caption mt-6 text-[10px] text-foreground-subtle">Scroll, drag, or use arrow keys to move through the years.</p>
        </Reveal>
      </div>
    </section>
  );
}
