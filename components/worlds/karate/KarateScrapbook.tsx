"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ArchivePhoto, ArchiveCategoryName } from "@/types/karate";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/utils";
import { labelFor, layoutPages, newestFirst, PAGE_H, PAGE_W } from "./scrapbookLayout";

// One book per category. Flat colours only, no gradients.
const BOOKS: { name: ArchiveCategoryName; cover: string; ink: string }[] = [
  { name: "International", cover: "#590d2a", ink: "#f3e5ab" },
  { name: "Competition", cover: "#1f2a44", ink: "#f3e5ab" },
  { name: "Behind the Mat", cover: "#2f3b2c", ink: "#f6efe2" },
  { name: "Beginnings", cover: "#c9a87c", ink: "#3a1420" },
];

const PAPER = "#f6efe2";

const QUERY = "(min-width: 768px)";
function useWide() {
  return useSyncExternalStore(
    (onChange) => {
      const m = window.matchMedia(QUERY);
      m.addEventListener("change", onChange);
      return () => m.removeEventListener("change", onChange);
    },
    () => window.matchMedia(QUERY).matches,
    () => true
  );
}

export function KarateScrapbook({
  categories,
  photos,
}: {
  categories: ArchiveCategoryName[];
  photos: ArchivePhoto[];
}) {
  const [active, setActive] = useState(categories[0]);
  const book = BOOKS.find((b) => b.name === active) ?? BOOKS[0];
  const inBook = useMemo(() => newestFirst(photos.filter((p) => p.category === active)), [photos, active]);

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-end gap-3 border-b-4 border-border-strong px-2" role="tablist">
        {BOOKS.map((b) => (
          <button
            key={b.name}
            role="tab"
            aria-selected={active === b.name}
            onClick={() => setActive(b.name)}
            style={{ background: b.cover, color: b.ink }}
            className={cn(
              "font-caption rounded-t-sm px-3 pt-5 pb-3 text-[10px] tracking-widest uppercase transition-transform",
              active === b.name ? "-translate-y-1 pt-8" : "opacity-75 hover:-translate-y-1 hover:opacity-100"
            )}
          >
            {b.name}
          </button>
        ))}
      </div>
      <Book key={active} book={book} photos={inBook} />
    </div>
  );
}

function Book({ book, photos }: { book: (typeof BOOKS)[number]; photos: ArchivePhoto[] }) {
  const wide = useWide();
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0); // page number on the left (wide) or shown (narrow); 0 is the cover
  const [turn, setTurn] = useState<{ to: number; dir: 1 | -1 } | null>(null);
  const [zoom, setZoom] = useState<number | null>(null);

  // Page 0 is the cover, then three or four photos to a page.
  const pages = useMemo(() => layoutPages(photos), [photos]);
  const pageCount = 1 + pages.length;
  const step = wide ? 2 : 1;
  // Wide: spreads start on odd page numbers, with the closed cover at -1.
  const first = wide ? -1 : 0;
  const here = wide ? (at % 2 === 0 ? at - 1 : at) : Math.max(at, 0);
  const last = wide ? (pageCount % 2 === 0 ? pageCount - 1 : pageCount - 2) : pageCount - 1;

  const go = (dir: 1 | -1) => {
    const to = here + dir * step;
    if (turn || to < first || to > last) return;
    if (reduce) setAt(to);
    else setTurn({ to, dir });
  };

  useEffect(() => {
    // Fetch the next photos early so a turned page is never blank.
    const next = pages.slice(Math.max(0, here + step - 1), here + step + 1).flat();
    next.forEach(({ index }) => {
      const img = new window.Image();
      img.src = `/_next/image?url=${encodeURIComponent(photos[index].src)}&w=640&q=75`;
    });
  }, [here, step, photos, pages]);

  const page = (n: number) => {
    if (n < 0 || n >= pageCount) return null;
    if (n === 0) {
      return (
        <div
          className="flex h-full flex-col items-center justify-center p-6 text-center"
          style={{ background: book.cover, color: book.ink }}
        >
          <div className="flex h-full w-full flex-col items-center justify-center border border-current p-4">
            <span className="font-caption text-[10px] tracking-widest uppercase">Karate scrapbook</span>
            <span className="font-serif mt-4 text-3xl italic">{book.name}</span>
            <span className="font-caption mt-6 text-[10px] tracking-widest uppercase">Tap to open</span>
          </div>
        </div>
      );
    }
    return (
      <div className="flex h-full flex-col items-center justify-center gap-1 p-2" style={{ background: PAPER }}>
        <div className="relative max-h-full w-full" style={{ aspectRatio: `${PAGE_W} / ${PAGE_H}` }}>
          {pages[n - 1].map(({ index, left, top, width, height, tilt }) => {
            const p = photos[index];
            const label = labelFor(p);
            return (
              <button
                key={p.id}
                type="button"
                aria-label={label ? `${p.alt}, ${label}` : p.alt}
                onClick={(e) => {
                  e.stopPropagation();
                  setZoom(index);
                }}
                className="absolute bg-white p-1 shadow-md transition-transform duration-300 hover:z-10 hover:scale-105"
                style={{
                  left: `${(left / PAGE_W) * 100}%`,
                  top: `${(top / PAGE_H) * 100}%`,
                  width: `${(width / PAGE_W) * 100}%`,
                  height: `${(height / PAGE_H) * 100}%`,
                  rotate: `${tilt}deg`,
                }}
              >
                <span className="relative block h-full w-full">
                  <Image src={p.src} alt="" fill sizes="(min-width: 768px) 420px, 90vw" className="object-contain" />
                </span>
                {label && (
                  <span className="font-serif absolute -bottom-1 left-1/2 max-w-[95%] -translate-x-1/2 truncate bg-white/95 px-2 text-[10px] whitespace-nowrap text-[#3a1420] italic">
                    {label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <span className="font-caption text-center text-[9px] text-[#817475]">{n}</span>
      </div>
    );
  };

  const half = wide ? "w-1/2" : "w-full";
  const forward = turn?.dir === 1;
  // What lies flat while a leaf is in the air.
  const leftPage = wide ? (turn && !forward ? turn.to : here) : null;
  const rightPage = wide ? (turn && forward ? turn.to + 1 : here + 1) : turn && forward ? turn.to : here;
  const closed = wide && here === -1 && !turn;

  return (
    <div
      tabIndex={0}
      aria-label={`${book.name} scrapbook. Use the arrow keys to turn pages.`}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="mt-10 outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div
        className="relative mx-auto h-[480px] max-w-[400px] transition-transform duration-500 md:h-[560px] md:max-w-[860px]"
        style={{ perspective: 2000, transform: closed ? "translateX(-25%)" : undefined }}
      >
        {wide && (
          <div className="absolute inset-y-0 left-0 w-1/2 cursor-pointer overflow-hidden shadow-xl" onClick={() => go(-1)}>
            {leftPage !== null && page(leftPage)}
          </div>
        )}
        <div
          className={cn("absolute inset-y-0 right-0 cursor-pointer overflow-hidden", half, rightPage < pageCount && "shadow-xl")}
          onClick={() => go(1)}
        >
          {page(rightPage)}
        </div>

        {turn && (
          <motion.div
            className={cn("absolute inset-y-0", half, wide && forward ? "right-0" : "left-0")}
            style={{ transformStyle: "preserve-3d", transformOrigin: wide && !forward ? "100% 50%" : "0% 50%" }}
            initial={{ rotateY: !wide && !forward ? -100 : 0 }}
            animate={{ rotateY: wide ? (forward ? -180 : 180) : forward ? -100 : 0 }}
            transition={{ duration: wide ? 0.7 : 0.45, ease: [0.45, 0, 0.25, 1] }}
            onAnimationComplete={() => {
              setAt(turn.to);
              setTurn(null);
            }}
          >
            <div className="absolute inset-0 overflow-hidden" style={{ backfaceVisibility: "hidden" }}>
              {page(wide ? (forward ? here + 1 : here) : forward ? here : turn.to)}
            </div>
            {wide && (
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", background: PAPER }}
              >
                {page(forward ? turn.to : turn.to + 1)}
              </div>
            )}
          </motion.div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-center gap-6">
        <button type="button" aria-label="Previous page" onClick={() => go(-1)} disabled={here <= first} className="p-2 text-primary disabled:opacity-25">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <span className="font-caption text-[10px] tracking-widest text-foreground-subtle uppercase">
          {photos.length} photos
        </span>
        <button type="button" aria-label="Next page" onClick={() => go(1)} disabled={here >= last} className="p-2 text-primary disabled:opacity-25">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {zoom !== null && (
        <Lightbox
          photos={photos.map((p) => ({ src: p.src, alt: p.alt, caption: labelFor(p) ?? p.subcategory }))}
          startIndex={zoom}
          onClose={() => setZoom(null)}
        />
      )}
    </div>
  );
}
