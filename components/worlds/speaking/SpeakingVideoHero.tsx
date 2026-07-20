"use client";

import type { WorldVideo as WorldVideoData } from "@/types";
import ScrollExpandMedia from "@/components/ui/ScrollExpandMedia";
import { WorldVideo } from "@/components/worlds/WorldVideo";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// The scroll-driven expand/collapse is exactly the kind of motion
// prefers-reduced-motion exists for — reduced-motion visitors get the plain
// embed instead, same content, no hijacked scroll.
export function SpeakingVideoHero({ video }: { video: WorldVideoData }) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) return <WorldVideo video={video} />;

  return (
    <ScrollExpandMedia
      mediaType="video"
      mediaSrc={`https://www.youtube.com/embed/${video.youtubeId}`}
      bgImageSrc={`https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`}
      title="Oratory Speech"
      date="JABC Oratory & Presentation Skills Award"
      scrollToExpand="Scroll to watch"
    >
      <div className="mx-auto max-w-2xl text-center">
        {video.caption && <p className="text-lg leading-relaxed text-foreground-muted">{video.caption}</p>}
      </div>
    </ScrollExpandMedia>
  );
}
