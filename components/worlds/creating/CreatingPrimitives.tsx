"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

// Shared building blocks for Creating's project cards -- pulled out of
// CreatingArchive.tsx so both the archive's scroll-stack and CreatingHero's
// hover/click preview can import the same primitives without CreatingArchive
// and CreatingProjectCard importing from each other (a circular import).

// A CTA meant to actually get clicked, not just acknowledged -- a filled
// primary-color button with a continuous outward ping (an infinite
// box-shadow ring, like a notification pulse) plus a bouncing arrow, so it
// stays visually "alive" even before a visitor hovers it. Scale-up on
// hover/tap on top of that for the direct-interaction moment.
export function VisitSiteButton({ href, label }: { href: string; label: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative inline-flex items-center gap-2 bg-primary px-6 py-3 font-caption text-[11px] font-bold tracking-widest text-primary-foreground uppercase"
      animate={{
        boxShadow: [
          "0 0 0 0 rgba(89,13,42,0.45)",
          "0 0 0 10px rgba(89,13,42,0)",
          "0 0 0 0 rgba(89,13,42,0)",
        ],
      }}
      // Vogue-critic flagged this ping ring plus the arrow bounce below
      // running concurrently, forever -- "cinematic, not flashy" tips into
      // flashy once a CTA never settles. A fixed 3 loops announces the
      // button once it's on screen, then rests; whileHover still gives it
      // life on direct interaction.
      transition={{ duration: 2, repeat: 3, ease: "easeOut" }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.97 }}
    >
      <span className="underline decoration-primary-foreground/50 underline-offset-4">{label}</span>
      <motion.span aria-hidden animate={{ x: [0, 4, 0] }} transition={{ duration: 1.1, repeat: 3 }}>
        ↗
      </motion.span>
    </motion.a>
  );
}

// Plain autoplay meant the clip was always mid-loop by the time a visitor
// actually scrolled down to see it -- there was no "beginning" left to show.
// This waits until the video is actually in view, rewinds to 0, and only
// then plays after a short beat, so the loop always starts from scratch
// for whoever's looking at it.
export function InViewVideo({
  src,
  className,
  poster,
  viewerControls = false,
}: {
  src: string;
  className: string;
  poster?: string;
  /** Adds 2x speed and full screen buttons over the video. */
  viewerControls?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [fast, setFast] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    // iOS Safari is much stricter than desktop browsers about playing a
    // video that hasn't actually buffered anything yet -- with
    // preload="none" (the old setting here), readyState stays 0 until
    // something explicitly asks for data, and both setting currentTime and
    // calling play() on a still-empty element can silently fail there,
    // where desktop just tolerates it. el.load() forces the browser to
    // actually fetch metadata first, and only proceeds once that's
    // confirmed via the loadedmetadata event, rather than assuming it's
    // ready the instant the section scrolls into view.
    let cancelled = false;

    const attemptPlay = () => {
      if (cancelled) return;
      try {
        el.currentTime = 0;
      } catch {
        // Some browsers throw if the seekable range isn't known yet --
        // harmless here, play() below still works from wherever it is.
      }
      el.play().catch((err) => {
        // A rejected play() on iOS is usually just "not ready yet," not a
        // permanent failure -- one retry after a short beat covers the
        // common case instead of leaving the video permanently blank.
        if (cancelled) return;
        setTimeout(() => {
          if (!cancelled) el.play().catch(() => {});
        }, 400);
        console.warn(`InViewVideo: play() rejected for ${src}`, err);
      });
    };

    const startPlayback = () => {
      if (el.readyState >= 1) {
        attemptPlay();
      } else {
        el.addEventListener("loadedmetadata", attemptPlay, { once: true });
        el.load();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (timerRef.current) clearTimeout(timerRef.current);
        if (entry.isIntersecting) {
          timerRef.current = setTimeout(startPlayback, 600);
        } else {
          el.pause();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);

    return () => {
      cancelled = true;
      el.removeEventListener("loadedmetadata", attemptPlay);
      observer.disconnect();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [src]);

  const video = (
    <video
      ref={videoRef}
      src={src}
      // vogue-critic flagged the gap before this: with no poster, the box
      // is blank white until the intersection observer fires and the video
      // actually decodes a frame -- a real, if brief, blank rectangle
      // inside an otherwise carefully art-directed card. poster shows a
      // real still immediately, so there's never a moment with nothing to
      // look at.
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      disableRemotePlayback
      controls={false}
      className={className}
    />
  );

  if (!viewerControls) return video;

  // The whole frame goes full screen (so the speed button stays with it).
  // iPhone Safari can only do that with the video itself.
  const toggleFullscreen = () => {
    if (document.fullscreenElement) return void document.exitFullscreen();
    if (frameRef.current?.requestFullscreen) return void frameRef.current.requestFullscreen();
    (videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null)?.webkitEnterFullscreen?.();
  };

  const toggleSpeed = () => {
    const el = videoRef.current;
    if (!el) return;
    const rate = fast ? 1 : 2;
    // defaultPlaybackRate too, so a reload of the video keeps the choice.
    el.defaultPlaybackRate = rate;
    el.playbackRate = rate;
    setFast(!fast);
  };

  const button =
    "font-caption cursor-pointer bg-foreground/80 px-2 py-1 text-[9px] sm:px-3 sm:py-2 sm:text-[10px] tracking-widest text-background uppercase hover:bg-foreground";

  return (
    <div
      ref={frameRef}
      className="relative h-full w-full [&:fullscreen]:bg-black [&:fullscreen_video]:h-full [&:fullscreen_video]:border-0 [&:fullscreen_video]:object-contain"
    >
      {video}
      <div className="absolute right-2 bottom-2 flex gap-2">
        <button type="button" onClick={toggleSpeed} aria-pressed={fast} className={button}>
          {fast ? "Normal speed" : "2× speed"}
        </button>
        <button type="button" onClick={toggleFullscreen} className={button}>
          Full screen
        </button>
      </div>
    </div>
  );
}

export function PlaceholderFrame({
  label,
  className,
  aspect = "aspect-[4/3]",
}: {
  label: string;
  className?: string;
  aspect?: string;
}) {
  return (
    <div className={cn("relative flex items-center justify-center bg-manila p-6 text-center", aspect, className)}>
      <span className="font-caption rotate-[-6deg] border-2 border-[#4a3d28]/30 px-3 py-1.5 text-[9px] tracking-widest text-[#4a3d28]/70 uppercase">
        {label}
      </span>
    </div>
  );
}

// Adapted from Motion's scroll-linked image-reveal pattern
// (motion.dev/docs/react-scroll-animations#image-reveal): a clipPath tied
// to each card's own scroll progress, closed at both left/right edges and
// opening outward as the card scrolls up into view. Wraps whatever media
// element (video or placeholder) is passed as children -- unlike the docs'
// bare <img>, this project's project cards mix InViewVideo and
// PlaceholderFrame, so the reveal is a wrapper rather than baked into one
// element type. offset ["start end", "center center"] means the reveal
// finishes by the time the card reaches screen-center, matching how
// ScrollStackItem below pins each card there.
export function ScrollRevealMedia({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(0% 50% 0% 50%)", "inset(0% 0% 0% 0%)"]);

  return (
    <motion.div ref={ref} style={reducedMotion ? undefined : { clipPath }} className={className}>
      {children}
    </motion.div>
  );
}

// Folder tab label, inline now rather than an overflowing absolute-positioned
// die-cut -- ScrollStackItem clips overflow (needed for its own pin/scale
// effect to read cleanly), so a tab poking above the card's edge would get
// cut off. Same visual language (accent chip, rotated, caption type), just
// living inside the card's own top edge instead of escaping it.
export function FolderTab({ label, rotate = "-rotate-1" }: { label: string; rotate?: string }) {
  return (
    <span className={cn("folder-tab inline-block bg-accent px-4 py-1.5", rotate)}>
      <span className="font-caption text-[9px] leading-tight text-primary">{label}</span>
    </span>
  );
}
