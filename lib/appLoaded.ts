// Tiny shared signal for "the LoadingScreen has actually finished" — lets
// anything that shouldn't play while it's still covering the viewport (the
// Work page's money rain) wait for it, without wiring a React context
// through the whole tree for one boolean.
let loaded = false;
const listeners = new Set<() => void>();

export function markAppLoaded() {
  if (loaded) return;
  loaded = true;
  listeners.forEach((listener) => listener());
  listeners.clear();
}

/** Calls `callback` once loading has finished — immediately if it already has
 * (e.g. a client-side navigation after the first page load, where LoadingScreen
 * never remounts). Returns an unsubscribe function for cleanup. */
export function onAppLoaded(callback: () => void): () => void {
  if (loaded) {
    callback();
    return () => {};
  }
  listeners.add(callback);
  return () => listeners.delete(callback);
}
