import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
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
        <section className="border-t border-border-subtle py-24 sm:py-32">
          <div className="mx-auto max-w-md px-6 text-center sm:px-8">
            <span className="font-caption text-[11px] text-primary">This chapter is being written</span>
            <p className="mt-4 text-foreground-muted">
              {world.label} is next on the archive. Check back soon for the full story.
            </p>
            {/* A dead-end "back to the archive" was the only way out --
                since this chapter genuinely isn't written yet, pointing
                straight at Moments (an already-full, published world)
                gives visitors somewhere real to go instead of just
                bouncing back where they came from. */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <Link
                href="/"
                className="link-underline inline-flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to the archive
              </Link>
              <Link
                href="/moments"
                className="link-underline inline-flex items-center gap-2 text-sm font-medium text-foreground"
              >
                Go to Moments
                <ArrowRight className="h-4 w-4" />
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
