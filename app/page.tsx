import { readdirSync } from "fs";
import path from "path";
import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { WorldsPreview } from "@/components/sections/WorldsPreview";
import { ArchivalFragments } from "@/components/sections/ArchivalFragments";
import { WeeklyDispatch } from "@/components/sections/WeeklyDispatch";
import { Contact } from "@/components/sections/Contact";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

// Reads public/photos directly so the homepage teaser stays truthful as the
// archive grows — same source of truth the moments page itself reads from.
function getMomentsPhotoFiles(): string[] {
  const dir = path.join(process.cwd(), "public", "photos");
  return readdirSync(dir)
    .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort();
}

// Evenly spaced indices across the archive rather than the first N, so the
// hover trail isn't just whatever sorts first alphabetically.
function sampleEvenly<T>(items: T[], count: number): T[] {
  if (items.length <= count) return items;
  const step = items.length / count;
  return Array.from({ length: count }, (_, i) => items[Math.floor(i * step)]);
}

export default function Home() {
  const momentsPhotoFiles = getMomentsPhotoFiles();
  const momentsPhotoCount = momentsPhotoFiles.length;
  const momentsTrailPhotos = sampleEvenly(momentsPhotoFiles, 10).map((file) => `/photos/${file}`);

  return (
    <>
      <Hero />
      <Statement />
      <WorldsPreview momentsPhotoCount={momentsPhotoCount} momentsTrailPhotos={momentsTrailPhotos} />
      <ArchivalFragments />
      <WeeklyDispatch />
      <Contact />
    </>
  );
}
