# Persistent Site-Wide Lock/Unlock Icon Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the padlock icon (`components/ui/UnlockGate.tsx`) a permanent, site-wide fixture that reflects the true lock state and lets a visitor re-lock the archive (revoking access, returning to the public view) by clicking it while unlocked — instead of disappearing forever the moment the archive is unlocked, and instead of only existing on the homepage.

**Architecture:** A new `DELETE /api/unlock` route clears the signed `unlock_token` cookie. `UnlockProvider` gains a `lockGate()` context method that calls it, flips local state, and hard-navigates home. `UnlockGate` stops unmounting itself when unlocked — it renders a second, permanent "open" visual pose instead, and its click handler branches between the existing unlock flourish and the new `lockGate()` call. The component moves from the homepage-only `app/page.tsx` into the site-wide `app/layout.tsx`.

**Tech Stack:** Next.js 16 App Router (Route Handlers, `proxy.ts` middleware, Server/Client Components), Framer Motion for the icon's animation, no new dependencies. No unit test framework exists in this repo — verification is done against the real running dev server via `curl` (Task 1) and on-demand Playwright scripts (Tasks 2-4), matching the pattern already used elsewhere in this project (see `.claude/agents/vogue-critic.md`) and the verification just performed for the SplashCursor bug fix earlier in this session.

## Global Constraints

- The icon must never fully disappear again — it always reflects the true lock state (locked/unlocked) and renders on every route, not just the homepage.
- Re-locking must revoke real server-side access (clear the `httpOnly` `unlock_token` cookie via an actual request), not just flip a client-side flag.
- The cookie-clearing `delete()` call must specify `path: "/"` to match the original cookie's path attribute — otherwise browsers treat it as a different cookie and never actually remove the real one.
- Re-locking must still proceed (client-side state flip + navigation home) even if the network request to clear the cookie fails — this is a documented soft, shared passcode gate, not per-account authentication (see the existing comment in `app/api/unlock/route.ts`).
- Every UI change in this plan is verified against the actual running dev server (Playwright), not just by reading code — this is what caught the SplashCursor crash; don't regress to code-reading-only verification.
- No new npm dependencies. Playwright is invoked via the project's existing local install (already present from earlier debugging this session — `npm ls playwright` shows it as `extraneous`; if a fresh environment doesn't have it, `npx --yes playwright` fetches it on demand, same as `vogue-critic` already does).

---

## File Structure

- Modify: `app/api/unlock/route.ts` — add a `DELETE` handler that clears the unlock cookie.
- Modify: `components/providers/UnlockProvider.tsx` — add `lockGate()` to the context value.
- Modify: `components/ui/UnlockGate.tsx` — remove the `return null` on unlock; add a permanent "open" visual pose; branch the click handler between unlock-flourish and re-lock.
- Modify: `app/layout.tsx` — render `<UnlockGate />` site-wide (inside `<UnlockProvider>`).
- Modify: `app/page.tsx` — remove the now-redundant homepage-only `<UnlockGate />`.

No new files.

---

### Task 1: `DELETE /api/unlock` — clear the cookie

**Files:**
- Modify: `app/api/unlock/route.ts`

**Interfaces:**
- Produces: `DELETE /api/unlock` — clears the `unlock_token` cookie (matching its original `path: "/"`), responds `{ "success": true }`, HTTP 200. Task 2's `lockGate()` calls this endpoint.

- [ ] **Step 1: Confirm the dev server is running**

Run:
```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000
```
Expected: `200`. If not, start it in the background first: `npm run dev`.

- [ ] **Step 2: Confirm DELETE isn't supported yet (before implementing)**

Run:
```bash
curl -s -o /dev/null -w "%{http_code}\n" -X DELETE http://localhost:3000/api/unlock
```
Expected: `405` — Next.js's route handler auto-responds 405 for methods with no matching export. This confirms the gap this task closes.

- [ ] **Step 3: Add the DELETE handler**

Read the current end of `app/api/unlock/route.ts` (it currently ends right after the `POST` function's closing brace). Add this new export after it:

```ts
export async function DELETE() {
  const response = NextResponse.json({ success: true });
  // `path` must match the original cookie's path ("/", set in POST above) —
  // otherwise the browser treats this as a different cookie and the real
  // one is never actually cleared.
  response.cookies.delete({ name: COOKIE_NAME, path: "/" });
  return response;
}
```

No new imports needed — `NextResponse` and `COOKIE_NAME` are already imported at the top of the file.

- [ ] **Step 4: Verify the full lock/unlock/relock cookie lifecycle**

Run (this exercises the real endpoint end-to-end without touching the UI, using the real local dev passcode from `.env.local` rather than hardcoding it):

```bash
COOKIEJAR=$(mktemp)
CODE=$(grep '^SITE_UNLOCK_CODE=' .env.local | cut -d= -f2)

echo "1. Unlock:"
curl -s -c "$COOKIEJAR" -X POST http://localhost:3000/api/unlock \
  -H "Content-Type: application/json" -d "{\"code\":\"$CODE\"}"

echo -e "\n2. Gated page with the cookie (expect 200, no redirect):"
curl -s -b "$COOKIEJAR" -o /dev/null -w "%{http_code}\n" http://localhost:3000/worlds/karate

echo "3. Re-lock (DELETE):"
curl -s -b "$COOKIEJAR" -c "$COOKIEJAR" -X DELETE http://localhost:3000/api/unlock

echo -e "\n4. Gated page again — cookie should be gone (expect a 307/308 redirect, NOT 200):"
curl -s -b "$COOKIEJAR" -o /dev/null -w "%{http_code}\n" http://localhost:3000/worlds/karate

rm -f "$COOKIEJAR"
```

Expected output: step 1 prints `{"success":true}`; step 2 prints `200`; step 3 prints `{"success":true}`; step 4 prints `307` (or `308`) — proving the DELETE actually revoked access, not just returned success.

- [ ] **Step 5: Commit**

```bash
git add app/api/unlock/route.ts
git commit -m "Add DELETE /api/unlock to clear the archive-unlock cookie"
```

---

### Task 2: `lockGate()` + permanent dual-state icon

**Files:**
- Modify: `components/providers/UnlockProvider.tsx`
- Modify: `components/ui/UnlockGate.tsx`

**Interfaces:**
- Consumes: `DELETE /api/unlock` (Task 1).
- Produces: `UnlockContextValue.lockGate: () => void` — clears the cookie, sets `isUnlocked` to `false`, hard-navigates to `/`. `UnlockGate` consumes `{ isUnlocked, requestUnlock, lockGate }` from `useUnlockGate()`.

- [ ] **Step 1: Write the verification script**

Create `./__verify-unlock-icon.mjs` in the project root (this is a throwaway file — do not commit it):

```js
import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage();
const pageErrors = [];
page.on("pageerror", (err) => pageErrors.push(err.message));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

const lockedIcon = page.getByRole("button", { name: /unlock the full archive/i });
console.log("Locked icon present before unlock?", (await lockedIcon.count()) === 1);

await lockedIcon.click();
await page.waitForTimeout(1700);
const input = page.locator('input[placeholder="• • • • • •"]');
await input.waitFor({ state: "visible", timeout: 5000 });
await input.fill(process.env.UNLOCK_CODE);
await page.getByRole("button", { name: /^unlock$/i }).click();
await page.waitForTimeout(2500);

const unlockedIcon = page.getByRole("button", { name: /lock the archive and return to public view/i });
const unlockedIconCount = await unlockedIcon.count();
console.log("Unlocked icon present after unlock?", unlockedIconCount === 1);

if (unlockedIconCount === 1) {
  await unlockedIcon.click();
  await page.waitForTimeout(1500);
  console.log("URL after clicking to re-lock:", page.url());
  console.log(
    "Icon reverted to locked state after re-lock?",
    (await page.getByRole("button", { name: /unlock the full archive/i }).count()) === 1
  );

  await page.goto("http://localhost:3000/worlds/karate", { waitUntil: "networkidle" });
  console.log("Gated page redirects again after re-lock?", page.url().includes("locked=1"));
} else {
  console.log("Skipping re-lock checks — unlocked icon isn't present yet.");
}

console.log("Page errors:", pageErrors);
await browser.close();
```

- [ ] **Step 2: Run it against the current code to confirm the gap**

```bash
UNLOCK_CODE=$(grep '^SITE_UNLOCK_CODE=' .env.local | cut -d= -f2) node ./__verify-unlock-icon.mjs
```

Expected: `Locked icon present before unlock? true`, then `Unlocked icon present after unlock? false` (current code unmounts instead), then `Skipping re-lock checks...`. This confirms the gap this task closes.

- [ ] **Step 3: Add `lockGate` to `UnlockProvider`**

In `components/providers/UnlockProvider.tsx`, update the context interface:

```ts
interface UnlockContextValue {
  isUnlocked: boolean;
  requestUnlock: (targetHref?: string) => void;
  lockGate: () => void;
}
```

Add this function right after the existing `requestUnlock` callback definition:

```ts
const lockGate = useCallback(async () => {
  try {
    await fetch("/api/unlock", { method: "DELETE" });
  } catch {
    // Soft passcode gate, not real auth — proceed with the client-side
    // lock even if the network request failed; the stale cookie will
    // simply expire on its own (see TOKEN_MAX_AGE_SECONDS).
  }
  setIsUnlocked(false);
  window.location.assign("/");
}, []);
```

Update the provider value to include it:

```tsx
<UnlockContext.Provider value={{ isUnlocked, requestUnlock, lockGate }}>
```

- [ ] **Step 4: Rewrite `UnlockGate.tsx` with the permanent dual-state icon**

Replace the full contents of `components/ui/UnlockGate.tsx` with:

```tsx
"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useUnlockGate } from "@/components/providers/UnlockProvider";

type LockPhase = "closed" | "spinning" | "released";

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;
const POP_EASE = [0.22, 1.15, 0.34, 1] as const;

const SHACKLE_CLOSED = { y: 0, x: 0, rotate: 0 };
const SHACKLE_TEASE_OPEN = { y: -7, x: -3, rotate: -24 };
const SHACKLE_RESTING_OPEN = { y: -10, x: -16, rotate: -68 };

// The discreet, standalone entry point to the archive — a small padlock
// tucked in the corner, separate from clicking a locked link directly (which
// opens the same modal instantly via useUnlockGate elsewhere). This one gets
// the full spin/pop flourish since it's the one place on the page that's
// actually a lock graphic. It stays on screen permanently: locked, it invites
// a click to unlock; unlocked, its shackle rests open, and a click re-locks
// the archive and returns to the public view.
export function UnlockGate() {
  const { isUnlocked, requestUnlock, lockGate } = useUnlockGate();
  const reducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState<LockPhase>("closed");
  const [relocking, setRelocking] = useState(false);

  function fire() {
    if (phase !== "closed") return;
    if (reducedMotion) {
      requestUnlock();
      return;
    }
    setPhase("spinning");
    setTimeout(() => setPhase("released"), 950);
    setTimeout(() => {
      requestUnlock();
      setPhase("closed");
    }, 1500);
  }

  function handleClick() {
    if (isUnlocked) {
      if (relocking) return;
      setRelocking(true);
      lockGate();
      return;
    }
    fire();
  }

  const shackleAnimate = isUnlocked
    ? SHACKLE_RESTING_OPEN
    : phase === "released"
      ? SHACKLE_TEASE_OPEN
      : SHACKLE_CLOSED;

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-haspopup={isUnlocked ? undefined : "dialog"}
      aria-label={isUnlocked ? "Lock the archive and return to public view" : "Unlock the full archive"}
      className="group fixed bottom-[142px] right-6 z-30 flex h-16 w-14 flex-col items-center justify-end opacity-80 transition-opacity hover:opacity-100 focus:opacity-100 focus:outline-none sm:bottom-[152px] sm:right-8"
    >
      <motion.svg
        viewBox="0 0 92 108"
        className="absolute left-1/2 top-0 h-[36px] w-[31px] -translate-x-1/2 drop-shadow-sm"
        animate={shackleAnimate}
        transition={{ duration: 0.55, ease: phase === "released" || isUnlocked ? POP_EASE : EXPO_OUT }}
      >
        <path
          d="M18 108 V44 A28 28 0 0 1 74 44 V108"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth={15}
          strokeLinecap="round"
        />
        <path
          d="M22 100 V44 A24 24 0 0 1 40 21"
          fill="none"
          stroke="white"
          strokeOpacity={0.4}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </motion.svg>

      <div
        className="relative h-11 w-14 overflow-hidden rounded-[10px] shadow-[inset_0_2px_3px_rgba(255,255,255,0.3),inset_0_-7px_11px_rgba(0,0,0,0.35),0_10px_18px_-10px_rgba(0,0,0,0.45)]"
        style={{
          background:
            "linear-gradient(160deg, color-mix(in srgb, var(--accent) 100%, white 4%) 0%, var(--primary) 45%, color-mix(in srgb, var(--primary) 100%, black 12%) 100%)",
        }}
      >
        <div className="pointer-events-none absolute inset-[6px] rounded-[6px] border border-white/20" />

        <motion.div
          className="absolute bottom-1.5 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full shadow-[inset_0_1px_2px_rgba(255,255,255,0.5),inset_0_-4px_6px_rgba(0,0,0,0.3),0_2px_4px_rgba(0,0,0,0.3)]"
          style={{
            background: "radial-gradient(circle at 34% 28%, rgba(255,255,255,0.6), transparent 45%), var(--border-strong)",
          }}
          animate={phase === "spinning" || phase === "released" ? { rotate: 950 } : { rotate: 0 }}
          transition={{ duration: 1, ease: EXPO_OUT }}
        >
          <span className="absolute left-1/2 top-0.5 h-[5px] w-[1px] -translate-x-1/2 rounded-full bg-primary" />
        </motion.div>

        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      </div>
    </button>
  );
}
```

- [ ] **Step 5: Type-check**

```bash
npx tsc --noEmit -p tsconfig.json
```
Expected: no output (no errors).

- [ ] **Step 6: Run the verification script again to confirm it now passes**

```bash
UNLOCK_CODE=$(grep '^SITE_UNLOCK_CODE=' .env.local | cut -d= -f2) node ./__verify-unlock-icon.mjs
```

Expected: `Locked icon present before unlock? true`, `Unlocked icon present after unlock? true`, `URL after clicking to re-lock: http://localhost:3000/`, `Icon reverted to locked state after re-lock? true`, `Gated page redirects again after re-lock? true`, `Page errors: []`.

- [ ] **Step 7: Delete the throwaway script and confirm a clean tree**

```bash
rm ./__verify-unlock-icon.mjs
git status --short
```
Expected: only `components/providers/UnlockProvider.tsx` and `components/ui/UnlockGate.tsx` show as modified — no stray script file.

- [ ] **Step 8: Commit**

```bash
git add components/providers/UnlockProvider.tsx components/ui/UnlockGate.tsx
git commit -m "Add lockGate() and a permanent locked/unlocked icon state"
```

---

### Task 3: Site-wide placement

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/page.tsx`

**Interfaces:** none new — relocates an existing component invocation.

- [ ] **Step 1: Write the verification script**

Create `./__verify-unlock-sitewide.mjs` (throwaway, do not commit):

```js
import { chromium } from "playwright";

const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();

const unlockRes = await context.request.post("http://localhost:3000/api/unlock", {
  data: { code: process.env.UNLOCK_CODE },
});
console.log("Unlock POST status:", unlockRes.status());

for (const path of ["/", "/worlds/karate", "/moments"]) {
  await page.goto(`http://localhost:3000${path}`, { waitUntil: "networkidle" });
  const unlockedCount = await page.getByRole("button", { name: /lock the archive and return to public view/i }).count();
  console.log(path, "-> ended at", page.url(), "| unlocked icon present:", unlockedCount === 1);
}

await browser.close();
```

- [ ] **Step 2: Run it against the current code to confirm the gap**

```bash
UNLOCK_CODE=$(grep '^SITE_UNLOCK_CODE=' .env.local | cut -d= -f2) node ./__verify-unlock-sitewide.mjs
```

Expected: `/` → `unlocked icon present: true`; `/worlds/karate` and `/moments` → `unlocked icon present: false` (the icon only exists on the homepage right now). This confirms the gap.

- [ ] **Step 3: Move `<UnlockGate />` into the root layout**

In `app/layout.tsx`, add the import alongside the other UI imports:

```ts
import { UnlockGate } from "@/components/ui/UnlockGate";
```

Add `<UnlockGate />` inside `<UnlockProvider>`, right after `<Footer />` and before `<DraftNotice />`:

```tsx
              <UnlockProvider initialUnlocked={isUnlocked}>
                <LoadingScreen />
                <SplashCursor
                  VELOCITY_DISSIPATION={2.5}
                  PRESSURE={0.15}
                  SPLAT_RADIUS={0.11}
                  SPLAT_FORCE={4000}
                  COLOR_UPDATE_SPEED={5}
                  RAINBOW_MODE={false}
                  COLOR="#590d2a"
                />
                <ScrollProgress />
                <Ticker />
                <Navbar />
                <main className="flex-1 lg:ml-64">{children}</main>
                <Footer />
                <UnlockGate />
                <DraftNotice />
              </UnlockProvider>
```

- [ ] **Step 4: Remove the homepage-only `<UnlockGate />`**

In `app/page.tsx`, remove this import:

```ts
import { UnlockGate } from "@/components/ui/UnlockGate";
```

And remove this line from the JSX (last line inside the returned fragment):

```tsx
      <UnlockGate />
```

The file's return block should now read:

```tsx
  return (
    <>
      <Hero />
      <Statement />
      <WorldsPreview momentsPhotoCount={momentsPhotoCount} momentsTrailPhotos={momentsTrailPhotos} />
      <Contact />
    </>
  );
```

- [ ] **Step 5: Type-check**

```bash
npx tsc --noEmit -p tsconfig.json
```
Expected: no output.

- [ ] **Step 6: Run the verification script again to confirm it now passes**

```bash
UNLOCK_CODE=$(grep '^SITE_UNLOCK_CODE=' .env.local | cut -d= -f2) node ./__verify-unlock-sitewide.mjs
```

Expected: all three routes print `unlocked icon present: true`, and none of the `page.url()` values contain `locked=1` (confirming the unlocked cookie from the direct API call is honored, not just the icon showing up).

- [ ] **Step 7: Delete the throwaway script and confirm a clean tree**

```bash
rm ./__verify-unlock-sitewide.mjs
git status --short
```
Expected: only `app/layout.tsx` and `app/page.tsx` show as modified.

- [ ] **Step 8: Commit**

```bash
git add app/layout.tsx app/page.tsx
git commit -m "Render the unlock icon site-wide instead of homepage-only"
```

---

### Task 4: Full regression sweep (no code changes)

**Files:** none modified — verification only, per the explicit requirement that the unlocked site must actually work with no errors.

**Interfaces:** none.

- [ ] **Step 1: Write the full-journey verification script**

Create `./__verify-unlock-full.mjs` (throwaway, do not commit):

```js
import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage();
const problems = [];
page.on("pageerror", (err) => problems.push(`[pageerror] ${page.url()} :: ${err.message}`));
page.on("console", (msg) => {
  if (msg.type() === "error") problems.push(`[console] ${page.url()} :: ${msg.text()}`);
});
page.on("response", (res) => {
  if (res.status() >= 400) problems.push(`[http ${res.status()}] ${res.url()}`);
});

const code = process.env.UNLOCK_CODE;

// 1. Fresh/locked session.
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
console.log(
  "Locked icon present on homepage?",
  (await page.getByRole("button", { name: /unlock the full archive/i }).count()) === 1
);

await page.goto("http://localhost:3000/worlds/karate", { waitUntil: "networkidle" });
console.log("Visiting a gated page while locked redirects?", page.url().includes("locked=1"));

// 2. Unlock via the icon + modal.
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.getByRole("button", { name: /unlock the full archive/i }).click();
await page.waitForTimeout(1700);
const input = page.locator('input[placeholder="• • • • • •"]');
await input.waitFor({ state: "visible", timeout: 5000 });
await input.fill(code);
await page.getByRole("button", { name: /^unlock$/i }).click();
await page.waitForTimeout(2500);
console.log(
  "Unlocked icon present on homepage after unlock?",
  (await page.getByRole("button", { name: /lock the archive and return to public view/i }).count()) === 1
);

// 3. Icon + content on every route while unlocked, no redirects, no errors.
for (const path of ["/", "/worlds/karate", "/worlds/school", "/worlds/creating", "/worlds/work", "/worlds/speaking", "/moments"]) {
  await page.goto(`http://localhost:3000${path}`, { waitUntil: "networkidle" });
  const unlockedIconPresent =
    (await page.getByRole("button", { name: /lock the archive and return to public view/i }).count()) === 1;
  console.log(path, "-> ended at", page.url(), "| unlocked icon present:", unlockedIconPresent);
}

// 4. Re-lock via the icon.
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.getByRole("button", { name: /lock the archive and return to public view/i }).click();
await page.waitForTimeout(1500);
console.log("URL after re-locking:", page.url());
console.log(
  "Locked icon back after re-lock?",
  (await page.getByRole("button", { name: /unlock the full archive/i }).count()) === 1
);

// 5. Gate re-armed.
await page.goto("http://localhost:3000/worlds/karate", { waitUntil: "networkidle" });
console.log("Gated page redirects again after re-lock?", page.url().includes("locked=1"));

console.log("\nTotal console/page/HTTP problems observed:", problems.length);
problems.forEach((p) => console.log(" ", p));

await browser.close();
```

- [ ] **Step 2: Run it**

```bash
UNLOCK_CODE=$(grep '^SITE_UNLOCK_CODE=' .env.local | cut -d= -f2) node ./__verify-unlock-full.mjs
```

Expected: every boolean check prints `true`, both redirect checks confirm gating works before unlock and again after re-lock, and `Total console/page/HTTP problems observed: 0`. If anything is non-zero, go back to the relevant task (2 or 3) and fix it before proceeding — do not report this feature complete with a non-empty problem list.

- [ ] **Step 3: Delete the throwaway script and confirm a clean tree**

```bash
rm ./__verify-unlock-full.mjs
git status --short
```
Expected: no output — nothing left uncommitted or untracked.

No commit for this task — nothing changed, it only verifies Tasks 1-3.
