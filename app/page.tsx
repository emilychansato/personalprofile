import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { WorldsMarquee } from "@/components/sections/WorldsMarquee";
import { WorldsPreview } from "@/components/sections/WorldsPreview";
import { ArchivalFragments } from "@/components/sections/ArchivalFragments";
import { WeeklyDispatch } from "@/components/sections/WeeklyDispatch";
import { Contact } from "@/components/sections/Contact";
import { listPhotoFiles, photoHref } from "@/lib/photos";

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
  // A different offset/count than the Moments trail above -- same source
  // photos, different sample, so the two trails don't show identical sets.
  const corkboardTrailPhotos = sampleEvenly(momentsPhotoFiles.slice().reverse(), 8).map(photoHref);

  return (
    <>
      <Hero />
      <Statement />
      <WorldsMarquee />
      <WorldsPreview momentsPhotoCount={momentsPhotoCount} momentsTrailPhotos={momentsTrailPhotos} />
      <ArchivalFragments trailPhotos={corkboardTrailPhotos} />
      <WeeklyDispatch />
      <Contact />
    </>
  );
}
