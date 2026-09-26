"use client";

import { Children, createContext, useContext, useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

const StackIndexContext = createContext(0);

interface ScrollStackItemProps {
  className?: string;
  children: ReactNode;
  /** Work's timeline wants the paper-receding effect (scale/opacity/blur as
   * the next card slides over); Creating's cards carry the CTAs a visitor
   * actually needs to click ("Visit FirstDay", "Read the full case"), and
   * even a well-tuned recede window turned out to still catch real clicks
   * mid-transition. Defaults to on so WorkTimeline is unaffected; Creating
   * passes false to keep the sticky-stack pin but drop the recede entirely. */
  recede?: boolean;
}

// Alternating tilt per card -- a perfectly upright stack reads as UI
// rectangles; a few degrees of lean either way reads as an actual loose
// pile of paper files sitting on top of each other.
const TILTS = ["-rotate-1", "rotate-1", "-rotate-[0.6deg]", "rotate-[0.6deg]"];

export function ScrollStackItem({ className, children, recede = true }: ScrollStackItemProps) {
  const index = useContext(StackIndexContext);
  const ref = useRef<HTMLDivElement>(null);
  // The card settles into its sticky position around top ~14-20vh
  // (14 + index*2.5, see below) and then holds there, motionless, until
  // the itemGap runway beneath it runs out and the next card shoves it
  // off.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.2", "start -1.4"] });
  // Scaling down to ~0.72 and fading to ~0.25, plus a growing blur, makes
  // a card visibly recede and go out of focus as the next one pins over
  // it, instead of just looking like a faint static shadow. Held flat
  // through 0.7 of scrollYProgress so it doesn't start until the next card
  // is already sliding over this one -- but on Creating, real-world
  // scrolling (as opposed to the fixed-step scroll used to verify it)
  // still let the blur/scale catch a click in flight, so Creating opts out
  // of the whole recede rather than fighting the timing further.
  const scale = useTransform(scrollYProgress, [0, 0.7, 1], [1, 1, recede ? 0.72 - index * 0.02 : 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 1, recede ? 0.25 : 1]);
  const blur = useTransform(scrollYProgress, [0, 0.7, 1], [0, 0, recede ? 6 : 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  // Tried gating pointer-events off below 85% opacity to stop a receding
  // card from stealing clicks -- that made it worse: mid-transition, the
  // outgoing card would go non-interactive before the incoming one had
  // become sticky, leaving a real dead zone where *nothing* was clickable
  // (confirmed: a scripted click on "Read the full case" during that
  // window silently failed to navigate). A card that's still visible,
  // even partway faded, should stay clickable -- normal DOM paint order
  // already makes whichever card is actually on top receive the click, so
  // no extra gating is needed here at all.

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity, filter, top: `${14 + index * 2.5}vh` }}
      className={cn(
        "sticky w-full origin-top overflow-hidden border border-border-strong bg-background-alt p-10 shadow-premium-lg sm:p-14",
        TILTS[index % TILTS.length],
        className
      )}
    >
      {/* Folded-corner notch -- clips the top-right corner off at an angle,
          the classic "dog-eared paper" cue that reads as a physical file
          rather than a plain card. Manila-colored so it reads as the
          underside of a real paper file peeking through, an accent rather
          than the full-yellow card fill the first pass used. */}
      <div
        aria-hidden
        className="absolute top-0 right-0 h-0 w-0 border-t-[28px] border-l-[28px] border-t-manila border-l-transparent"
      />
      {children}
    </motion.div>
  );
}

interface ScrollStackProps {
  className?: string;
  children: ReactNode;
  /** Vertical space (px) left between each card's sticky point and the next
   * card's start, so the current card has room to visibly pin before the
   * next one slides over it. This is the actual scroll runway the blur/fade
   * offset above animates across -- shrinking it also shrinks how long a
   * card stays pinned and readable before the next one covers it, so don't
   * drop this much below ~350-400 without also narrowing the offset window
   * in ScrollStackItem, or cards get shoved off before they finish fading. */
  itemGap?: number;
}

// A tactile, physical stack of cards revealed on scroll, each pinning in
// place as the next slides over it. Ported from ReactBits' ScrollStack, but
// reimplemented on plain `position: sticky` + this project's own
// useScroll/useTransform idiom (the same one SpeakingStory's ParallaxImage
// uses) instead of the upstream version's Lenis dependency — this site has
// no other JS smooth-scroll library, and adding one just for this section
// would fight the plain CSS `scroll-behavior: smooth` already set globally.
export function ScrollStack({ className, children, itemGap = 550 }: ScrollStackProps) {
  const items = Children.toArray(children);

  return (
    <div className={cn("relative", className)}>
      {items.map((child, index) => (
        <div key={index} style={{ marginBottom: index < items.length - 1 ? itemGap : 0 }}>
          <StackIndexContext.Provider value={index}>{child}</StackIndexContext.Provider>
        </div>
      ))}
    </div>
  );
}

export default ScrollStack;
