import type { World } from "@/types";
import { KarateHero } from "@/components/worlds/karate/KarateHero";
import { KarateEditingNote } from "@/components/worlds/karate/KarateEditingNote";
import { KarateStory } from "@/components/worlds/karate/KarateStory";
import { KarateJourney } from "@/components/worlds/karate/KarateJourney";
import { KarateArchive } from "@/components/worlds/karate/KarateArchive";
import { KarateDisciplineNote } from "@/components/worlds/karate/KarateDisciplineNote";
import { WorldPagerNav } from "@/components/worlds/WorldPagerNav";

// No WorldTakeaways here (unlike every other world) -- KarateDisciplineNote's
// "10 Years of Competing" section already covers this ground (best
// friendships, individual-vs-team sports) and doubles as the id="takeaways"
// anchor the hero's "skip to takeaways" pill points to, so the generic
// takeaways block would just repeat it. world.takeaways itself is left
// untouched in data/worlds.ts in case this ever needs to come back.
export function KarateWorld({ world }: { world: World }) {
  return (
    <>
      <KarateHero world={world} />
      <KarateEditingNote />
      {world.story && <KarateStory story={world.story} />}
      <KarateJourney />
      <KarateArchive />
      <KarateDisciplineNote world={world} />
      <WorldPagerNav currentSlug={world.slug} />
    </>
  );
}
