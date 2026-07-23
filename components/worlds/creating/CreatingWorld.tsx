import type { World } from "@/types";
import { WorldHero } from "@/components/worlds/WorldHero";
import { WorldRecord } from "@/components/worlds/WorldRecord";
import { WorldStory } from "@/components/worlds/WorldStory";
import { WorldTakeaways } from "@/components/worlds/WorldTakeaways";
import { WorldPagerNav } from "@/components/worlds/WorldPagerNav";

// Early scaffold — Record and Story are grounded in real, confirmed
// material; Deeper/timeline isn't written yet. Mirrors WorldTemplate's
// "still being written" messaging rather than the full coming-soon stub,
// since there's real content above it now.
export function CreatingWorld({ world }: { world: World }) {
  return (
    <>
      <WorldHero world={world} />
      {world.record && <WorldRecord record={world.record} />}
      {world.story && <WorldStory story={world.story} />}
      <section className="border-t border-border-subtle py-24 sm:py-32">
        <div className="mx-auto max-w-md px-6 text-center sm:px-8">
          <span className="font-caption text-[11px] text-primary">The rest of this chapter is still being written</span>
          <p className="mt-4 text-foreground-muted">The timeline is next — check back soon.</p>
        </div>
      </section>
      {world.takeaways && <WorldTakeaways takeaways={world.takeaways} />}
      <WorldPagerNav currentSlug={world.slug} />
    </>
  );
}
