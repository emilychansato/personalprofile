"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// Adapted from React Bits' PixelTransition (a hover-triggered card-swap
// component) into a full-screen route-change wipe instead: a grid of tiles
// randomly flashes on to cover the outgoing page, then randomly flashes off
// to reveal the new one -- a genuinely different transition feel than the
// crossfades used everywhere else on the site. Doesn't fire on the very
// first page load (LoadingScreen already covers that moment); only on
// subsequent client-side navigations.
const GRID_COLS = 12;
const GRID_ROWS = 7;
const STEP_MS = 260;

export function PixelPageTransition() {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);
  const reducedMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(false);
  const cellsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (reducedMotion) {
      prevPathname.current = pathname;
      return;
    }
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;

    const cells = cellsRef.current;
    const total = cells.length;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    const shuffledIndices = () =>
      Array.from({ length: total }, (_, i) => i).sort(() => Math.random() - 0.5);

    setActive(true);
    shuffledIndices().forEach((idx, i) => {
      timeouts.push(
        setTimeout(() => {
          cells[idx]?.classList.remove("opacity-0");
          cells[idx]?.classList.add("opacity-100");
        }, (i / total) * STEP_MS)
      );
    });

    timeouts.push(
      setTimeout(() => {
        shuffledIndices().forEach((idx, i) => {
          timeouts.push(
            setTimeout(() => {
              cells[idx]?.classList.remove("opacity-100");
              cells[idx]?.classList.add("opacity-0");
            }, (i / total) * STEP_MS)
          );
        });
        timeouts.push(setTimeout(() => setActive(false), STEP_MS + 60));
      }, STEP_MS + 40)
    );

    return () => timeouts.forEach(clearTimeout);
  }, [pathname, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[190] grid"
      style={{
        gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)`,
        gridTemplateRows: `repeat(${GRID_ROWS}, 1fr)`,
        display: active ? "grid" : "none",
      }}
    >
      {Array.from({ length: GRID_COLS * GRID_ROWS }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            cellsRef.current[i] = el;
          }}
          className="bg-primary opacity-0 transition-opacity duration-100"
        />
      ))}
    </div>
  );
}
