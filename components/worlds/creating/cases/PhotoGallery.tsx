"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface GalleryPhoto {
  src: string;
  alt: string;
}

// Real product photography (Emily's own, dropped into public/worlds/creating)
// laid out as a hero cover shot plus a loose scatter of supporting photos --
// each one slightly rotated like snapshots pinned to a board, rather than a
// rigid uniform grid, matching the site's paper/archive language instead of
// a generic photo-gallery-component look. Click any photo to view it full
// size; same lightbox pattern (AnimatePresence overlay, Escape to close) as
// nothing else on the site yet, but consistent with how popovers elsewhere
// (DishwasherReveal, ArchivalFragments) are built.
const ROTATIONS = ["-rotate-2", "rotate-2", "-rotate-1", "rotate-1"];

export function PhotoGallery({
  hero,
  heroAspect = "aspect-[4/3]",
  photos,
}: {
  hero: GalleryPhoto;
  /** Tailwind aspect-ratio class matching the hero photo's own shape --
   * defaults to a landscape 4:3, but a portrait photo (like Mind Over
   * Media's cover scan) needs a taller box or object-cover crops deep into
   * the top and bottom instead of showing the whole image. */
  heroAspect?: string;
  photos: GalleryPhoto[];
}) {
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <div>
      <button
        type="button"
        onClick={() => setLightbox(hero)}
        className="block w-full cursor-zoom-in border border-border-subtle"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
        <img src={hero.src} alt={hero.alt} className={cn(heroAspect, "w-full object-cover")} />
      </button>

      <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setLightbox(photo)}
            className={cn(
              "group relative cursor-zoom-in border border-border-subtle bg-background-alt p-1.5 shadow-premium transition-transform duration-200 hover:z-10 hover:scale-105 hover:rotate-0",
              ROTATIONS[index % ROTATIONS.length]
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
            <img src={photo.src} alt={photo.alt} className="aspect-square w-full object-cover" />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-100 flex cursor-zoom-out items-center justify-center bg-foreground/90 p-6 sm:p-12"
          >
            <motion.img
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-full max-w-full object-contain shadow-premium-lg"
            />
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close"
              className="absolute top-6 right-6 text-background/80 hover:text-background"
            >
              <X className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default PhotoGallery;
