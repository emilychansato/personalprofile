import type { World } from "@/types";
import { WorldHero } from "@/components/worlds/WorldHero";
import { KarateRecord } from "@/components/worlds/karate/KarateRecord";
import { KarateStory } from "@/components/worlds/karate/KarateStory";
import { KarateJourney } from "@/components/worlds/karate/KarateJourney";
import { KarateArchive } from "@/components/worlds/karate/KarateArchive";
import { KarateClosing } from "@/components/worlds/karate/KarateClosing";
import { WorldTakeaways } from "@/components/worlds/WorldTakeaways";
import { WorldPagerNav } from "@/components/worlds/WorldPagerNav";

export function KarateWorld({ world }: { world: World }) {
  return (
    <>
      <WorldHero world={world} />
      <KarateRecord />
      {world.story && <KarateStory story={world.story} />}
      <KarateJourney />
      <KarateArchive />
      <KarateClosing />
      {world.takeaways && <WorldTakeaways takeaways={world.takeaways} />}
      <WorldPagerNav currentSlug={world.slug} />
    </>
  );
}
