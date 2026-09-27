import type { World } from "@/types";
import { WorkHero } from "@/components/worlds/work/WorkHero";
import { WorkTimeline } from "@/components/worlds/work/WorkTimeline";
import { WorkStory } from "@/components/worlds/work/WorkStory";
import { WorkLessons } from "@/components/worlds/work/WorkLessons";
import { WorkReceipt } from "@/components/worlds/work/WorkReceipt";
import { WorldPagerNav } from "@/components/worlds/WorldPagerNav";

export function WorkWorld({ world }: { world: World }) {
  return (
    <>
      <WorkHero world={world} />
      <WorkTimeline />
      <WorkStory />
      <WorkLessons />
      <WorkReceipt />
      <WorldPagerNav currentSlug={world.slug} />
    </>
  );
}
