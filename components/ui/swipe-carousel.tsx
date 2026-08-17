"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type SwipeCard = {
  id: string;
  content: React.ReactNode;
};

// A real swipe -- native horizontal scroll-snap, not a simulated drag.
// Each card gets its own full-width "page" (so touch/trackpad swipe
// gestures work for free, no pointer-math to get wrong), and the card's
// own content controls its own max-width/aspect from inside that page,
// same as before. No tilt, no perspective, no z-depth -- just slide to
// slide.
export function SwipeCarousel({
  cards,
  className,
  showNavigation = true,
  showPagination = true,
  onSelectedChange,
}: {
  cards: SwipeCard[];
  className?: string;
  showNavigation?: boolean;
  showPagination?: boolean;
  onSelectedChange?: (index: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    const target = track?.children[index] as HTMLElement | undefined;
    target?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame: number | null = null;

    const onScroll = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const { scrollLeft, clientWidth, children } = track;
        // Cards center-snap now (not left-align), so "closest" has to compare
        // each card's own center against the viewport's center -- comparing
        // raw offsetLeft to scrollLeft (the old left-aligned math) was
        // permanently off by the side padding/gap, so this never detected
        // any card past the first as "active."
        const viewportCenter = scrollLeft + clientWidth / 2;
        let closest = 0;
        let closestDist = Infinity;
        Array.from(children).forEach((child, i) => {
          const el = child as HTMLElement;
          const childCenter = el.offsetLeft + el.offsetWidth / 2;
          const dist = Math.abs(childCenter - viewportCenter);
          if (dist < closestDist) {
            closestDist = dist;
            closest = i;
          }
        });
        setActive((prev) => {
          if (prev !== closest) onSelectedChange?.(closest);
          return closest;
        });
      });
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [onSelectedChange]);

  return (
    <div className={cn("relative", className)}>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-[14%] scroll-px-[14%] [-ms-overflow-style:none] [scrollbar-width:none] sm:px-[18%] sm:scroll-px-[18%] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((card, index) => (
          <div
            key={card.id}
            className={cn(
              "flex w-[72%] shrink-0 snap-center justify-center transition-[opacity,filter] duration-300 sm:w-[64%]",
              index === active ? "opacity-100" : "opacity-45 blur-[1px]"
            )}
          >
            {card.content}
          </div>
        ))}
      </div>

      {showNavigation && (
        <>
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scrollToIndex(active - 1)}
            disabled={active === 0}
            className="absolute top-1/2 left-0 z-10 -translate-y-1/2 border border-border-subtle bg-surface p-2 text-foreground-subtle transition-colors hover:border-primary hover:text-primary disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scrollToIndex(active + 1)}
            disabled={active === cards.length - 1}
            className="absolute top-1/2 right-0 z-10 -translate-y-1/2 border border-border-subtle bg-surface p-2 text-foreground-subtle transition-colors hover:border-primary hover:text-primary disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      )}

      {showPagination && (
        <div className="mt-6 flex items-center justify-center gap-2">
          {cards.map((card, index) => (
            <button
              key={card.id}
              type="button"
              aria-label={`Go to ${card.id}`}
              onClick={() => scrollToIndex(index)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                index === active ? "w-6 bg-primary" : "w-1.5 bg-border-strong"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default SwipeCarousel;
