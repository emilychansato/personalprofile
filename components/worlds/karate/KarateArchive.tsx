"use client";

import { useMemo, useState } from "react";
import { archivePhotos } from "@/data/karate";
import type { ArchiveCategoryName } from "@/types/karate";
import { Reveal } from "@/public/animations/Reveal";
import { Lightbox } from "@/components/ui/Lightbox";
import Masonry, { type MasonryItem } from "@/components/ui/Masonry";
import { cn } from "@/lib/utils";

const CATEGORIES: ArchiveCategoryName[] = ["Competition", "International", "Behind the Mat", "Beginnings"];

// Cycled per photo purely for masonry column-height variety — these are
// placeholder photos, not real aspect ratios worth deriving height from.
const HEIGHTS = [420, 300, 500, 360, 460, 320, 540, 380];

// Masonry absolutely-positions its items, so this section's wrapper needs an
// explicit height tall enough to contain whichever category is active — a
// single fixed height (tuned for Competition's photo count) meant Beginnings'
// much larger set overflowed it and the next section rendered on top of the
// tail end of the grid. Scaled per category by its actual photo count
// (derived from archivePhotos, not hardcoded, so it can't drift out of sync
// as photos are added) relative to Competition's.
const BASE_HEIGHTS = { mobile: 1300, sm: 820, lg: 640 };
const BASELINE_CATEGORY: ArchiveCategoryName = "Competition";

interface ArchiveMasonryItem extends MasonryItem {
  alt: string;
  caption?: string;
}

export function KarateArchive() {
  const [active, setActive] = useState<ArchiveCategoryName>("Competition");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const photos = useMemo(() => archivePhotos.filter((p) => p.category === active), [active]);
  const baselineCount = useMemo(
    () => archivePhotos.filter((p) => p.category === BASELINE_CATEGORY).length,
    []
  );

  const masonryItems: ArchiveMasonryItem[] = useMemo(
    () =>
      photos.map((photo, i) => ({
        id: photo.id,
        img: photo.src,
        height: HEIGHTS[i % HEIGHTS.length],
        alt: photo.alt,
        caption: photo.subcategory,
      })),
    [photos]
  );

  return (
    <section className="border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">Archive Reel 02 // Karate Files</span>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-3 max-w-md text-lg text-foreground sm:text-xl">
            A contact sheet from five years on the mat — competition, travel, and everything behind it.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-b border-border-strong pb-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={cn(
                  "font-caption text-[11px] transition-colors",
                  active === cat ? "text-primary" : "text-foreground-subtle hover:text-foreground"
                )}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </Reveal>

        <div
          className="relative mt-10 h-[var(--archive-h-mobile)] sm:h-[var(--archive-h-sm)] lg:h-[var(--archive-h-lg)]"
          style={
            {
              "--archive-h-mobile": `${Math.round((BASE_HEIGHTS.mobile * photos.length) / baselineCount)}px`,
              "--archive-h-sm": `${Math.round((BASE_HEIGHTS.sm * photos.length) / baselineCount)}px`,
              "--archive-h-lg": `${Math.round((BASE_HEIGHTS.lg * photos.length) / baselineCount)}px`,
            } as React.CSSProperties
          }
        >
          <Masonry
            key={active}
            items={masonryItems}
            animateFrom="bottom"
            duration={0.5}
            stagger={0.04}
            scaleOnHover
            hoverScale={0.96}
            blurToFocus
            desaturateOnScroll
            onItemClick={(_item, index) => setOpenIndex(index)}
          />
        </div>
      </div>

      {openIndex !== null && (
        <Lightbox
          key={`${active}-${openIndex}`}
          photos={photos.map((p) => ({ src: p.src, alt: p.alt, caption: p.subcategory }))}
          startIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}
