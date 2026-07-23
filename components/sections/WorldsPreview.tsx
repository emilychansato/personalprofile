"use client";

import Link from "next/link";
import { Briefcase, GraduationCap, Lightbulb, Mic, Swords, type LucideIcon } from "lucide-react";
import { worlds, momentsPreview } from "@/data/worlds";
import { Reveal } from "@/public/animations/Reveal";
import { ExpandingCards, type CardItem } from "@/components/ui/expanding-cards";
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
    title: world.label,
    description: isDraft ? `Coming soon — ${world.summary}` : world.summary,
    imgSrc: WORLD_PHOTO[world.slug],
    icon: <Icon size={24} />,
    linkHref: `/worlds/${world.slug}`,
  };
});

export function WorldsPreview() {
  const { isUnlocked, requestUnlock } = useUnlockGate();

  return (
    <section id="worlds" className="overflow-hidden py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">My Worlds</span>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-3 max-w-md text-lg text-foreground sm:text-xl">
            Six worlds, one person. Start wherever pulls you in.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <Link
            href="/moments"
            className="link-underline font-caption mt-4 inline-block text-[10px] text-foreground-subtle transition-colors hover:text-primary"
          >
            {momentsPreview.kicker} {momentsPreview.summary}
          </Link>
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
    </section>
  );
}
