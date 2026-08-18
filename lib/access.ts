// Single source of truth for which worlds actually require the site
// passcode. Speaking and Karate only -- Work, Creating, and Moments are
// public. Used by proxy.ts (the real server-side gate), the Navbar (so it
// doesn't show a lock icon or trigger the unlock modal on a world that
// isn't actually gated), and the unlock modal itself (so its "this world
// is private" copy only appears for these two). Keeping this in one place
// means narrowing or widening the gate is a one-line change instead of
// three files quietly drifting out of sync with each other -- exactly
// what happened here: proxy.ts moved to just these two, but Navbar.tsx
// still treated every world as locked until now.
export const LOCKED_WORLD_SLUGS = ["speaking", "karate"] as const;

export function isWorldLocked(slug: string): boolean {
  return (LOCKED_WORLD_SLUGS as readonly string[]).includes(slug);
}
