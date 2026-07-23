# Persistent Site-Wide Lock/Unlock Icon — Design Spec

## Purpose

The padlock icon (`components/ui/UnlockGate.tsx`) currently only appears on the homepage and disappears entirely once the archive is unlocked (`if (isUnlocked) return null;`). It should instead be a permanent, site-wide fixture that visually reflects the current lock state and lets the visitor re-lock the archive (revoking access and returning to the public view) by clicking it while unlocked.

## Current behavior (for reference)

- `UnlockGate` is mounted only in `app/page.tsx` (homepage), inside the `UnlockProvider` from `app/layout.tsx`.
- Clicking it while locked plays a spin/pop flourish (`fire()`), then opens the code-entry modal owned by `UnlockProvider`.
- On successful code submission, `UnlockProvider` sets `isUnlocked = true`, sets a signed, `httpOnly`, session-only cookie (`unlock_token`, 12h max signed lifetime) via `POST /api/unlock`, and hard-navigates to the pending target if there was one.
- `proxy.ts` middleware gates `/worlds/:path*` and `/moments/:path*`, redirecting to `/?locked=1&redirect=<path>` when the cookie is missing/invalid.
- There is currently no way to clear the cookie / re-lock — the only way back to a "locked" state is the cookie expiring or the browser session ending.

## Architecture changes

### 1. Site-wide placement
- Remove `<UnlockGate />` from `app/page.tsx`.
- Add `<UnlockGate />` inside `app/layout.tsx`, inside `<UnlockProvider>`, alongside the other fixed-position UI (`Toast`, `DraftNotice`). `UnlockProvider` already wraps every page, so no new context plumbing is needed — `UnlockGate` just needs to be rendered once, globally, instead of per-page.

### 2. Two permanent visual states
- Remove `if (isUnlocked) return null;` from `UnlockGate.tsx`.
- **Locked** (unchanged look/behavior): closed shackle overlapping the body. Click plays the existing `fire()` spin/pop flourish, then calls `requestUnlock()` to open the code modal. `aria-label="Unlock the full archive"`.
- **Unlocked** (new): same hand-drawn SVG body/gradient/keyhole, but the shackle's `animate` target becomes a permanent open/resting pose (rotated further open and shifted to hang to one side) instead of unmounting. `aria-label="Lock the archive and return to public view"`.
- Reduced-motion (`usePrefersReducedMotion`): both directions skip the flourish and apply the state change instantly, consistent with the existing reduced-motion short-circuit in `fire()`.

### 3. Re-locking
- Add a `DELETE` handler to `app/api/unlock/route.ts` that clears the `unlock_token` cookie (`response.cookies.delete(COOKIE_NAME)` or equivalent expire-now `set`).
- Add `lockGate()` to `UnlockContextValue` in `UnlockProvider.tsx`:
  - Calls `fetch("/api/unlock", { method: "DELETE" })`.
  - Sets `isUnlocked` to `false` client-side regardless of the network result (this is a soft passcode gate, not real authentication — see Error handling below).
  - Hard-navigates to `/` via `window.location.assign("/")` (same hard-nav pattern already used after a successful unlock), so any gated page currently open is left, and a fresh, correctly-gated render of the homepage occurs.
- `UnlockGate`'s click handler branches on `isUnlocked`:
  - `false` → existing `fire()` flourish → `requestUnlock()`.
  - `true` → `lockGate()`.
- Guard against double-fires the same way `fire()` already guards on `phase !== "closed"`.

## Data flow

1. Enter code → `POST /api/unlock` succeeds → cookie set → `UnlockProvider.isUnlocked = true` → `UnlockGate` re-renders in the open/resting pose on every page (global mount).
2. Click the open padlock → `lockGate()` → `DELETE /api/unlock` clears the cookie → `isUnlocked = false` → hard navigate to `/` → any subsequent direct visit to `/worlds/*` or `/moments/*` is redirected again by `proxy.ts` since the cookie is gone.

## Error handling

- **Relock request fails (network hiccup):** proceed with the client-side lock + navigation anyway. This is a shared, low-stakes passcode gate (documented as such in `app/api/unlock/route.ts`), not per-account auth, so a stale cookie surviving until its own expiry/session-end is an acceptable failure mode — the UI still honestly shows "locked" and the click-to-unlock flow still works normally from there.
- **Double-click / mid-animation click:** reuse the existing `phase`-based guard so a second click during the flourish is a no-op.

## Post-unlock verification requirement

Beyond the icon itself, confirm the underlying unlock flow actually works end-to-end with no errors, since this work touches that flow directly:
- After entering the correct code, gated pages (`/worlds/*`, `/moments/*`) load and render correctly (no console errors, no hydration warnings, no broken navigation).
- World-page navigation (rail links, pager nav, `WorldsPreview` cards) behaves as fully-unlocked (no leftover "locked" guards firing).
- This is verified by actually running the dev server and clicking through, not just by reading the code.

## Testing plan

Manual verification after implementation (dev server):
1. Load homepage → icon shows locked/closed, fixed bottom-right, visible immediately.
2. Enter the correct code → icon flips to the open/resting pose; modal closes.
3. Navigate to a World page and to `/moments` → icon still shows unlocked/open (confirms site-wide mount), and the pages themselves load cleanly with no console/terminal errors.
4. Click the open icon → cookie cleared, hard navigation to `/`, icon reverts to locked/closed.
5. After relocking, directly visit a gated URL (e.g. `/worlds/karate`) → confirms `proxy.ts` redirects to `/?locked=1&redirect=...` again (re-gating actually works).
6. Reduced-motion on (OS setting or `prefers-reduced-motion`) → both lock and unlock transitions apply instantly without the flourish, no broken animation state.
