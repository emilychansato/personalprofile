"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { momentsPreview } from "@/data/worlds";
import { ImageTrail } from "@/components/ui/ImageTrail";

interface MomentsPreviewCardProps {
  photoCount: number;
  trailPhotos: string[];
  /** When provided, clicking the card calls this instead of navigating
   * (used to intercept the locked destination in place). */
  onNavigate?: () => void;
}

type TrailMode = "off" | "hover" | "auto";

// A launching card for the Moments archive, sitting alongside the six
// worlds. At rest it's pure typography — an oversized italic "moments"
// wordmark, the same watermark motif used behind the /moments page's own
// hero. On devices that can hover, a trail of real photos drifts across it
// as the cursor moves; on touch devices (which can't hover) the same trail
// plays on its own in a slow drifting loop, so the interaction isn't lost.
export function MomentsPreviewCard({ photoCount, trailPhotos, onNavigate }: MomentsPreviewCardProps) {
  const [trailMode, setTrailMode] = useState<TrailMode>("off");
  // Tracked separately from trailMode -- touch devices stay in "auto"
  // forever, while hover-capable devices only pass through "auto" briefly
  // for the demo, so "hover to view" (which is only true on a device that
  // actually can hover) can't be derived from trailMode alone.
  const [hoverCapable, setHoverCapable] = useState(false);
  const cardRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHoverCapable(canHover);

    if (reducedMotion) {
      setTrailMode("off");
      return;
    }
    if (!canHover) {
      setTrailMode("auto");
      return;
    }

    // Hover-capable devices used to sit in pure hover-only mode from the
    // start -- per feedback, a visitor scrolling past had no reason to
    // think to hover at all ("hover to view" at the bottom reads too
    // quietly to notice). Demos the same auto-playing trail touch devices
    // get, once, the moment the card actually scrolls into view, then
    // settles into real hover-only mode after a few seconds so hovering
    // still works normally afterward.
    const el = cardRef.current;
    if (!el) {
      setTrailMode("hover");
      return;
    }
    let settleTimeout: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setTrailMode("auto");
        settleTimeout = setTimeout(() => setTrailMode("hover"), 3200);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (settleTimeout) clearTimeout(settleTimeout);
    };
  }, []);

  return (
    <Link
      ref={cardRef}
      href="/moments"
      onClick={(e) => {
        if (onNavigate) {
          e.preventDefault();
          onNavigate();
        }
      }}
      className="group shadow-premium hover:shadow-premium-lg relative block overflow-hidden border border-white/10 bg-[#281d13] px-8 pt-9 text-[#f3f0ef] transition-shadow duration-300 sm:px-11 sm:pt-10"
    >
      {/* "Off the Record" dark-card treatment from the Stitch mockup — the
          real cursor-trail interaction below is unchanged, same as keeping
          the Hero's lanyard in the mockup's photo slot. */}
      <span className="font-caption text-[11px] tracking-widest text-[#d4c78f] uppercase">
        {momentsPreview.kicker}
      </span>
      <h3 className="font-serif mt-3 text-3xl text-[#f3f0ef] italic sm:text-4xl">
        {momentsPreview.label.toLowerCase()}
      </h3>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#c2a9ad]">{momentsPreview.summary}</p>

      <div className="relative mt-6 h-[180px] sm:h-[220px]">
        <span
          aria-hidden
          className="font-serif pointer-events-none absolute -bottom-6 left-1/2 w-full -translate-x-1/2 rotate-[-3deg] text-center text-[5.5rem] leading-none text-white/5 italic select-none sm:text-[7.5rem]"
        >
          {momentsPreview.label}
        </span>
        {trailMode !== "off" && (
          <ImageTrail
            items={trailPhotos}
            variant={1}
            autoplay={trailMode === "auto"}
            className="absolute inset-0"
          />
        )}
        {/* Small, quiet hint centered on the card itself -- same small-
            caption register as "Get To Know Me"/Archival Fragments'
            eyebrows -- instead of relying only on the "hover to view"
            caption at the very bottom, which nobody was reading. Only
            shown once settled into real hover-only mode (not during the
            auto-play demo, and gone the instant an actual hover reveals
            the photos). */}
        {trailMode === "hover" && (
          <span
            aria-hidden
            className="font-caption pointer-events-none absolute inset-0 flex items-center justify-center text-[10px] tracking-[0.3em] text-white/25 uppercase transition-opacity duration-300 group-hover:opacity-0"
          >
            Hover
          </span>
        )}
      </div>

      <div className="relative flex items-center justify-between border-t border-white/10 py-4">
        <span className="font-caption text-[11px] text-[#8f7579]">
          {photoCount} photos, off the record
          {hoverCapable && (trailMode === "hover" || trailMode === "auto") && (
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="inline-block text-[#8f7579]/70"
            >
              {" "}
              &middot; hover to view
            </motion.span>
          )}
        </span>
        <span className="flex items-center gap-2.5">
          <span className="font-caption text-[11px] text-[#8f7579] transition-colors duration-300 ease-out group-hover:text-[#f2d9dd]">
            View all
          </span>
          {/* The hover-driven scale/color feedback below never fires on
              touch (no such thing as a resting hover state), so on mobile
              this arrow sat completely still -- nothing hinted it was a
              link to another whole page. trailMode is already this
              component's own touch-vs-hover signal (reused from the photo
              trail above); when it's "auto" there's no hover to rely on,
              so this pulses continuously as the at-rest attention cue
              instead. Desktop keeps the original hover-only behavior. */}
          <motion.span
            animate={trailMode === "auto" ? { scale: [1, 1.12, 1] } : undefined}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#f2d9dd] text-[#5c2a34] transition-transform duration-300 ease-out group-hover:scale-[1.08]"
          >
            <ArrowRight size={18} />
          </motion.span>
        </span>
      </div>
    </Link>
  );
}
