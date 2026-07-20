"use client";

import Link from "next/link";
import { Briefcase, GraduationCap, Lightbulb, Mic, Swords, type LucideIcon } from "lucide-react";
import { worlds, momentsPreview } from "@/data/worlds";
import { Reveal } from "@/public/animations/Reveal";
import { ExpandingCards, type CardItem } from "@/components/ui/expanding-cards";

const WORLD_ICON: Record<string, LucideIcon> = {
  karate: Swords,
  work: Briefcase,
  school: GraduationCap,
  creating: Lightbulb,
  speaking: Mic,
};

// Stock placeholders — swap for real photography later. Left in full color
// (not baked-in grayscale) since ExpandingCards does its own grayscale/color
// reveal on hover via CSS.
const WORLD_PHOTO: Record<string, string> = {
  karate: "/worlds/karate-podium.jpg",
  work: "https://picsum.photos/seed/world-work/800/900",
  school: "https://picsum.photos/seed/world-school/800/900",
  creating: "https://picsum.photos/seed/world-creating/800/900",
  speaking: "https://picsum.photos/seed/world-speaking/800/900",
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
        <ExpandingCards items={cardItems} defaultActiveIndex={0} className="mt-12" />
      </div>
    </section>
  );
}
