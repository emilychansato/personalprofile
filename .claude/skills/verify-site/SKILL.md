---
name: verify-site
description: Use when you've changed code that could affect what renders on any page — components, providers, middleware, routing, data files — and want to confirm the live site actually works (no console errors, no broken pages, no unintended redirects) before calling the change done or committing it.
---

# Verify Site

Runs a real headless browser across every page of the site and reports console errors, page errors, broken HTTP responses, and unexpected redirects — the same check that caught a real production-breaking crash on 2026-07-23 (see `components/ui/SplashCursor.tsx`'s git history) that reading the code alone did not.

## Why this exists

`npx tsc --noEmit` and `npm run lint` only catch what's checkable *without running the page*. Whole categories of real bugs — a re-render loop that only fires after a specific user action, a WebGL context that only breaks post-unlock, a redirect that silently fails — only show up when a real browser actually loads the page. This skill is that check, packaged so it doesn't get rebuilt slightly-differently (and slightly-buggy) every time.

## Steps

1. **Confirm the dev server is running.**
   ```bash
   curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000
   ```
   Expected: `200`. If not, start it in the background: `npm run dev`.

2. **Copy the template script to the project root** (never run it from inside `.claude/skills/` — it needs to resolve `playwright` from the project's own `node_modules`):
   ```bash
   cp .claude/skills/verify-site/verify-site.mjs ./__verify-site.mjs
   ```

3. **Run it**, scoping `ROUTES` to just what your change could plausibly affect — don't run the full sweep for a change that only touches one page. Unlock first (`UNLOCK_CODE`) whenever any route in scope is under `/worlds/*` or `/moments`, since those redirect to a locked state otherwise.

   Full sweep, everything unlocked:
   ```bash
   UNLOCK_CODE=$(grep '^SITE_UNLOCK_CODE=' .env.local | cut -d= -f2) node ./__verify-site.mjs
   ```

   Scoped to specific routes only — on this Windows/Git-Bash setup, `MSYS_NO_PATHCONV=1` is required whenever `ROUTES` is set, or Git Bash silently mangles the leading `/` into a Windows path (e.g. `/worlds/karate` becomes `C:/Program Files/Git/worlds/karate`) and the script crashes on an invalid URL:
   ```bash
   MSYS_NO_PATHCONV=1 UNLOCK_CODE=$(grep '^SITE_UNLOCK_CODE=' .env.local | cut -d= -f2) ROUTES="/,/worlds/karate" node ./__verify-site.mjs
   ```

   No unlock needed (change only touches public pages):
   ```bash
   node ./__verify-site.mjs
   ```

4. **Read the output.** Last line is `PASS — 0 problem(s)` or `FAIL — N problem(s)` with each one listed (`[pageerror]`, `[console]`, or `[http 4xx/5xx]`, each with the URL it happened on). A route landing somewhere other than where you sent it is logged as `(redirected)` — expected for a locked route with no unlock, a bug anywhere else.

5. **If it fails:** don't patch around the symptom — this is exactly the situation `superpowers:systematic-debugging` is for. Find the root cause before fixing.

6. **Clean up — every time, pass or fail:**
   ```bash
   rm ./__verify-site.mjs
   git status --short
   ```
   Expected: no stray script left behind.

## Quick reference

| Situation | Command |
|---|---|
| Full site, need to be logged in | `UNLOCK_CODE=... node ./__verify-site.mjs` |
| One or two pages only | add `MSYS_NO_PATHCONV=1 ROUTES="/path1,/path2"` |
| Mobile/specific viewport | add `VIEWPORT="375x667"` |
| Public pages only, no login | drop `UNLOCK_CODE` |
| Different port/host | add `BASE_URL="http://localhost:3001"` |

## Common mistakes

- Setting `ROUTES` without `MSYS_NO_PATHCONV=1` on this machine — Git Bash rewrites the leading `/` into a Windows path and Playwright crashes with "Cannot navigate to invalid URL" instead of a useful error.
- Running the script in place inside `.claude/skills/verify-site/` instead of copying it to the project root first — it won't find `playwright` in `node_modules` from there.
- Trusting a clean run against a route that never actually got visited because `UNLOCK_CODE` was omitted and the route silently redirected to the lock screen — check the `(redirected)` markers, not just the PASS/FAIL line.
- Leaving `./__verify-site.mjs` in the project root after finishing — it's a throwaway copy, not a permanent addition to the repo. Step 6 is not optional.
- Editing the copy instead of the template in `.claude/skills/verify-site/verify-site.mjs` when a real improvement is needed (e.g. a new route gets added to the site) — fix the template so future runs benefit too, then re-copy.
