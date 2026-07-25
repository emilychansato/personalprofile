import type { World } from "@/types";
import { WorldHero } from "@/components/worlds/WorldHero";
import { WorldRecord } from "@/components/worlds/WorldRecord";
import { WorldStory } from "@/components/worlds/WorldStory";
import { WorldTakeaways } from "@/components/worlds/WorldTakeaways";
import { WorldPagerNav } from "@/components/worlds/WorldPagerNav";
import { CreatingArchive } from "@/components/worlds/creating/CreatingArchive";

// Early scaffold — Record and Story are grounded in real, confirmed
// material; Deeper/timeline isn't written yet. The archive-drawer grid
// (CreatingArchive) replaces the old "still being written" stub with the
// one real, confirmed project (Mind Over Media) plus honest filing-pending
// stubs — not the full coming-soon stub anymore, since there's real content
// to show now.
export function CreatingWorld({ world }: { world: World }) {
  return (
    <>
      <WorldHero world={world} />
      {world.record && <WorldRecord record={world.record} />}
      {world.story && <WorldStory story={world.story} />}
      <CreatingArchive />
      {world.takeaways && <WorldTakeaways takeaways={world.takeaways} />}
      <WorldPagerNav currentSlug={world.slug} />
    </>
  );
}
