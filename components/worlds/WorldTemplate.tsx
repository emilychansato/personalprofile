import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { World } from "@/types";
import { WorldHero } from "@/components/worlds/WorldHero";
import { WorldRecord } from "@/components/worlds/WorldRecord";
import { WorldStory } from "@/components/worlds/WorldStory";
import { WorldDeeper } from "@/components/worlds/WorldDeeper";
import { WorldVideo } from "@/components/worlds/WorldVideo";
import { WorldTakeaways } from "@/components/worlds/WorldTakeaways";
import { WorldPagerNav } from "@/components/worlds/WorldPagerNav";

export function WorldTemplate({ world }: { world: World }) {
  if (world.status === "draft") {
    return (
      <>
        <WorldHero world={world} />
        {/* Ref.38 — a translucent/frosted "story in progress" panel instead
            of a bare lock icon/wall. No real background photo exists yet for
            a draft World, so this frosts over the same ghost-watermark
            treatment WorldHero already renders above -- kept subtle, not
            heavy glassmorphism. */}
        <section className="border-t border-border-subtle py-24 sm:py-32">
          <div className="mx-auto max-w-md px-6 sm:px-8">
            <div className="glass relative overflow-hidden border border-border-subtle p-10 text-center shadow-premium">
              <span className="font-caption text-[11px] text-primary">Story in progress</span>
              <p className="mt-4 text-foreground-muted">
                {world.label} is next on the archive — check back soon for the full story.
              </p>
              <Link
                href="/"
                className="link-underline mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to the archive
              </Link>
            </div>
          </div>
        </section>
        <WorldPagerNav currentSlug={world.slug} />
      </>
    );
  }

  return (
    <>
      <WorldHero world={world} />
      {world.record && <WorldRecord record={world.record} />}
      {world.video && <WorldVideo video={world.video} />}
      {world.story && <WorldStory story={world.story} />}
      {world.deeper && <WorldDeeper deeper={world.deeper} />}
      {world.takeaways && <WorldTakeaways takeaways={world.takeaways} />}
      <WorldPagerNav currentSlug={world.slug} />
    </>
  );
}
