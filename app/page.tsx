import { Hero } from "@/components/sections/Hero";
import { DotHero } from "@/components/sections/DotHero";
import { Statement } from "@/components/sections/Statement";
import { WorldsMarquee } from "@/components/sections/WorldsMarquee";
import { WorldsPreview } from "@/components/sections/WorldsPreview";
import { ArchivalFragments } from "@/components/sections/ArchivalFragments";
import { WeeklyDispatch } from "@/components/sections/WeeklyDispatch";
import { Contact } from "@/components/sections/Contact";
import { VisitorMap } from "@/components/sections/VisitorMap";
import { listPhotoFiles, photoHref } from "@/lib/photos";

// The visitor map is stored, not deleted: set this to true to bring it back.
// Its component, API routes and saved pins are all left as they were.
const SHOW_VISITOR_MAP = false;

// Set to false to bring back the folder-and-lanyard hero.
const USE_DOT_HERO = true;

// Evenly spaced indices across the archive rather than the first N, so the
// hover trail isn't just whatever sorts first alphabetically.
function sampleEvenly<T>(items: T[], count: number): T[] {
  if (items.length <= count) return items;
  const step = items.length / count;
  return Array.from({ length: count }, (_, i) => items[Math.floor(i * step)]);
}

export default function Home() {
  const momentsPhotoFiles = listPhotoFiles();
  const momentsPhotoCount = momentsPhotoFiles.length;
  const momentsTrailPhotos = sampleEvenly(momentsPhotoFiles, 10).map(photoHref);

  return (
    <>
      {USE_DOT_HERO ? <DotHero /> : <Hero />}
      <Statement />
      <WorldsMarquee />
      <WorldsPreview momentsPhotoCount={momentsPhotoCount} momentsTrailPhotos={momentsTrailPhotos} />
      <ArchivalFragments />
      <WeeklyDispatch />
      <Contact />
      {SHOW_VISITOR_MAP && <VisitorMap />}
    </>
  );
}
