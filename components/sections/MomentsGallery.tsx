"use client";

import dynamic from "next/dynamic";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { DomeImage } from "@/components/ui/DomeGallery";

const DomeGallery = dynamic(() => import("@/components/ui/DomeGallery"), {
  ssr: false,
  loading: () => <StaticGrid images={[]} placeholder />,
});

// A plain scrollable grid — used both as the dome's loading state and as the
// permanent reduced-motion fallback. No transitions, no drag, nothing that
// reads as "motion"; the photos are just there, full color, immediately.
function StaticGrid({ images, placeholder = false }: { images: DomeImage[]; placeholder?: boolean }) {
  if (placeholder) {
    return <div className="grid h-[70vh] min-h-[480px] place-items-center text-sm text-foreground-subtle">Loading the archive…</div>;
  }
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {images.map((img, i) => (
        // eslint-disable-next-line @next/next/no-img-element -- large local gallery set, plain img keeps this a simple static fallback
        <img
          key={img.src}
          src={img.thumb ?? img.src}
          alt={img.alt || `Moment ${i + 1}`}
          loading="lazy"
          decoding="async"
          className="aspect-square w-full border border-border-subtle object-cover"
        />
      ))}
    </div>
  );
}

export function MomentsGallery({ images }: { images: DomeImage[] }) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <StaticGrid images={images} />;
  }

  return (
    <div className="relative h-[80vh] min-h-[560px] max-h-[820px] w-full">
      <DomeGallery images={images} grayscaleTiles={false} />
    </div>
  );
}
