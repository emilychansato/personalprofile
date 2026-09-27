"use client";

import { useRouter } from "next/navigation";
import { worlds } from "@/data/worlds";
import { Reveal } from "@/public/animations/Reveal";
import { ExpandingCards, type CardItem } from "@/components/ui/expanding-cards";
import { MomentsPreviewCard } from "@/components/sections/MomentsPreviewCard";
import { useUnlockGate } from "@/components/providers/UnlockProvider";
import { isWorldLocked } from "@/lib/access";
import { Text3DFlip } from "@/components/ui/Text3DFlip";
import { DishwasherReveal } from "@/components/worlds/work/DishwasherReveal";

// Real photography only — worlds without a real photo yet simply have no
// photo inset, matching the mockup's folders (none of which use a fake
// stand-in image). Desktop-only now: the mobile card layout doesn't have
// room for it without reintroducing the clipping/awkward-space issues that
// got this pulled once already.
const WORLD_PHOTO: Partial<Record<string, string>> = {
  karate: "/worlds/karate-podium.jpg",
  speaking: "/worlds/speaking/team-stage.jpg",
};

// Soft neutral-warm palette — light pink, beige, light brown, taupe, and a
// warm off-white — chosen after several rounds of side-by-side comparison
// (see the palette-comparison artifacts from that session). Deliberately
// one coordinated family rather than five unrelated hues, per explicit
// request ("too many colors will make the entire website look
// uncoordinated"), and deliberately no burgundy/coral/mustard.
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
    panel: "bg-[#f2d9dd]",
    tabText: "text-[#5c2a34]/80",
    spine: "bg-[#e0bcc2]",
    spineText: "text-[#5c2a34]/70",
    eyebrow: "text-[#7a3a46]",
    title: "text-[#5c2a34]",
    paragraph: "text-[#5c2a34]/80",
    link: "text-[#7a3a46]",
  },
  speaking: {
    panel: "bg-[#e8dcc8]",
    tabText: "text-[#4a3d28]/80",
    spine: "bg-[#d6c6ac]",
    spineText: "text-[#4a3d28]/70",
    eyebrow: "text-[#6e5a3c]",
    title: "text-[#4a3d28]",
    paragraph: "text-[#4a3d28]/80",
    link: "text-[#6e5a3c]",
  },
  work: {
    panel: "bg-[#c9a789]",
    tabText: "text-[#3c2818]/80",
    spine: "bg-[#b3906f]",
    spineText: "text-[#3c2818]/80",
    eyebrow: "text-[#5c3d24]",
    title: "text-[#3c2818]",
    paragraph: "text-[#3c2818]/80",
    link: "text-[#5c3d24]",
  },
  creating: {
    // Taupe — the deepest/anchor tone in this palette, standing in for the
    // mockup's black without introducing an unrelated hue.
    panel: "bg-[#8a7566]",
    tabText: "text-white/70",
    spine: "bg-[#6e5c50]",
    spineText: "text-white/50",
    eyebrow: "text-[#e0d4c6]",
    title: "text-[#f3ece4]",
    paragraph: "text-[#f3ece4]/80",
    link: "text-[#e0d4c6]",
  },
  school: {
    panel: "bg-[#dcd0c4]",
    tabText: "text-[#3f3628]/80",
    spine: "bg-[#c7b9a8]",
    spineText: "text-[#3f3628]/70",
    eyebrow: "text-[#5c4e3c]",
    title: "text-[#3f3628]",
    paragraph: "text-[#3f3628]/80",
    link: "text-[#5c4e3c]",
  },
};

// Same names/summaries as before — only the card shell and interaction
// changed. Draft worlds write their own "coming soon" signal directly into
// their summary (see School's in data/worlds.ts) instead of having one
// prefixed on here -- prefixing used to double it up into "Coming soon:
// Coming soon." once School's summary started saying that itself.
// Work's summary opens with "First job at 13 (dishwasher)." -- wraps just
// that lead-in in DishwasherReveal so hovering it flashes a photo card,
// instead of turning the whole sentence into a link.
function workDescription(summary: string) {
  const marker = "First job at 13 (dishwasher).";
  const rest = summary.slice(marker.length);
  return (
    <>
      <DishwasherReveal imageSrc="/worlds/work/IMG_3180.jpg" imageAlt="In chef whites at Ancora Ambleside, August 2022">
        {marker}
      </DishwasherReveal>
      {rest}
    </>
  );
}

const cardItems: CardItem[] = worlds.map((world) => {
  const theme = WORLD_THEME[world.slug];
  return {
    id: world.slug,
    number: world.number,
    label: world.label,
    title: world.title,
    kicker: world.kicker,
    description: world.slug === "work" ? workDescription(world.summary) : world.summary,
    imgSrc: WORLD_PHOTO[world.slug],
    linkHref: `/worlds/${world.slug}`,
    theme: {
      panel: theme.panel,
      tab: theme.panel,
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
  const router = useRouter();

  return (
    <section id="worlds" className="overflow-hidden py-28 sm:py-36">
      {/* "MY WORLDS INDEX" — flanking hairlines, per the Stitch mockup's
          Dossier Index heading. No subheading; the panels speak for themselves. */}
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-6">
            <span className="h-px flex-grow bg-border-strong" />
            <h2 className="font-caption text-center text-xs tracking-[0.4em] text-foreground-muted uppercase">
              <Text3DFlip text="My Worlds Index" loop staggerDuration={0.09} />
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
          // ExpandingCards prevents the link's default navigation any time a
          // handler is passed at all (see its own onClick), so an unlocked
          // world has to be navigated manually here rather than just
          // letting the click fall through to the <a> -- that default
          // already got cancelled by the time this runs.
          onItemLinkClick={(item) => {
            const slug = item.linkHref.replace(/^\/worlds\//, "");
            if (isWorldLocked(slug) && !isUnlocked) {
              requestUnlock(item.linkHref);
            } else {
              router.push(item.linkHref);
            }
          }}
        />
      </div>

      {/* The sixth world — Moments doesn't fit the ExpandingCards shell (it's
          an archive, not a chapter), so it gets its own launching card
          instead. Moments is the one section that isn't a chapter of work
          the way the five worlds above are -- it's the personal/off-duty
          side, so it gets its own heading in the same flanking-hairline +
          Text3DFlip language as "My Worlds Index" above, instead of just
          falling under that heading's information architecture with only a
          plain divider to separate it. */}
      <div className="mx-auto mt-20 max-w-6xl px-6 sm:mt-28 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-6">
            <span className="h-px flex-grow bg-border-strong" />
            <h2 className="font-caption text-center text-xs tracking-[0.4em] text-foreground-muted uppercase">
              <Text3DFlip text="Get To Know Me" loop staggerDuration={0.09} />
            </h2>
            <span className="h-px flex-grow bg-border-strong" />
          </div>
        </Reveal>
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-6 sm:mt-16 sm:px-8">
        <Reveal delay={0.15}>
          {/* No unlock gate on Moments -- it's accessible without the
              passcode, so onNavigate is never needed here. */}
          <MomentsPreviewCard photoCount={momentsPhotoCount} trailPhotos={momentsTrailPhotos} />
        </Reveal>
      </div>
    </section>
  );
}
