"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  // Mounted-ness never changes after it becomes true, so there's nothing to
  // resubscribe to — this store only ever fires its one resync from false to true.
  return () => {};
}

function getSnapshot() {
  return true;
}

// The server (and the client's first, pre-hydration render) can't know
// whether we've mounted yet — always false there, matching on both sides,
// then useSyncExternalStore forces the resync to true right after hydration.
// Use this instead of a useEffect+setState pair to gate client-only values
// (e.g. Math.random()) without triggering a server/client mismatch.
function getServerSnapshot() {
  return false;
}

export function useHasMounted() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
