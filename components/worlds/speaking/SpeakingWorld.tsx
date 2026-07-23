import type { World } from "@/types";
import { WorldHero } from "@/components/worlds/WorldHero";
import { WorldVideo } from "@/components/worlds/WorldVideo";
import { SpeakingStory } from "@/components/worlds/speaking/SpeakingStory";
import { WorldTakeaways } from "@/components/worlds/WorldTakeaways";
import { WorldPagerNav } from "@/components/worlds/WorldPagerNav";

// The scroll-expansion hero (components/worlds/speaking/SpeakingVideoHero.tsx,
// built on components/ui/ScrollExpandMedia.tsx) is disabled for now — swap
// the import/render below back to <SpeakingVideoHero video={world.video} />
// to re-enable it. Neither file was touched, so it's a one-line change.
export function SpeakingWorld({ world }: { world: World }) {
  return (
    <>
      <WorldHero world={world} />
      {world.video && <WorldVideo video={world.video} />}
      <SpeakingStory />
      {world.takeaways && <WorldTakeaways takeaways={world.takeaways} />}
      <WorldPagerNav currentSlug={world.slug} />
    </>
  );
}
