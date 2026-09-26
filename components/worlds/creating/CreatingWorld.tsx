import type { World } from "@/types";
import { WorldPagerNav } from "@/components/worlds/WorldPagerNav";
import { CreatingHero } from "@/components/worlds/creating/CreatingHero";
import { CreatingStory } from "@/components/worlds/creating/CreatingStory";
import { CreatingArchive } from "@/components/worlds/creating/CreatingArchive";
import { CreatingTakeaways } from "@/components/worlds/creating/CreatingTakeaways";

// Was built on the generic WorldHero/WorldStory/WorldTakeaways template --
// the fallback meant for Worlds without real material yet (currently just
// School). Creating has three fully confirmed, photographed projects, so a
// vogue-critic pass flagged that mismatch as the page's single biggest gap:
// Karate and Speaking each got a bespoke hero/story/close, Creating only got
// one for its middle section (CreatingArchive). These three components
// extend that same archive/drawer visual language up through the rest of
// the page instead.
export function CreatingWorld({ world }: { world: World }) {
  return (
    <>
      <CreatingHero world={world} />
      <CreatingStory />
      <CreatingArchive />
      {world.takeaways && <CreatingTakeaways takeaways={world.takeaways} />}
      <WorldPagerNav currentSlug={world.slug} />
    </>
  );
}
