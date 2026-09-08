"use client";

import { Reveal } from "@/public/animations/Reveal";
import { ScrollStack, ScrollStackItem } from "@/components/ui/ScrollStack";
import { ProjectReel } from "@/components/worlds/creating/ProjectReel";
import { CreatingProjectCard } from "@/components/worlds/creating/CreatingProjectCard";

// Adapted from the Stitch "Creating World Archive" mockup's file-cabinet
// concept — folder tabs, overlapping asymmetric grid, hover-lift-and-dim —
// rebuilt in this site's own tokens/fonts rather than the mockup's palette.
// Card content (folder tab, media, description, stats, quote, links) lives
// in CreatingProjectCard.tsx now, shared with CreatingHero's hover preview
// -- see CreatingPrimitives.tsx for VisitSiteButton/InViewVideo/FolderTab/
// ScrollRevealMedia, which both of those import from directly.

export function CreatingArchive() {
  return (
    <section className="border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border-strong pb-4">
            <span className="font-caption text-[11px] text-primary">Loc: /Creating/Drawer_04</span>
            <span className="font-caption text-[10px] text-foreground-subtle">File count: 03, 03 confirmed</span>
          </div>
        </Reveal>
        <p className="font-caption mt-6 text-[10px] tracking-widest text-foreground-subtle uppercase">
          Scroll to pull each file from the drawer
        </p>
      </div>

      <ProjectReel className="mt-10" />

      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <ScrollStack className="mt-16">
          <ScrollStackItem recede={false}>
            <CreatingProjectCard slug="firstday" variant="archive" />
          </ScrollStackItem>
          <ScrollStackItem recede={false}>
            <CreatingProjectCard slug="mind-over-media" variant="archive" />
          </ScrollStackItem>
          <ScrollStackItem recede={false}>
            <CreatingProjectCard slug="karate-log" variant="archive" />
          </ScrollStackItem>
        </ScrollStack>
      </div>
    </section>
  );
}

export default CreatingArchive;
