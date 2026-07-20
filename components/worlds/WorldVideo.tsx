import type { WorldVideo as WorldVideoData } from "@/types";
import { Reveal } from "@/public/animations/Reveal";

export function WorldVideo({ video }: { video: WorldVideoData }) {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">{video.heading}</span>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="shadow-premium mt-8 aspect-video w-full overflow-hidden border border-border-subtle bg-background-alt">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
              title={video.title}
              className="h-full w-full"
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </Reveal>

        {video.caption && (
          <Reveal delay={0.12}>
            <p className="mt-4 text-sm text-foreground-muted">{video.caption}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
