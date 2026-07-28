"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";

export interface LightboxPhoto {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  photos: LightboxPhoto[];
  startIndex: number;
  onClose: () => void;
}

export function Lightbox({ photos, startIndex, onClose }: LightboxProps) {
  const [index, setIndex] = useState(startIndex);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % photos.length);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose, photos.length]);

  const photo = photos[index];
  if (!photo) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-100 flex items-center justify-center bg-foreground/90 p-4 sm:p-8"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={photo.caption ?? photo.alt}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center text-background/80 transition-colors hover:text-background"
        >
          <X className="h-5 w-5" />
        </button>

        {photos.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIndex((i) => (i - 1 + photos.length) % photos.length);
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-background/80 transition-colors hover:text-background sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIndex((i) => (i + 1) % photos.length);
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-background/80 transition-colors hover:text-background sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}

        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="flex max-h-[86vh] max-w-4xl flex-col items-center"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- placeholder photos are external picsum URLs, not project assets */}
          <img
            src={photo.src}
            alt={photo.alt}
            className="max-h-[76vh] w-auto max-w-full border border-background/10 object-contain"
          />
          <div className="mt-4 flex w-full items-center justify-between gap-3 text-background/70">
            {photo.caption && <p className="text-sm">{photo.caption}</p>}
            {/* Ref.01 (trial) — archive-number pagination, extending the same
                "Archive No." mono-caption vocabulary used elsewhere on the
                site instead of a generic "1 / 12" counter. Emily said she'll
                likely remove this after seeing it in place -- keep it easy
                to revert if so. */}
            {photos.length > 1 && (
              <p className="font-caption ml-auto shrink-0 text-[10px] tracking-widest text-background/60">
                {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </p>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
