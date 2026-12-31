import { VisitSiteButton, InViewVideo, FolderTab, ScrollRevealMedia } from "@/components/worlds/creating/CreatingPrimitives";
import { ReadFullCaseButton } from "@/components/worlds/creating/ReadFullCaseButton";

export type CreatingProjectSlug = "homeroom" | "firstday" | "mind-over-media" | "karate-log";

// The exact card content CreatingArchive's scroll-stack already shows,
// pulled out so CreatingHero's hover/click preview can show the identical
// card rather than a second, drifting copy of the same text. `variant`
// controls only the media wrapper: "archive" keeps the scroll-linked
// clipPath reveal (meaningful there, tied to the card's own scroll
// position in the main stack); "preview" swaps in a plain media wrapper,
// since a card mounting inside an accordion at the top of the page has no
// stable scroll relationship for that effect to key off of.
function Media({
  variant,
  className,
  children,
}: {
  variant: "archive" | "preview";
  className: string;
  children: React.ReactNode;
}) {
  if (variant === "archive") {
    return <ScrollRevealMedia className={className}>{children}</ScrollRevealMedia>;
  }
  return <div className={className}>{children}</div>;
}

export function CreatingProjectCard({
  slug,
  variant = "archive",
}: {
  slug: CreatingProjectSlug;
  variant?: "archive" | "preview";
}) {
  if (slug === "homeroom") {
    return (
      <>
        <FolderTab label="P-01: Homeroom" rotate="-rotate-1" />
        <div className="mt-4 flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
          <div>
            <h3 className="font-serif text-2xl text-foreground sm:text-3xl">Homeroom</h3>
            <div className="mt-2 h-1 w-14 bg-primary" />
            <p className="font-caption mt-2 text-[10px] text-foreground-subtle">Personal project, a web app</p>
          </div>
          <span className="font-caption text-[10px] text-primary">Live</span>
        </div>

        <Media variant={variant} className="mt-6 aspect-video w-full border border-border-subtle">
          <InViewVideo
            src="/worlds/creating/homeroom.mp4"
            poster="/worlds/creating/homeroom-poster.jpg"
            viewerControls
            className="h-full w-full object-cover"
          />
        </Media>

        <p className="mt-6 text-lg leading-relaxed text-foreground">
          One page for school, deadlines, email drafts, languages and news, built around my own week, on
          laptop and phone. Others can make their own and change the languages, news topics, colours and
          mascot.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-4">
          <ReadFullCaseButton href="/worlds/creating/homeroom" />
          <VisitSiteButton href="https://homeroom-friends.vercel.app" label="Visit Homeroom" />
        </div>
        <p className="font-caption mt-2 text-right text-[9px] text-foreground-subtle">
          Making an account needs an invite code
        </p>
      </>
    );
  }

  if (slug === "firstday") {
    return (
      <>
        <FolderTab label="P-02: FirstDay" rotate="rotate-1" />
        <div className="mt-4 flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
          <div>
            <h3 className="font-serif text-2xl text-foreground sm:text-3xl">FirstDay</h3>
            <div className="mt-2 h-1 w-14 bg-primary" />
            <p className="font-caption mt-2 text-[10px] text-foreground-subtle">
              Western Ivey Summer Business Program, Team Capstone Project
            </p>
          </div>
          <span className="font-caption text-[10px] text-primary">Live</span>
        </div>

        <Media variant={variant} className="mt-6 aspect-[1920/932] w-full border border-border-subtle">
          <InViewVideo
            src="/worlds/creating/FirstDay.mp4"
            poster="/worlds/creating/FirstDay-poster.jpg"
            className="h-full w-full object-cover"
          />
        </Media>

        <p className="mt-6 text-lg leading-relaxed text-foreground">
          The programs already exist, plenty of them. What actually keeps teens out is one feeling: if
          nobody I know is going, I&rsquo;m not going either. We built FirstDay to fix exactly that: a
          tailored, searchable place for trial days and drop-in sessions, so trying something new
          doesn&rsquo;t depend on already knowing someone on the inside.
        </p>

        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border-subtle pt-6">
          <div>
            <span className="font-serif block text-2xl text-primary italic">5 days</span>
            <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">team capstone</span>
          </div>
          <div>
            <span className="font-serif block text-2xl text-primary italic">5</span>
            <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">to a team</span>
          </div>
          <div>
            <span className="font-serif block text-2xl text-primary italic">GTA</span>
            <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">wide reach</span>
          </div>
        </div>

        <div className="mt-6 border-l-2 border-primary bg-accent/40 py-3 pl-5">
          <p className="font-signature text-lg text-foreground sm:text-xl">
            &ldquo;Nobody shows up alone on Firstday.&rdquo;
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-4">
          <ReadFullCaseButton href="/worlds/creating/firstday" />
          <VisitSiteButton href="https://www.firstday.space/" label="Visit FirstDay" />
        </div>
      </>
    );
  }

  if (slug === "mind-over-media") {
    return (
      <>
        <FolderTab label="P-03: Mind Over Media" rotate="-rotate-1" />
        <div className="mt-4 flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
          <div>
            <h3 className="font-serif text-2xl text-foreground">Mind Over Media</h3>
            <div className="mt-2 h-1 w-14 bg-primary" />
            <p className="font-caption mt-2 text-[10px] text-foreground-subtle">
              Junior Achievement Company Program, VP of Finance
            </p>
          </div>
          <span className="font-caption text-[10px] text-primary">Completed</span>
        </div>

        <Media variant={variant} className="mt-6 aspect-[5/7] w-full border border-border-subtle">
          {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
          <img
            src="/worlds/creating/4D78E0C1-4CCE-444A-B6A1-469382182891.jpeg"
            alt="Mind Over Media, cover art"
            className="h-full w-full object-cover"
          />
        </Media>

        <p className="mt-6 text-lg leading-relaxed text-foreground">
          A deck of 50 open-ended philosophy questions, no right answers, no outside influence steering
          the conversation, built through Junior Achievement&rsquo;s Company Program and priced to
          actually turn a profit.
        </p>

        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border-subtle pt-6">
          <div>
            <span className="font-serif block text-2xl text-primary italic">$15</span>
            <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">vs. $27-$40</span>
          </div>
          <div>
            <span className="font-serif block text-2xl text-primary italic">$700+</span>
            <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">revenue, week 1</span>
          </div>
          <div>
            <span className="font-serif block text-2xl text-primary italic">$2,500</span>
            <span className="font-caption mt-1 block text-[9px] text-foreground-subtle">award won</span>
          </div>
        </div>

        <div className="mt-6 border-l-2 border-primary bg-accent/40 py-3 pl-5">
          <p className="font-signature text-lg text-foreground sm:text-xl">
            &ldquo;We each put in over $100 of our own money just to get the product made.&rdquo;
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
          <span className="font-caption text-[10px] text-foreground-subtle">Case file, condensed above</span>
          <ReadFullCaseButton href="/worlds/creating/mind-over-media" />
        </div>
      </>
    );
  }

  return (
    <>
      <FolderTab label="P-04: KarateOS" rotate="-rotate-1" />
      <div className="mt-4 flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
        <div>
          <h3 className="font-serif text-2xl text-foreground">KarateOS</h3>
          <div className="mt-2 h-1 w-14 bg-primary" />
          <p className="font-caption mt-2 text-[10px] text-foreground-subtle">Personal project, a web app</p>
        </div>
        <span className="font-caption text-[10px] text-primary">In beta</span>
      </div>

      <Media variant={variant} className="mx-auto mt-6 aspect-[496/886] w-full max-w-[280px] border border-border-subtle">
        <InViewVideo
          src="/worlds/creating/karatetraininglog.mp4"
          poster="/worlds/creating/karatetraininglog-poster.jpg"
          className="h-full w-full object-cover"
        />
      </Media>

      <p className="mt-6 text-lg leading-relaxed text-foreground">
        There was no real training log built for a sport this size, so I built one myself, for my club
        and my teammates to actually use, five tabs deep, one of them built around the mental side of
        the sport most training logs skip entirely.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-4">
        <ReadFullCaseButton href="/worlds/creating/karate-log" />
        <VisitSiteButton href="https://karate-training-log.vercel.app/welcome" label="Visit KarateOS" />
      </div>
      <p className="font-caption mt-2 text-right text-[9px] text-foreground-subtle">
        Deployed, still actively edited
      </p>
    </>
  );
}
