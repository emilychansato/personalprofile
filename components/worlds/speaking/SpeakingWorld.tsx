import { ArrowUpRight } from "lucide-react";
import type { World } from "@/types";
import { momentsPreview } from "@/data/worlds";
import { WorldHero } from "@/components/worlds/WorldHero";
import { SpeakingStory } from "@/components/worlds/speaking/SpeakingStory";
import { SpeakingTakeaways } from "@/components/worlds/speaking/SpeakingTakeaways";
import { WorldPagerNav } from "@/components/worlds/WorldPagerNav";
import { MagneticLink } from "@/components/ui/MagneticLink";

// The scroll-expansion hero (components/worlds/speaking/SpeakingVideoHero.tsx,
// built on components/ui/ScrollExpandMedia.tsx) is disabled for now — swap
// the import/render below back to <SpeakingVideoHero video={world.video} />
// to re-enable it. Neither file was touched, so it's a one-line change.
//
// SpeakingWatch (the "Watch" section embedding the actual speech video) is
// disabled the same way, per Emily's explicit decision that she doesn't
// want the video itself visible on the site anymore. Not deleted, just
// unrendered here -- world.video's data and SpeakingWatch.tsx are both
// untouched, so re-enabling later is the same one-line swap as the hero
// above (`{world.video && <SpeakingWatch video={world.video} />}`).
export function SpeakingWorld({ world }: { world: World }) {
  return (
    <>
      <WorldHero world={world} />
      <SpeakingStory>
        {world.takeaways && <SpeakingTakeaways takeaways={world.takeaways} />}
      </SpeakingStory>

      {/* Speaking is now the last real published world before School
          (still a draft) in the Work/Creating/Karate/Speaking/School
          order, so it gets the same deliberate "visit Moments next" CTA
          Karate used to end on back when Karate held that position (see
          KarateDisciplineNote.tsx) -- a real destination instead of the
          generic pager (WorldPagerNav below) cycling into a draft page. */}
      <section className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-3xl px-6 sm:px-8">
          <MagneticLink
            href={`/${momentsPreview.slug}`}
            pull={0.15}
            className="font-caption group flex items-center justify-between bg-foreground px-8 py-4 text-[11px] tracking-widest text-background uppercase transition-[letter-spacing] duration-300 hover:tracking-[0.2em]"
          >
            Visit Moments next
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticLink>
        </div>
      </section>

      <WorldPagerNav currentSlug={world.slug} />
    </>
  );
}
