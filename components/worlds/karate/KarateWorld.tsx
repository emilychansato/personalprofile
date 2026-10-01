import type { World } from "@/types";
import { KarateHero } from "@/components/worlds/karate/KarateHero";
import { KarateEditingNote } from "@/components/worlds/karate/KarateEditingNote";
import { KarateStory } from "@/components/worlds/karate/KarateStory";
import { KarateJourney } from "@/components/worlds/karate/KarateJourney";
import { KarateArchive } from "@/components/worlds/karate/KarateArchive";
import { KarateDisciplineNote } from "@/components/worlds/karate/KarateDisciplineNote";
import { WorldTakeaways } from "@/components/worlds/WorldTakeaways";
import { WorldPagerNav } from "@/components/worlds/WorldPagerNav";

export function KarateWorld({ world }: { world: World }) {
  return (
    <>
      <KarateHero world={world} />
      <KarateEditingNote />
      {world.story && <KarateStory story={world.story} />}
      <KarateJourney />
      <KarateArchive />
      <KarateDisciplineNote world={world} />
      {world.takeaways && <WorldTakeaways takeaways={world.takeaways} />}
      <WorldPagerNav currentSlug={world.slug} />
    </>
  );
}
