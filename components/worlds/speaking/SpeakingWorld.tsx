import type { World } from "@/types";
import { WorldHero } from "@/components/worlds/WorldHero";
import { SpeakingStory } from "@/components/worlds/speaking/SpeakingStory";
import { SpeakingTakeaways } from "@/components/worlds/speaking/SpeakingTakeaways";
import { WorldPagerNav } from "@/components/worlds/WorldPagerNav";

// The scroll-expansion hero (components/worlds/speaking/SpeakingVideoHero.tsx,
// built on components/ui/ScrollExpandMedia.tsx) is disabled for now — swap
// the import/render below back to <SpeakingVideoHero video={world.video} />
// to re-enable it. Neither file was touched, so it's a one-line change.
//
// SpeakingWatch (the "Watch" section embedding the actual speech video) is
// disabled the same way, per Emily's explicit decision that she doesn't
// want the video itself visible on the site anymore. Not deleted, just
// unrendered here -- world.video's data and SpeakingWatch.tsx are both
// untouched, so re-enabling later is the same one-line swap as the hero
// above (`{world.video && <SpeakingWatch video={world.video} />}`).
export function SpeakingWorld({ world }: { world: World }) {
  return (
    <>
      <WorldHero world={world} />
      <SpeakingStory>
        {world.takeaways && <SpeakingTakeaways takeaways={world.takeaways} />}
      </SpeakingStory>
      <WorldPagerNav currentSlug={world.slug} />
    </>
  );
}
