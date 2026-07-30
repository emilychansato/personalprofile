"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { worlds, momentsPreview } from "@/data/worlds";
import { profile } from "@/data/profile";

// A single manila panel slides across to cover the outgoing page, then
// slides onward to reveal the new one -- like a folder sliding shut and
// open again, matching the site's own archive/folder motif instead of an
// unrelated visual gimmick. Same easing curve as LoadingScreen's clip-path
// wipe, so the two moments ("entering the archive," "moving between
// folders") share one motion signature. Doesn't fire on the very first
// page load (LoadingScreen already covers that); only subsequent
// client-side navigations.
const WIPE_EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
const STEP_MS = 550;
// Extra time held at full cover before the reveal slide starts -- gives
// heavier pages (Karate's WebGL gallery + GSAP masonry + photo preloading)
// a beat to actually mount/settle behind the panel first. Without this, the
// reveal was sliding away while that heavy content was still assembling
// itself underneath, showing as a visible glitch/jump specifically on that
// page (lighter pages had nothing to hide, so it went unnoticed there).
const HOLD_MS = 250;

// Always mounted (never returns null) so the CSS transition has a real
// previous value to animate from -- an element that mounts already at its
// final transform can't "transition in" on its very first frame.
type Phase = "parked" | "covering" | "revealed";

function labelForPath(pathname: string): string {
  if (pathname === "/") return profile.name;
  if (pathname.startsWith("/moments")) return momentsPreview.label;
  if (pathname.startsWith("/worlds/")) {
    const slug = pathname.split("/")[2];
    const world = worlds.find((w) => w.slug === slug);
    if (world) return `${world.number} ${world.label}`;
  }
  return "Archive";
}

export function PageTransitionWipe() {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);
  const reducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState<Phase>("parked");
  const [animated, setAnimated] = useState(false);
  const [label, setLabel] = useState(() => labelForPath(pathname));

  const nextLabel = useMemo(() => labelForPath(pathname), [pathname]);

  // useLayoutEffect (not useEffect) -- App Router already commits the new
  // page's DOM before this effect can run, since this component is a layout
  // sibling of {children}, not a wrapper around it. useEffect fires after
  // the browser paints, so the destination page flashed on screen for a
  // frame before the cover panel caught up (worse on the sidebar rail links,
  // which are prefetched and therefore render near-instantly). useLayoutEffect
  // fires synchronously before paint, so the cover is already in place by
  // the time the browser draws the new page underneath it.
  useLayoutEffect(() => {
    if (reducedMotion) {
      prevPathname.current = pathname;
      return;
    }
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;

    setAnimated(true);
    setPhase("covering");
    // Swap the label right as the panel finishes covering the screen, so it
    // reads as "arriving at" the destination rather than the page you left.
    const labelTimeout = setTimeout(() => setLabel(nextLabel), STEP_MS * 0.85);
    const revealTimeout = setTimeout(() => setPhase("revealed"), STEP_MS + HOLD_MS);
    const parkTimeout = setTimeout(() => {
      setAnimated(false);
      setPhase("parked");
    }, STEP_MS * 2 + HOLD_MS);

    return () => {
      clearTimeout(labelTimeout);
      clearTimeout(revealTimeout);
      clearTimeout(parkTimeout);
    };
  }, [pathname, nextLabel, reducedMotion]);

  if (reducedMotion) return null;

  const translate = phase === "covering" ? "0%" : phase === "revealed" ? "100%" : "-100%";
  const labelVisible = phase === "covering";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[190] overflow-hidden">
      <div
        className="absolute inset-0 bg-[#e8dcc8]"
        style={{
          transform: `translateX(${translate})`,
          transition: animated ? `transform ${STEP_MS}ms ${WIPE_EASE}` : "none",
        }}
      >
        {/* Leading-edge shadow -- gives the panel a sense of physical
            thickness sliding over the page, instead of a flat color swap. */}
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/15 to-transparent" />

        <div
          className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
          style={{ opacity: labelVisible ? 1 : 0 }}
        >
          <div className="folder-tab font-caption border border-[#4a3d28]/20 bg-[#e8dcc8] px-6 py-2.5 text-[11px] tracking-[0.2em] text-[#4a3d28] uppercase shadow-sm">
            {label}
          </div>
        </div>
      </div>
    </div>
  );
}
