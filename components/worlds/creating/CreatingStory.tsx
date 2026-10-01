import { Reveal } from "@/public/animations/Reveal";

// Creating had no Story section at all before this -- data/worlds.ts
// deliberately left `story` unset ("Story and Deeper stay unwritten until
// there's real material for them"). There's real material now: three
// confirmed, photographed projects. The lead line is Emily's own words,
// reused verbatim from KarateLogCase.tsx rather than inventing new personal
// narrative -- it already states the exact throughline (this site's build
// is what taught her to code, and karate was the first thing she pointed
// that at) that ties all three Creating projects together.
const PHOTOS = [
  { src: "/worlds/creating/firstday-cover.jpg", alt: "FirstDay, cover", caption: "FirstDay", rotate: "-rotate-3" },
  {
    src: "/worlds/creating/4D78E0C1-4CCE-444A-B6A1-469382182891.jpeg",
    alt: "Mind Over Media, cover art",
    caption: "Mind Over Media",
    rotate: "rotate-2",
  },
  { src: "/worlds/creating/karateos-cover.jpg", alt: "Karate Log, cover", caption: "Karate Log", rotate: "-rotate-1" },
];

export function CreatingStory() {
  return (
    <section className="pt-36 pb-24 sm:pt-48 sm:pb-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">What Ties These Together</span>
        </Reveal>

        <Reveal delay={0.06}>
          <p className="mt-8 text-lg leading-relaxed text-foreground sm:text-xl">
            Building this website is what got me teaching myself to code, and karate was the first place I
            pointed that new skill. Not two passions forced together for the sake of it, just two things I
            already cared about finally landing on the same page. FirstDay and Mind Over Media came from
            programs that handed me a team and a brief; Karate Log is the one I built entirely on my own, for
            people who actually use it every week.
          </p>
        </Reveal>

        {/* Vogue-critic flagged the page's lack of rhythm -- every section sat
            centered at the same max-w-3xl width. These polaroids bleed past
            the paragraph's column edges (negative margins wider than the
            section's own px-6/px-8 gutter) instead of sitting centered and
            contained underneath it.

            A second vogue-critic pass flagged that all three ran at
            thumbnail scale (~130-160px), the smallest images anywhere in
            the Creating flow, on the one page meant to sell all three
            projects at a glance. FirstDay (the flagship "Live" project) now
            runs large, full supporting-column width; Mind Over Media and
            Karate Log stay polaroid-scale beside it, same rotate/caption
            treatment as before. */}
        <div className="-mx-4 mt-14 flex flex-col items-center gap-8 sm:-mx-10 sm:flex-row sm:items-end sm:justify-center sm:gap-6">
          <Reveal delay={0.1} y={20} className="w-56 sm:w-[19rem]">
            <div className={`polaroid-frame w-full ${PHOTOS[0].rotate}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
              <img
                src={PHOTOS[0].src}
                alt={PHOTOS[0].alt}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
              <p className="font-caption mt-2 text-center text-[10px] text-foreground-subtle uppercase">{PHOTOS[0].caption}</p>
            </div>
          </Reveal>

          <div className="flex gap-6 sm:flex-col sm:gap-8">
            {PHOTOS.slice(1).map((photo, index) => (
              <Reveal key={photo.src} delay={0.18 + index * 0.08} y={20}>
                <div className={`polaroid-frame w-28 sm:w-32 ${photo.rotate}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
                  <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
                  <p className="font-caption mt-2 text-center text-[9px] text-foreground-subtle uppercase">{photo.caption}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
