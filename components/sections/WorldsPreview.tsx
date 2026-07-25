"use client";

import { worlds } from "@/data/worlds";
import { Reveal } from "@/public/animations/Reveal";
import { ExpandingCards, type CardItem } from "@/components/ui/expanding-cards";
import { MomentsPreviewCard } from "@/components/sections/MomentsPreviewCard";
import { useUnlockGate } from "@/components/providers/UnlockProvider";

// Real photography only — worlds without a real photo yet simply have no
// photo inset, matching the mockup's folders (none of which use a fake
// stand-in image).
const WORLD_PHOTO: Partial<Record<string, string>> = {
  karate: "/worlds/karate-podium.jpg",
  speaking: "/worlds/speaking/team-stage.jpg",
};

// Exact per-folder colors lifted from the Stitch mockup's hex values
// (references/stitch-home-v1/layout.html), matched by world identity rather
// than position — Karate keeps its tan folder, Creating keeps its black
// one, etc. Deliberately literal hex, not the site's adapted tokens, per
// explicit request to match the mockup exactly, colors included.
const WORLD_THEME: Record<
  string,
  {
    panel: string;
    tabText: string;
    spine: string;
    spineText: string;
    eyebrow: string;
    title: string;
    paragraph: string;
    link: string;
  }
> = {
  karate: {
    panel: "bg-[#f2e7c3]",
    tabText: "text-[#4a473b]/80",
    spine: "bg-[#e8dbb0]",
    spineText: "text-[#4a473b]/70",
    eyebrow: "text-[#5e1224]",
    title: "text-[#1b1c1c]",
    paragraph: "text-[#4a473b]",
    link: "text-[#5e1224]",
  },
  speaking: {
    panel: "bg-[#e4e2e1]",
    tabText: "text-white",
    spine: "bg-[#dcd9d9]",
    spineText: "text-[#4a473b]/70",
    eyebrow: "text-[#9a4150]",
    title: "text-[#1b1c1c]",
    paragraph: "text-[#4a473b]",
    link: "text-[#5e1224]",
  },
  work: {
    panel: "bg-[#d5c4ad]",
    tabText: "text-[#4a473b]/80",
    spine: "bg-[#c8b7a0]",
    spineText: "text-[#4a473b]/80",
    eyebrow: "text-[#504534]",
    title: "text-[#1b1c1c]",
    paragraph: "text-[#4a473b]",
    link: "text-[#5e1224]",
  },
  creating: {
    // Deep warm espresso brown instead of the mockup's flat black — still
    // reads as the moody, moodier folder, but the warm undertone actually
    // sits with the tan/cream family instead of clashing against it.
    panel: "bg-[#3a2a18]",
    tabText: "text-white/60",
    spine: "bg-[#2a1e11]",
    spineText: "text-white/40",
    eyebrow: "text-[#d4c78f]",
    title: "text-[#fcf9f8]",
    paragraph: "text-[#fcf9f8]/70",
    link: "text-[#d4c78f]",
  },
  school: {
    panel: "bg-[#fcf9f2]",
    tabText: "text-[#4a473b]/80",
    spine: "bg-[#f5f1e6]",
    spineText: "text-[#4a473b]/70",
    eyebrow: "text-[#5e1224]",
    title: "text-[#1b1c1c]",
    paragraph: "text-[#4a473b]",
    link: "text-[#5e1224]",
  },
};

// speaking's folder tab is the one exception that's burgundy instead of
// matching the panel color, per the mockup.
const TAB_BG_OVERRIDE: Partial<Record<string, string>> = {
  speaking: "bg-[#5e1224]",
};

// Same names/summaries as before — only the card shell and interaction
// changed. Draft worlds keep their "coming soon" signal, just folded into
// the description since this card layout has no separate status tab.
const cardItems: CardItem[] = worlds.map((world) => {
  const isDraft = world.status === "draft";
  const theme = WORLD_THEME[world.slug];
  return {
    id: world.slug,
    number: world.number,
    label: world.label,
    title: world.title,
    kicker: world.kicker,
    description: isDraft ? `Coming soon — ${world.summary}` : world.summary,
    imgSrc: WORLD_PHOTO[world.slug],
    linkHref: `/worlds/${world.slug}`,
    theme: {
      panel: theme.panel,
      tab: TAB_BG_OVERRIDE[world.slug] ?? theme.panel,
      tabText: theme.tabText,
      spine: theme.spine,
      spineText: theme.spineText,
      eyebrow: theme.eyebrow,
      title: theme.title,
      paragraph: theme.paragraph,
      link: theme.link,
    },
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
