import { readFileSync } from "fs";
import type { Metadata } from "next";
import exifr from "exifr";
import { profile } from "@/data/profile";
import { momentsPreview } from "@/data/worlds";
import { Reveal } from "@/public/animations/Reveal";
import { BlurText } from "@/components/ui/BlurText";
import { MomentsGallery } from "@/components/sections/MomentsGallery";
import type { DomeImage } from "@/components/ui/DomeGallery";
import { listPhotoFiles, absolutePhotoPath, captionFromFilename, photoHref } from "@/lib/photos";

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
        src: photoHref(file),
        alt,
        caption,
      };
    })
  );
}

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
            The moments in between everything else.
          </h1>
        </Reveal>

        <BlurText
          text="Somewhere between school, karate, work, and projects are the things that don't really belong anywhere else. A camera roll full of tiny moments, things I've been enjoying lately, and little reminders that life is made up of more than achievements."
          className="mt-6 max-w-xl text-base leading-relaxed text-foreground-muted"
        />
      </div>

      {/* Ref.19 (trial) — one full-bleed, uncropped vertical image inside a
          thick manila-folder frame, tried here as an alternative to the
          cropped grid tiles below. Emily may remove this after seeing it in
          place -- easy to lift back out if so. */}
      {photos[0] && (
        <Reveal delay={0.12}>
          <div className="relative mx-auto mt-16 max-w-md px-6 sm:mt-20 sm:px-8">
            <div className="bg-manila p-3 pb-8 shadow-premium-lg sm:p-4 sm:pb-10">
              <span className="font-caption block px-1 pb-2 text-[9px] tracking-widest text-[#4a3d28] uppercase">
                Featured frame — uncropped
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element -- uncropped trial frame, object-contain (not object-cover like the grid below) */}
              <img
                src={photos[0].src}
                alt={photos[0].alt}
                className="max-h-[70vh] w-full bg-background object-contain"
              />
            </div>
          </div>
        </Reveal>
      )}

      <Reveal delay={0.15}>
        <div className="relative mt-20 w-full px-2 sm:mt-24 sm:px-4">
          <p className="font-caption mb-4 text-center text-[10px] tracking-widest text-foreground-subtle uppercase">
            Click a photo for details
          </p>
          <MomentsGallery images={photos} />
          <p className="font-caption mt-6 text-center text-[10px] tracking-widest text-foreground-subtle uppercase">
            {photos.length} moments, and counting — {profile.firstName}&apos;s archive, volume I
          </p>
        </div>
      </Reveal>
    </section>
  );
}
