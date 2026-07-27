import { worlds } from "@/data/worlds";

// A second marquee, distinct from the fixed name/tagline ticker at the very
// top of every page (components/layout/Ticker.tsx) -- this one lists the six
// worlds themselves, sits inline in the page flow (not fixed), and only
// appears once, as a transition beat leading into the Worlds Index below.
// Reuses the same .ticker-track/@keyframes ticker mechanic already defined
// in globals.css for the top bar, just with this section's own styling.
const items = worlds.map((world) => `${world.number} ${world.label}`);
const content = items.join("  ///  ") + "  ///  ";

export function WorldsMarquee() {
  return (
    <div className="ticker-container overflow-hidden border-y border-border-subtle bg-background-alt py-4">
      <div className="ticker-track font-caption text-[13px] tracking-[0.25em] text-foreground-subtle uppercase">
        <span className="flex shrink-0 items-center gap-3 pr-3">{content}</span>
        <span className="flex shrink-0 items-center gap-3 pr-3" aria-hidden>
          {content}
        </span>
      </div>
    </div>
  );
}
