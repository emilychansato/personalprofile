"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface VideoPlayerProps {
  youtubeId: string;
  title: string;
  /** Defaults to the video's own YouTube thumbnail. */
  posterSrc?: string;
  className?: string;
}

// Click the poster and it becomes the playing video in the same spot — no
// modal, no scale-up, just a poster-to-iframe swap in place.
export function VideoPlayer({ youtubeId, title, posterSrc, className }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const poster = posterSrc ?? `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;

  if (isPlaying) {
    return (
      <div className={cn("aspect-video w-full overflow-hidden border border-border-subtle bg-background-alt", className)}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
          title={title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label={`Play video: ${title}`}
      className={cn("group relative aspect-video w-full overflow-hidden border border-border-subtle bg-background-alt", className)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- remote YouTube thumbnail, not a local static asset */}
      <img src={poster} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-foreground/20 transition-colors duration-300 group-hover:bg-foreground/10" />
      <span className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center border border-primary-foreground/60 bg-primary/90 transition-colors duration-300 group-hover:bg-primary sm:h-20 sm:w-20">
        <Play className="h-6 w-6 fill-primary-foreground text-primary-foreground sm:h-7 sm:w-7" />
      </span>
    </button>
  );
}

export default VideoPlayer;
