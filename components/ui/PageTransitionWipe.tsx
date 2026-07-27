"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// A single manila panel slides across to cover the outgoing page, then
// slides onward to reveal the new one -- like a folder sliding shut and
// open again, matching the site's own archive/folder motif instead of an
// unrelated visual gimmick. Same easing curve as LoadingScreen's clip-path
// wipe, so the two moments ("entering the archive," "moving between
// folders") share one motion signature. Doesn't fire on the very first
// page load (LoadingScreen already covers that); only subsequent
// client-side navigations.
const WIPE_EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
const STEP_MS = 500;

// Always mounted (never returns null) so the CSS transition has a real
// previous value to animate from -- an element that mounts already at its
// final transform can't "transition in" on its very first frame.
type Phase = "parked" | "covering" | "revealed";

export function PageTransitionWipe() {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);
  const reducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState<Phase>("parked");
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      prevPathname.current = pathname;
      return;
    }
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;

    setAnimated(true);
    setPhase("covering");
    const revealTimeout = setTimeout(() => setPhase("revealed"), STEP_MS);
    const parkTimeout = setTimeout(() => {
      setAnimated(false);
      setPhase("parked");
    }, STEP_MS * 2);

    return () => {
      clearTimeout(revealTimeout);
      clearTimeout(parkTimeout);
    };
  }, [pathname, reducedMotion]);

  if (reducedMotion) return null;

  const translate = phase === "covering" ? "0%" : phase === "revealed" ? "100%" : "-100%";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[190] overflow-hidden">
      <div
        className="absolute inset-0 bg-[#e8dcc8]"
        style={{
          transform: `translateX(${translate})`,
          transition: animated ? `transform ${STEP_MS}ms ${WIPE_EASE}` : "none",
        }}
      />
    </div>
  );
}
