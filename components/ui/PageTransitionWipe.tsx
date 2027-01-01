"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { worlds, momentsPreview } from "@/data/worlds";
import { notifyPageRevealed } from "@/lib/pageTransition";
import { WorldStamp, worldForPath } from "@/components/ui/WorldStamp";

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
// Longer on the way into a world, so the postmark can be seen.
const STAMP_HOLD_MS = 900;

// Always mounted (never returns null) so the CSS transition has a real
// previous value to animate from -- an element that mounts already at its
// final transform can't "transition in" on its very first frame.
type Phase = "parked" | "covering" | "revealed";

function labelForPath(pathname: string): string {
  if (pathname === "/") return "00 Home";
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
  const router = useRouter();
  const prevPathname = useRef(pathname);
  const reducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState<Phase>("parked");
  const [animated, setAnimated] = useState(false);
  const [label, setLabel] = useState(() => labelForPath(pathname));
  const [stampPath, setStampPath] = useState<string | null>(null);
  // True once a click has already started the cover, so the pathname-change
  // effect below knows not to restart it from scratch.
  const coveredByClick = useRef(false);

  const nextLabel = useMemo(() => labelForPath(pathname), [pathname]);

  // Intercept internal link clicks and start covering the screen BEFORE
  // Next.js actually swaps the route, instead of reacting to the pathname
  // change after the new page has already committed. Reacting after the
  // fact (even with useLayoutEffect) wasn't enough -- App Router's Suspense
  // boundary for {children} can resolve and paint in its own commit before
  // this always-mounted sibling component's effect catches up, especially
  // on prefetched sidebar-rail links, which showed the destination page for
  // a frame before the cover slid over it. Covering first and only then
  // navigating guarantees the swap always happens hidden behind the panel.
  useLayoutEffect(() => {
    if (reducedMotion) return;

    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      event.preventDefault();
      coveredByClick.current = true;
      setStampPath(url.pathname);
      setAnimated(true);
      setPhase("covering");

      window.setTimeout(() => {
        router.push(url.pathname + url.search + url.hash);
      }, STEP_MS);
    }

    // Bubble phase (no `capture`), not the capture phase -- this used to run
    // BEFORE a link's own onClick could react (e.g. RailLink's locked-World
    // links call e.preventDefault() + requestUnlock() to show the unlock
    // prompt instead of navigating). Running in capture meant this handler
    // always won the race: it called preventDefault() and scheduled its own
    // router.push() regardless, so a locked "Dive deeper" link opened the
    // unlock modal AND got covered+redirected by this wipe at the same time,
    // landing on "/" (hence the frozen "Emily Chan-Sato" label -- that's
    // home's label) instead of showing the unlock prompt. Bubble phase lets
    // the link's own handler run first; the defaultPrevented check above
    // then correctly skips anything that already chose to intercept itself.
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [reducedMotion, router]);

  useLayoutEffect(() => {
    if (reducedMotion) {
      // No wipe ever plays here, so nothing else will signal "revealed" for
      // this navigation -- fire it directly, skipping the very first mount
      // (prevPathname already equals pathname then, same guard as below).
      if (prevPathname.current !== pathname) notifyPageRevealed();
      prevPathname.current = pathname;
      return;
    }
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;

    const holdMs = worldForPath(pathname) ? STAMP_HOLD_MS : HOLD_MS;
    const wasCoveredByClick = coveredByClick.current;
    coveredByClick.current = false;

    // history.scrollRestoration is set to 'manual' in app/layout.tsx (so a
    // full page reload doesn't restore the old scroll position), but that
    // only runs once on document load -- it does nothing for client-side
    // route changes like this. Without an explicit reset here, navigating
    // from partway down Speaking to Creating landed partway down Creating
    // too, at whatever scrollY the old page happened to be at. The panel is
    // already fully covering the screen at this point (either just-clicked,
    // or the fallback's own "covering" phase about to start), so the jump
    // to the top happens hidden behind it.
    window.scrollTo(0, 0);

    if (wasCoveredByClick) {
      // The panel is already fully covering the screen (the click handler
      // above finished that slide before calling router.push) -- just swap
      // the label immediately and hold briefly before revealing.
      setLabel(nextLabel);
      const revealTimeout = setTimeout(() => {
        setPhase("revealed");
        notifyPageRevealed();
      }, holdMs);
      const parkTimeout = setTimeout(() => {
        setAnimated(false);
        setPhase("parked");
      }, holdMs + STEP_MS);
      return () => {
        clearTimeout(revealTimeout);
        clearTimeout(parkTimeout);
      };
    }

    // Fallback for navigations we didn't intercept (browser back/forward,
    // programmatic router.push elsewhere) -- original reactive sequence.
    setAnimated(true);
    setPhase("covering");
    setStampPath(pathname);
    const labelTimeout = setTimeout(() => setLabel(nextLabel), STEP_MS * 0.85);
    const revealTimeout = setTimeout(() => {
      setPhase("revealed");
      notifyPageRevealed();
    }, STEP_MS + holdMs);
    const parkTimeout = setTimeout(() => {
      setAnimated(false);
      setPhase("parked");
    }, STEP_MS * 2 + holdMs);

    return () => {
      clearTimeout(labelTimeout);
      clearTimeout(revealTimeout);
      clearTimeout(parkTimeout);
    };
  }, [pathname, nextLabel, reducedMotion]);

  if (reducedMotion) return null;

  const translate = phase === "covering" ? "0%" : phase === "revealed" ? "100%" : "-100%";
  const labelVisible = phase === "covering";
  const stamp = stampPath ? worldForPath(stampPath) : undefined;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[190] overflow-hidden">
      <div
        className="absolute inset-0 bg-[#e8dcc8]"
        style={{
          transform: `translateX(${translate})`,
          transition: animated ? `transform ${STEP_MS}ms ${WIPE_EASE}` : "none",
        }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
          style={{ opacity: labelVisible || (stamp && phase === "revealed") ? 1 : 0 }}
        >
          {stamp ? (
            <WorldStamp key={stamp.slug} world={stamp} />
          ) : (
          <div className="folder-tab font-caption border border-[#4a3d28]/20 bg-[#e8dcc8] px-6 py-2.5 text-[11px] tracking-[0.2em] text-[#4a3d28] uppercase shadow-sm">
            {label}
          </div>
          )}
        </div>
      </div>
    </div>
  );
}
