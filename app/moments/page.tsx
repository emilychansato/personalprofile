import { readFileSync } from "fs";
import type { Metadata } from "next";
import exifr from "exifr";
import { profile } from "@/data/profile";
import { momentsPreview } from "@/data/worlds";
import { Reveal } from "@/public/animations/Reveal";
import { MomentsGallery } from "@/components/sections/MomentsGallery";
import type { DomeImage } from "@/components/ui/DomeGallery";
import { listPhotoFiles, absolutePhotoPath, captionFromFilename } from "@/lib/photos";

export const metadata: Metadata = {
  title: momentsPreview.label,
  description: momentsPreview.summary,
};

// "Month Year", e.g. "June 2025" — fallback caption for photos Emily hasn't
// deliberately named yet. Pulled from EXIF capture date where the file still
// has it (some of the originally-HEIC photos lost their EXIF block during
// conversion, so this is best-effort, not guaranteed per photo).
async function getExifCaption(absolutePath: string): Promise<string | undefined> {
  try {
    // exifr's own path-reading branch depends on dynamically requiring `fs`/
    // `zlib`, which fails silently under Next's server bundling ("Couldn't
    // load fs") — reading the buffer ourselves (we already have `fs` here)
    // sidesteps that entirely.
    const buffer = readFileSync(absolutePath);
    const data = await exifr.parse(buffer, ["DateTimeOriginal", "CreateDate"]);
    const date: Date | undefined = data?.DateTimeOriginal ?? data?.CreateDate;
    if (!date) return undefined;
    return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  } catch {
    return undefined;
  }
}

// Reads public/photos directly at build/request time, so dropping new photos
// in that folder is the entire "add a photo" workflow — no data file to
// maintain. A deliberately-named file (e.g. "kimbap during sunset
// overlooking Seoul .jpg") becomes its own caption; camera-default names
// (IMG_1234.jpg) fall back to the EXIF capture date instead.
async function getPhotos(): Promise<DomeImage[]> {
  const files = listPhotoFiles();

  return Promise.all(
    files.map(async (file, i) => {
      const namedCaption = captionFromFilename(file);
      const caption = namedCaption ?? (await getExifCaption(absolutePhotoPath(file)));
      const alt = namedCaption
        ? namedCaption
        : caption
          ? `A moment from ${caption}`
          : `A moment from Emily's archive, ${i + 1} of ${files.length}`;
      return {
        src: `/photos/${file}`,
        alt,
        caption,
      };
    })
  );
}

const currentlyEnjoying = [
  "discovering new cucumber recipes",
  "learning After Effects (all the motion on this website is made with it!)",
  "aquatic sports (my first love)",
  "finding music that becomes the soundtrack to a season",
];

export default async function MomentsPage() {
  const photos = await getPhotos();

  return (
    <section className="relative overflow-hidden pt-32 pb-28 sm:pt-40 sm:pb-36">
      <span
        aria-hidden
        className="font-serif pointer-events-none absolute -top-6 right-0 select-none text-[9rem] leading-none text-primary/[0.06] italic sm:text-[13rem] lg:text-[16rem]"
      >
        {momentsPreview.label}
      </span>

      <div className="relative mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <div className="chip font-caption rotate-[-2deg] text-[11px]">
            <span className="mr-2 font-semibold">{momentsPreview.number}</span>
            {momentsPreview.kicker}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="font-serif mt-8 text-4xl leading-[1.05] font-semibold text-foreground italic sm:text-5xl">
            The small joys in my life.
          </h1>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-3 text-lg text-foreground-muted">The moments in between everything else.</p>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground-muted">
            Somewhere between school, karate, work, and projects are the things that don&apos;t really belong
            anywhere else. A camera roll full of tiny moments, things I&apos;ve been enjoying lately, and little
            reminders that life is made up of more than achievements.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 border-t border-border-subtle pt-8">
            <span className="font-caption text-[10px] tracking-widest text-primary uppercase">
              Currently enjoying...
            </span>
            <ul className="mt-4 space-y-2.5">
              {currentlyEnjoying.map((item) => (
                <li key={item} className="flex items-baseline gap-3 text-sm text-foreground-muted">
                  <span aria-hidden className="text-primary">
                    —
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <div className="relative mt-20 w-full px-2 sm:mt-24 sm:px-4">
          <MomentsGallery images={photos} />
          <p className="font-caption mt-6 text-center text-[10px] tracking-widest text-foreground-subtle uppercase">
            {photos.length} moments, and counting — {profile.firstName}&apos;s archive, volume I
          </p>
        </div>
      </Reveal>
    </section>
  );
}
