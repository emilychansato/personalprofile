import type { World } from "@/types";
import { WorldHero } from "@/components/worlds/WorldHero";
import { SpeakingStory } from "@/components/worlds/speaking/SpeakingStory";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { Reveal } from "@/public/animations/Reveal";

// The scroll-expansion hero (components/worlds/speaking/SpeakingVideoHero.tsx,
// built on components/ui/ScrollExpandMedia.tsx) was tried here and dropped —
// its handleScroll snaps the whole page to scrollY 0 whenever this section is
// in view and not yet "expanded", which only makes sense when that component
// owns the entire page's scroll (its original 21st.dev use case), not when
// it's one section among several. VideoPlayer just swaps the poster for the
// playing iframe in place, with no scroll or dialog behavior to fight.
export function SpeakingWorld({ world }: { world: World }) {
  return (
    <>
      <WorldHero world={world} />
      {world.video && (
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-6 sm:px-8">
            <Reveal>
              <span className="font-caption text-[11px] text-primary">{world.video.heading}</span>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="shadow-premium mt-8">
                <VideoPlayer youtubeId={world.video.youtubeId} title={world.video.title} />
              </div>
            </Reveal>
            {world.video.caption && (
              <Reveal delay={0.12}>
                <p className="mt-4 text-sm text-foreground-muted">{world.video.caption}</p>
              </Reveal>
            )}
          </div>
        </section>
      )}
      <SpeakingStory />
    </>
  );
}
