import type { World } from "@/types";
import { WorldHero } from "@/components/worlds/WorldHero";
import { WorldRecord } from "@/components/worlds/WorldRecord";

// Early scaffold — Record is grounded in real data (the Prosper Vancouver
// award), Story and Deeper aren't written yet. Mirrors WorldTemplate's
// "still being written" messaging rather than the full coming-soon stub,
// since there's real content above it now.
export function CreatingWorld({ world }: { world: World }) {
  return (
    <>
      <WorldHero world={world} />
      {world.record && <WorldRecord record={world.record} />}
      <section className="border-t border-border-subtle py-24 sm:py-32">
        <div className="mx-auto max-w-md px-6 text-center sm:px-8">
          <span className="font-caption text-[11px] text-primary">The rest of this chapter is still being written</span>
          <p className="mt-4 text-foreground-muted">Story and timeline are next — check back soon.</p>
        </div>
      </section>
    </>
  );
}
