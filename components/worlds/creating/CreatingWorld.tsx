import type { World } from "@/types";
import { WorldHero } from "@/components/worlds/WorldHero";
import { CreatingStory } from "@/components/worlds/creating/CreatingStory";

export function CreatingWorld({ world }: { world: World }) {
  return (
    <>
      <WorldHero world={world} />
      <CreatingStory />
    </>
  );
}

export default CreatingWorld;
