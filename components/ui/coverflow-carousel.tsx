"use client";

import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type CoverflowCard = {
  id: string;
  // Each card keeps its own natural shape (a vertical training-log
  // screenshot, a wide video capture, a 4:3 placeholder) rather than being
  // forced into a uniform square — so nothing gets cropped to fit the deck.
  widthClassName: string;
  content: React.ReactNode;
};

// Classic iTunes-style coverflow: a row of tilted 3D cards, dragged or
// scrolled through, with the active one snapping to face-on center. Built
// from scratch for this project (no external carousel dependency) since the
// tilt/perspective math is the entire point of the effect. Cards render
// arbitrary rich content (not just an image) so the existing detailed
// project write-ups can live inside the deck itself.
export function CoverflowCarousel({
  cards,
  className,
  showNavigation = true,
  showPagination = true,
  onSelectedChange,
}: {
  cards: CoverflowCard[];
  className?: string;
  showNavigation?: boolean;
  showPagination?: boolean;
  onSelectedChange?: (index: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  // "position" is a continuous float — 1.35 means "35% of the way from
  // card 1 to card 2" — so drag can move the deck smoothly instead of
  // jumping card-to-card.
  const [position, setPosition] = useState(0);
  const [selected, setSelected] = useState(0);
  const dragState = useRef<{ startX: number; startPosition: number } | null>(null);
  const draggedRef = useRef(false);

  const clamp = (value: number) => Math.min(Math.max(value, 0), cards.length - 1);

  const settle = (target: number) => {
    const next = clamp(Math.round(target));
    setPosition(next);
    setSelected(next);
    onSelectedChange?.(next);
  };

  const goTo = (index: number) => settle(index);
  const goPrev = () => goTo(selected - 1);
  const goNext = () => goTo(selected + 1);

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture(e.pointerId);
    draggedRef.current = false;
    dragState.current = { startX: e.clientX, startPosition: position };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragState.current || !trackRef.current) return;
    const width = trackRef.current.offsetWidth || 1;
    const deltaX = e.clientX - dragState.current.startX;
    if (Math.abs(deltaX) > 4) draggedRef.current = true;
    // A full card-width drag advances exactly one card.
    const deltaSlides = -(deltaX / (width * 0.35));
    setPosition(clamp(dragState.current.startPosition + deltaSlides));
  };

  const onPointerUp = () => {
    if (!dragState.current) return;
    dragState.current = null;
    settle(position);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") goPrev();
    if (e.key === "ArrowRight") goNext();
  };

  const layout = useMemo(
    () =>
      cards.map((card, index) => {
        const offset = index - position;
        const abs = Math.abs(offset);
        const isActive = Math.round(position) === index;

        return {
          card,
          index,
          isActive,
          style: {
            zIndex: 100 - Math.round(abs * 10),
            transform: [
              `translateX(${offset * 78}%)`,
              `translateZ(${-abs * 220}px)`,
              `rotateY(${Math.max(-52, Math.min(52, -offset * 52))}deg)`,
              `scale(${Math.max(0.58, 1 - abs * 0.2)})`,
            ].join(" "),
            opacity: abs > 3 ? 0 : 1,
            pointerEvents: abs > 3 ? "none" : "auto",
          } as React.CSSProperties,
        };
      }),
    [cards, position]
  );

  return (
    <div className={cn("relative select-none", className)}>
      <div
        ref={trackRef}
        role="listbox"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onKeyDown={onKeyDown}
        style={{ perspective: 1600 }}
        className="relative flex h-[480px] cursor-grab items-center justify-center touch-pan-y outline-none active:cursor-grabbing sm:h-[560px]"
      >
        {layout.map(({ card, index, isActive, style }) => (
          <div
            key={card.id}
            role="option"
            aria-selected={isActive}
            aria-label={card.id}
            onClick={(e) => {
              // A click that ended a drag shouldn't also re-select — only
              // treat genuine taps/clicks as "bring this card to center."
              if (draggedRef.current) return;
              if (!isActive) goTo(index);
            }}
            style={style}
            className={cn(
              "absolute top-1/2 left-1/2 max-h-[440px] -translate-x-1/2 -translate-y-1/2 overflow-hidden border bg-background-alt shadow-premium-lg transition-transform duration-500 ease-out sm:max-h-[520px]",
              card.widthClassName,
              isActive ? "border-primary" : "cursor-pointer border-border-subtle"
            )}
          >
            <div className={cn("h-full overflow-y-auto", !isActive && "pointer-events-none")}>{card.content}</div>
            {!isActive && <div aria-hidden className="absolute inset-0 bg-background/35" />}
          </div>
        ))}
      </div>

      {showNavigation && (
        <>
          <button
            type="button"
            aria-label="Previous"
            onClick={goPrev}
            disabled={selected === 0}
            className="absolute top-1/2 left-0 z-20 -translate-y-1/2 border border-border-subtle bg-surface p-2 text-foreground-subtle transition-colors hover:border-primary hover:text-primary disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={goNext}
            disabled={selected === cards.length - 1}
            className="absolute top-1/2 right-0 z-20 -translate-y-1/2 border border-border-subtle bg-surface p-2 text-foreground-subtle transition-colors hover:border-primary hover:text-primary disabled:opacity-30"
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
              onClick={() => goTo(index)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                index === selected ? "w-6 bg-primary" : "w-1.5 bg-border-strong"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default CoverflowCarousel;
