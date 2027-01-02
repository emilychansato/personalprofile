"use client";

import { archivePhotos } from "@/data/karate";
import type { ArchiveCategoryName } from "@/types/karate";
import { Reveal } from "@/public/animations/Reveal";
import { BlurText } from "@/components/ui/BlurText";
import { KarateScrapbook } from "@/components/worlds/karate/KarateScrapbook";

const CATEGORIES: ArchiveCategoryName[] = ["International", "Competition", "Behind the Mat", "Beginnings"];

export function KarateArchive() {
  return (
    <section className="border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">Archive Reel 02 // Karate Files</span>
        </Reveal>
        <BlurText
          text="Four scrapbooks from ten years on the mat, competition, travel, and everything behind it."
          className="mt-3 max-w-md text-lg text-foreground sm:text-xl"
        />

        <KarateScrapbook categories={CATEGORIES} photos={archivePhotos} />
      </div>
    </section>
  );
}
