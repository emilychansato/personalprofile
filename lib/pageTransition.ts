// Fires each time PageTransitionWipe finishes revealing a newly-navigated-to
// page — unlike appLoaded.ts's one-shot signal (which only covers the very
// first page load), this repeats on every client-side navigation, so
// anything that shouldn't play while the wipe panel is still covering the
// page (the Work page's money rain) can wait for the current navigation's
// reveal specifically, not just "the app loaded at some point in the past."
type Listener = () => void;
const listeners = new Set<Listener>();

export function notifyPageRevealed() {
  listeners.forEach((listener) => listener());
}

/** Calls `callback` the next time a page finishes revealing. Returns an
 * unsubscribe function for cleanup. */
export function onNextPageRevealed(callback: Listener): () => void {
  listeners.add(callback);
  return () => listeners.delete(callback);
}
