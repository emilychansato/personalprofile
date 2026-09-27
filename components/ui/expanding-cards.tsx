"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useTilt } from "@/hooks/useTilt";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { cn } from "@/lib/utils";

export interface CardTheme {
  panel: string;
  tab: string;
  tabText: string;
  spine: string;
  spineText: string;
  eyebrow: string;
  title: string;
  paragraph: string;
  link: string;
}

export interface CardItem {
  id: string | number;
  /** Chapter number, e.g. world.number ("01"–"05") — folder tab + eyebrow. */
  number: string;
  /** Categorical name, e.g. world.label ("Karate") — folder tab + the
   * always-visible vertical spine label. */
  label: string;
  /** Poetic chapter title, e.g. world.title ("The Dojo") — the big serif
   * headline shown once the panel is expanded. */
  title: string;
  /** One-word theme, e.g. world.kicker ("Discipline") — expanded eyebrow. */
  kicker: string;
  /** Usually plain text, but a node when a card needs inline interactive
   * content (e.g. Work's hover-reveal on "First job at 13"). */
  description: React.ReactNode;
  /** Omit for worlds without real photography yet. Desktop-only insert --
   * mobile has no room for it without the clipping/dead-space issues that
   * got it pulled there before. */
  imgSrc?: string;
  linkHref: string;
  /** Exact per-item color overrides (literal hex from the Stitch mockup)
   * — falls back to the site's own tokens if omitted. */
  theme?: CardTheme;
}

const DEFAULT_THEME: CardTheme = {
  panel: "bg-background-alt",
  tab: "bg-manila",
  tabText: "text-primary",
  spine: "bg-manila/20",
  spineText: "text-foreground-subtle",
  eyebrow: "text-primary",
  title: "text-foreground",
  paragraph: "text-foreground-muted",
  link: "text-foreground",
};

interface ExpandingCardsProps extends React.HTMLAttributes<HTMLUListElement> {
  items: CardItem[];
  defaultActiveIndex?: number;
  /** When provided, clicking a card's "Dive deeper" link calls this instead
   * of navigating (used to intercept locked destinations in place). */
  onItemLinkClick?: (item: CardItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
}

// A subtle cursor tilt on top of the panel's own expand/collapse transition
// -- kept gentle (strength 4, well under the corkboard's 6-8) since these
// panels are already animating width/height; a strong tilt on top of that
// would fight the grid-resize motion rather than complement it.
function CardPanel({
  item,
  index,
  activeIndex,
  theme,
  onInteraction,
  onItemLinkClick,
}: {
  item: CardItem;
  index: number;
  activeIndex: number | null;
  theme: CardTheme;
  onInteraction: (index: number) => void;
  onItemLinkClick?: (item: CardItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { ref, rotateX, rotateY, handlePointerMove, handlePointerLeave } = useTilt<HTMLLIElement>(4);

  return (
    <motion.li
      ref={ref}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className={cn(
        "group relative mt-7 flex cursor-pointer border border-border-strong text-foreground transition-shadow duration-300 ease-out",
        theme.panel,
        "data-[active=true]:shadow-premium-lg",
        "md:min-w-[80px]",
        "min-h-0 min-w-0"
      )}
      onMouseEnter={() => onInteraction(index)}
      onFocus={() => onInteraction(index)}
      onClick={() => onInteraction(index)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      tabIndex={0}
      data-active={activeIndex === index}
    >
      {/* Die-cut folder tab, same shared class as Hero and the
          Creating-world archive grid — real chapter number + name,
          not the invented per-project codes from the Stitch mockup. */}
      <div
        className={cn(
          "folder-tab font-caption absolute -top-6 left-2 z-10 flex h-8 w-32 items-end overflow-hidden px-3 pb-1 text-[9px] whitespace-nowrap tracking-widest text-ellipsis sm:w-40",
          theme.tab,
          theme.tabText
        )}
      >
        {item.number} {"//"} {item.label.toUpperCase()}
      </div>

      {/* Always-visible vertical spine — this is what shows while the
          panel is collapsed, and stays put once it expands, per the
          mockup's "ARCHIVE LOG" / "SIGNAL" side bands. */}
      <div className={cn("flex w-14 shrink-0 items-center justify-center border-r border-black/5 sm:w-16", theme.spine)}>
        <span
          className={cn(
            "font-caption rotate-90 text-[11px] whitespace-nowrap uppercase tracking-widest",
            theme.spineText
          )}
        >
          {item.label}
        </span>
      </div>

      <div className="min-w-0 flex-1 overflow-hidden">
        {/* Tightened for mobile (gap-2/p-4, smaller title) -- combined with
            the 8fr row share above and the shrunk preview photo below, this
            is what actually stopped the photo (last in the stack) from
            getting clipped by this wrapper's own overflow-hidden. sm:
            values are the original desktop spacing, untouched. */}
        <article
          className={cn(
            "flex h-full flex-col justify-start gap-2 p-4 opacity-0 transition-opacity duration-300 ease-out delay-100 sm:gap-4 sm:p-10",
            "group-data-[active=true]:opacity-100"
          )}
        >
          <span className={cn("font-caption text-xs font-bold uppercase tracking-widest", theme.eyebrow)}>
            {item.number} {"//"} {item.kicker}
          </span>

          <h3 className={cn("font-serif text-xl font-normal italic sm:text-4xl", theme.title)}>{item.title}</h3>

          <div className="max-w-md space-y-2 sm:space-y-4">
            {/* line-clamp-2 at text-sm was cutting these ~100-character
                summaries off mid-thought on mobile -- "1000+" with no
                "business leaders" after it, "$30" with no "k earned since."
                A third line plus a smaller size gives enough room for the
                real sentences to actually finish instead of dangling on a
                bare number. */}
            <p className={cn("line-clamp-3 text-xs leading-relaxed sm:line-clamp-none sm:text-base", theme.paragraph)}>
              {item.description}
            </p>

            {/* Mobile has no hover, so the magnetic-pull effect the desktop
                pill gets never fires there -- this comet-sweep (adapted from
                ReactBits' "Star Border") is the mobile-only substitute
                attention cue instead. sm:hidden on the glow layer only; the
                pill itself and its desktop hover behavior are untouched.

                The wrapper needs real padding (p-1.5) and NO overflow-hidden
                -- it was previously sized exactly to the pill's own
                footprint with overflow-hidden clipping, so the glow (sitting
                behind the pill's opaque fill) had nowhere to actually become
                visible; it was fully painted over before it could peek past
                the edge. The padding gives it a halo to sweep through.

                Colored per-World: theme.link is the same text-[#hex] class
                the pill itself already uses for its border/text/icon, so
                putting it on the glow divs too makes `currentColor` resolve
                to that World's own color instead of a hardcoded burgundy --
                one glow implementation, six different colors for free. */}
            <div className="relative inline-block w-fit rounded-full p-1.5">
              <div
                aria-hidden
                className={cn(
                  "animate-star-sweep-top absolute top-[-6px] left-[-150%] z-0 h-[50%] w-[300%] rounded-full opacity-70 blur-[2px] sm:hidden",
                  theme.link
                )}
                style={{ background: "radial-gradient(circle, currentColor, transparent 10%)" }}
              />
              <div
                aria-hidden
                className={cn(
                  "animate-star-sweep-bottom absolute right-[-150%] bottom-[-6px] z-0 h-[50%] w-[300%] rounded-full opacity-70 blur-[2px] sm:hidden",
                  theme.link
                )}
                style={{ background: "radial-gradient(circle, currentColor, transparent 10%)" }}
              />
              <MagneticLink
                href={item.linkHref}
                // Next.js prefetches a Link's target route (JS bundle
                // included) once it scrolls into view -- with all six
                // world cards visible on the homepage, that meant Work's
                // bundle (money-rain animation included) was already
                // being fetched in the background just from sitting on
                // the homepage, on mobile included. These cards are all
                // one tap away regardless; not worth eagerly loading
                // every world's code before anyone's actually asked for it.
                prefetch={false}
                pull={0.3}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onItemLinkClick) {
                    e.preventDefault();
                    onItemLinkClick(item, e);
                  }
                }}
                tabIndex={activeIndex === index ? 0 : -1}
                className={cn(
                  "group/dive relative z-10 inline-flex w-fit items-center gap-1.5 rounded-full border-2 border-dashed border-current bg-background px-3.5 py-1.5 text-xs font-bold tracking-widest uppercase transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-current/30 hover:shadow-sm",
                  theme.link
                )}
              >
                {/* Ticket stub — a dashed-border pill in the world's own link
                    color (using border-current/bg-current so it works for any
                    per-world hex without needing new Tailwind literals per
                    theme), the arrow steps forward on hover. */}
                Dive deeper
                <svg
                  aria-hidden
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 overflow-visible transition-transform duration-300 ease-out group-hover/dive:translate-x-0.5"
                >
                  <path
                    d="M4 12 L12 4 M6 4 H12 V10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </MagneticLink>
            </div>

            {/* Desktop-only -- the mobile version of this card doesn't have
                the vertical room for a photo without either clipping it or
                leaving dead space where it used to sit (both tried and
                reverted already), so hidden below sm entirely. */}
            {item.imgSrc && (
              // eslint-disable-next-line @next/next/no-img-element -- external photo URL
              <img
                src={item.imgSrc}
                alt={item.title}
                className="hidden border border-black/10 object-cover sm:mt-6 sm:block sm:h-32 sm:w-48"
              />
            )}
          </div>
        </article>
      </div>
    </motion.li>
  );
}

export const ExpandingCards = React.forwardRef<HTMLUListElement, ExpandingCardsProps>(
  ({ className, items, defaultActiveIndex = 0, onItemLinkClick, ...props }, ref) => {
    const [activeIndex, setActiveIndex] = React.useState<number | null>(defaultActiveIndex);

    const [isDesktop, setIsDesktop] = React.useState(false);

    React.useEffect(() => {
      const handleResize = () => {
        setIsDesktop(window.innerWidth >= 768);
      };
      handleResize();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);

    const gridStyle = React.useMemo(() => {
      if (activeIndex === null) return {};

      if (isDesktop) {
        const columns = items.map((_, index) => (index === activeIndex ? "5fr" : "1fr")).join(" ");
        return { gridTemplateColumns: columns };
      } else {
        // fr-based row sizing (5fr/1fr, and 8fr before that) always divides
        // up the ul's own fixed h-[600px] -- so no matter how short the
        // active card's actual content is, the row itself still claims that
        // fixed share of 600px, leaving dead space below the pill. Switched
        // to "auto" so the active row hugs its real content height instead;
        // collapsed rows get a fixed 64px, just enough for the sideways
        // spine label. The ul's own height is now auto on mobile too (see
        // className below) so the whole panel shrinks to fit instead of
        // padding out to a fixed total.
        const rows = items.map((_, index) => (index === activeIndex ? "auto" : "64px")).join(" ");
        return { gridTemplateRows: rows };
      }
    }, [activeIndex, items, isDesktop]);

    const handleInteraction = (index: number) => {
      setActiveIndex(index);
    };

    return (
      <ul
        className={cn(
          "w-full max-w-6xl gap-3",
          "grid",
          "h-auto md:h-[500px]",
          "transition-[grid-template-columns,grid-template-rows] duration-500 ease-out",
          className
        )}
        style={{
          ...gridStyle,
          ...(isDesktop ? { gridTemplateRows: "1fr" } : { gridTemplateColumns: "1fr" }),
        }}
        ref={ref}
        {...props}
      >
        {items.map((item, index) => (
          <CardPanel
            key={item.id}
            item={item}
            index={index}
            activeIndex={activeIndex}
            theme={item.theme ?? DEFAULT_THEME}
            onInteraction={handleInteraction}
            onItemLinkClick={onItemLinkClick}
          />
        ))}
      </ul>
    );
  }
);
ExpandingCards.displayName = "ExpandingCards";
