import type { WorldVideo } from "@/types";
import { Reveal } from "@/public/animations/Reveal";

// Adapted from Emily's Stitch mockup's "Watch the performance" section — kept
// the dark full-bleed treatment and framed video, dropped the big "Watch"
// heading entirely (her words: it duplicated the small "Watch" label
// video.heading already provides, right above it).
export function SpeakingWatch({ video }: { video: WorldVideo }) {
  return (
    <section className="bg-foreground py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <Reveal>
            <span className="font-caption text-[11px] text-background/50">{video.heading}</span>
          </Reveal>
          {video.caption && (
            <Reveal delay={0.12}>
              <p className="max-w-xs text-sm leading-relaxed text-background/60 sm:text-right">{video.caption}</p>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-8 border border-background/15 bg-background/5 p-3 sm:p-6">
            <div className="aspect-video w-full overflow-hidden bg-black">
              <iframe
                // modestbranding/rel trim as much of YouTube's own chrome as
                // their embed API allows: rel=0 keeps end-of-video suggestions
                // limited to this same channel (YouTube no longer lets embeds
                // suppress suggested videos entirely), and iv_load_policy hides
                // annotation overlays. A bare link back to YouTube itself can't
                // be fully removed, that's a YouTube ToS requirement, not
                // something this markup controls, but this minimizes it.
                // fs=0 plus dropping allowFullScreen removes YouTube's fullscreen
                // button entirely -- this plays inline in its own frame only,
                // same "just showcase it" treatment as the Creating page's videos.
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?modestbranding=1&rel=0&iv_load_policy=3&fs=0`}
                title={video.title}
                className="h-full w-full"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              />
            </div>
            <div className="mt-5 flex items-center justify-between px-1">
              <span className="font-caption text-[10px] text-background/50 uppercase">{video.title}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
