import type { World } from "@/types";
import { WorkHero } from "@/components/worlds/work/WorkHero";
import { WorkTimeline } from "@/components/worlds/work/WorkTimeline";
import { WorkLessons } from "@/components/worlds/work/WorkLessons";
import { WorldPagerNav } from "@/components/worlds/WorldPagerNav";

export function WorkWorld({ world }: { world: World }) {
  return (
    <>
      <WorkHero world={world} />
      <WorkTimeline />
      <WorkLessons />
      <WorldPagerNav currentSlug={world.slug} />
    </>
  );
}
