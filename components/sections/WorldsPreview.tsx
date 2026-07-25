"use client";

import { Briefcase, GraduationCap, Lightbulb, Mic, Swords, type LucideIcon } from "lucide-react";
import { worlds } from "@/data/worlds";
import { Reveal } from "@/public/animations/Reveal";
import { ExpandingCards, type CardItem } from "@/components/ui/expanding-cards";
import { MomentsPreviewCard } from "@/components/sections/MomentsPreviewCard";
import { useUnlockGate } from "@/components/providers/UnlockProvider";

const WORLD_ICON: Record<string, LucideIcon> = {
  karate: Swords,
  work: Briefcase,
  school: GraduationCap,
  creating: Lightbulb,
  speaking: Mic,
};

// Real photography only — worlds without a real photo yet fall back to
// ExpandingCards' branded placeholder (noise + primary + serif initial)
// rather than unrelated stock photos standing in for Emily's own life.
const WORLD_PHOTO: Partial<Record<string, string>> = {
  karate: "/worlds/karate-podium.jpg",
  speaking: "/worlds/speaking/team-stage.jpg",
};

// Same names/summaries as before — only the card shell and interaction
// changed. Draft worlds keep their "coming soon" signal, just folded into
// the description since this card layout has no separate status tab.
const cardItems: CardItem[] = worlds.map((world) => {
  const Icon = WORLD_ICON[world.slug];
  const isDraft = world.status === "draft";
  return {
    id: world.slug,
    number: world.number,
    label: world.label,
    title: world.title,
    kicker: world.kicker,
    description: isDraft ? `Coming soon — ${world.summary}` : world.summary,
    imgSrc: WORLD_PHOTO[world.slug],
    icon: <Icon size={24} />,
    linkHref: `/worlds/${world.slug}`,
  };
});

interface WorldsPreviewProps {
  momentsPhotoCount: number;
  momentsTrailPhotos: string[];
}

export function WorldsPreview({ momentsPhotoCount, momentsTrailPhotos }: WorldsPreviewProps) {
  const { isUnlocked, requestUnlock } = useUnlockGate();

  return (
    <section id="worlds" className="overflow-hidden py-28 sm:py-36">
      {/* "MY WORLDS INDEX" — flanking hairlines, per the Stitch mockup's
          Dossier Index heading. No subheading; the panels speak for themselves. */}
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-6">
            <span className="h-px flex-grow bg-border-strong" />
            <h2 className="font-caption text-center text-xs tracking-[0.4em] text-foreground-muted uppercase">
              My Worlds Index
            </h2>
            <span className="h-px flex-grow bg-border-strong" />
          </div>
        </Reveal>
      </div>

      {/* Wider than the reading column above — these are meant to dominate the section. */}
      <div className="mx-auto flex max-w-6xl justify-center px-6 sm:px-8">
        <ExpandingCards
          items={cardItems}
          defaultActiveIndex={0}
          className="mt-12"
          onItemLinkClick={isUnlocked ? undefined : (item) => requestUnlock(item.linkHref)}
        />
      </div>

      {/* The sixth world — Moments doesn't fit the ExpandingCards shell (it's
          an archive, not a chapter), so it gets its own launching card
          instead. A centered hairline plus real breathing room marks this as
          its own deliberate beat, rather than a crowded afterthought stacked
          right under the panels. */}
      <div className="mx-auto mt-12 flex max-w-6xl justify-center px-6 sm:mt-14 sm:px-8">
        <Reveal delay={0.1}>
          <div className="h-px w-16 bg-border-strong sm:w-24" />
        </Reveal>
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-6 sm:mt-16 sm:px-8">
        <Reveal delay={0.15}>
          <MomentsPreviewCard
            photoCount={momentsPhotoCount}
            trailPhotos={momentsTrailPhotos}
            onNavigate={isUnlocked ? undefined : () => requestUnlock("/moments")}
          />
        </Reveal>
      </div>
    </section>
  );
}
