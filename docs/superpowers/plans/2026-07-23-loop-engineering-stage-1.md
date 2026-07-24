# Loop Engineering — Stage 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the real, reusable scaffolding for the loop-engineering pipeline — a backlog file, the `loop-small-fixes` skill, and a `verify-site.mjs` viewport addition — so Stage 2 can run a genuine dry run through a packaged skill instead of manual step-by-step orchestration.

**Architecture:** Three independent files, one task each. `verify-site.mjs`'s `VIEWPORT` addition has no dependency on the others. `backlog.md` is a plain starter template. `loop-small-fixes/SKILL.md` depends on both — it documents the backlog's format and invokes `verify-site` with `ROUTES`/`VIEWPORT` — so it's built last, once both real conventions exist to reference accurately.

**Tech Stack:** Plain markdown (skill/backlog files), Node.js/Playwright (`verify-site.mjs`), no new dependencies. No unit test framework exists in this project — verification is real script runs and real output, matching every other task done in this project today.

## Global Constraints

- The loop must **never** merge or push to `main` without Emily's explicit approval — the one documented, narrow exception is `docs/superpowers/backlog.md` bookkeeping (both the loop's own block-annotations and Emily's manual clarifications), never actual code changes.
- First loop's scope: small, well-defined bug/polish fixes only — not open-ended features, not content-writing (those need Emily for real facts).
- Notification channel: Claude's native push notification. Confirmed today: phone delivery requires "Remote Control" to be active; otherwise only a desktop notification is sent.
- One backlog item per fire. Implementer subagents default to the cheapest capable model tier for single-file, mechanically-specified items, per `subagent-driven-development`'s existing guidance.
- `gh` CLI is installed and authenticated as of today (`emilychansato`) — confirmed working via a live PR creation (PR #1).
- `MSYS_NO_PATHCONV=1` is required whenever `verify-site.mjs`'s `ROUTES` env var is set, on this Windows/Git-Bash setup (documented in `verify-site/SKILL.md`).

---

## File Structure

- Modify: `.claude/skills/verify-site/verify-site.mjs` — add `VIEWPORT` env var support.
- Modify: `.claude/skills/verify-site/SKILL.md` — document the new `VIEWPORT` option in its Quick Reference table.
- Create: `docs/superpowers/backlog.md` — the manually-curated small-fix backlog.
- Create: `.claude/skills/loop-small-fixes/SKILL.md` — the full per-iteration pipeline skill.

---

### Task 1: `verify-site.mjs` viewport support

**Files:**
- Modify: `.claude/skills/verify-site/verify-site.mjs`
- Modify: `.claude/skills/verify-site/SKILL.md:55-62` (Quick Reference table)

**Interfaces:**
- Produces: a `VIEWPORT` env var, format `WIDTHxHEIGHT` (e.g. `375x667`), parsed once at script start. When set, the script's browser context uses that viewport for every route in the run. When unset, behavior is unchanged (Playwright's default viewport). Invalid values throw a clear error before any browser launches.

- [ ] **Step 1: Confirm the gap exists (RED)**

Run (dev server must already be up — `curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000` should print `200`; if not, `npm run dev` first):

```bash
cd "c:\Users\markc\Documents\personalprofile"
cp .claude/skills/verify-site/verify-site.mjs ./__verify-site-test.mjs
VIEWPORT=375x667 ROUTES="/" node ./__verify-site-test.mjs
rm ./__verify-site-test.mjs
```

Expected: runs successfully (PASS, 0 problems), but there is no `Viewport:` line anywhere in the output — `VIEWPORT` is currently silently ignored. This confirms the gap.

- [ ] **Step 2: Add viewport parsing and wiring**

In `.claude/skills/verify-site/verify-site.mjs`, update the header comment and the env var section. Replace:

```js
// Env vars:
//   BASE_URL     - defaults to http://localhost:3000
//   ROUTES       - comma-separated paths to check, defaults to every known route
//   UNLOCK_CODE  - if set, unlocks the archive before visiting routes (needed
//                  for /worlds/* and /moments, which are gated). Read it from
//                  .env.local with:
//                  grep '^SITE_UNLOCK_CODE=' .env.local | cut -d= -f2

import { chromium } from "playwright";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const DEFAULT_ROUTES = [
  "/",
  "/worlds/karate",
  "/worlds/speaking",
  "/worlds/creating",
  "/worlds/school",
  "/worlds/work",
  "/moments",
];
const ROUTES = process.env.ROUTES ? process.env.ROUTES.split(",") : DEFAULT_ROUTES;

const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();
```

with:

```js
// Env vars:
//   BASE_URL     - defaults to http://localhost:3000
//   ROUTES       - comma-separated paths to check, defaults to every known route
//   VIEWPORT     - optional, "WIDTHxHEIGHT" (e.g. "375x667") to test a specific
//                  screen size instead of Playwright's default. Use for
//                  mobile-specific items ("nav overlaps logo below 375px").
//   UNLOCK_CODE  - if set, unlocks the archive before visiting routes (needed
//                  for /worlds/* and /moments, which are gated). Read it from
//                  .env.local with:
//                  grep '^SITE_UNLOCK_CODE=' .env.local | cut -d= -f2

import { chromium } from "playwright";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const DEFAULT_ROUTES = [
  "/",
  "/worlds/karate",
  "/worlds/speaking",
  "/worlds/creating",
  "/worlds/school",
  "/worlds/work",
  "/moments",
];
const ROUTES = process.env.ROUTES ? process.env.ROUTES.split(",") : DEFAULT_ROUTES;

function parseViewport(value) {
  if (!value) return undefined;
  const match = value.match(/^(\d+)x(\d+)$/);
  if (!match) {
    throw new Error(`VIEWPORT must be in WIDTHxHEIGHT form (e.g. "375x667"), got "${value}"`);
  }
  return { width: Number(match[1]), height: Number(match[2]) };
}
const VIEWPORT = parseViewport(process.env.VIEWPORT);

const browser = await chromium.launch();
const context = await browser.newContext(VIEWPORT ? { viewport: VIEWPORT } : {});
const page = await context.newPage();
if (VIEWPORT) console.log(`Viewport: ${VIEWPORT.width}x${VIEWPORT.height}`);
```

- [ ] **Step 3: Verify the fix works (GREEN)**

```bash
cd "c:\Users\markc\Documents\personalprofile"
cp .claude/skills/verify-site/verify-site.mjs ./__verify-site-test.mjs
VIEWPORT=375x667 ROUTES="/" node ./__verify-site-test.mjs
```

Expected: output now includes the line `Viewport: 375x667` before the route results, and still ends in `PASS — 0 problem(s) observed`.

- [ ] **Step 4: Verify invalid input is rejected clearly**

```bash
VIEWPORT=not-a-size ROUTES="/" node ./__verify-site-test.mjs
rm ./__verify-site-test.mjs
```

Expected: the script throws immediately with `Error: VIEWPORT must be in WIDTHxHEIGHT form (e.g. "375x667"), got "not-a-size"` — no browser launches, no partial run.

- [ ] **Step 5: Update `verify-site/SKILL.md`'s Quick Reference table**

Find the table:

```markdown
## Quick reference

| Situation | Command |
|---|---|
| Full site, need to be logged in | `UNLOCK_CODE=... node ./__verify-site.mjs` |
| One or two pages only | add `MSYS_NO_PATHCONV=1 ROUTES="/path1,/path2"` |
| Public pages only, no login | drop `UNLOCK_CODE` |
| Different port/host | add `BASE_URL="http://localhost:3001"` |
```

Add one row after the "One or two pages only" row:

```markdown
| Mobile/specific viewport | add `VIEWPORT="375x667"` |
```

- [ ] **Step 6: Type-check and lint the whole project**

```bash
npx tsc --noEmit -p tsconfig.json
npm run lint
```

Expected: both clean (this change is plain JS outside the TypeScript build and doesn't touch any linted app code, so this should be a no-op confirmation, not a real risk).

- [ ] **Step 7: Confirm no throwaway files were left behind**

```bash
git status --short
```

Expected: only `.claude/skills/verify-site/verify-site.mjs` and `.claude/skills/verify-site/SKILL.md` show as modified — no `__verify-site-test.mjs` or similar left in the tree.

- [ ] **Step 8: Commit**

```bash
git add .claude/skills/verify-site/verify-site.mjs .claude/skills/verify-site/SKILL.md
git commit -m "Add VIEWPORT env var to verify-site for mobile/breakpoint checks"
```

---

### Task 2: `docs/superpowers/backlog.md`

**Files:**
- Create: `docs/superpowers/backlog.md`

**Interfaces:**
- Produces: the file `loop-small-fixes` (Task 3) reads from and writes to. Format: a flat markdown checklist, `- [ ] <description>`, top-to-bottom priority. Blocked items carry an inline HTML comment: `<!-- loop-blocked: count=N first=YYYY-MM-DD last-question="..." status=... -->`. An optional `[VERIFY-ALL]` prefix on an item's description forces a full-site `verify-site` sweep regardless of `loop-small-fixes`'s normal routing table.

- [ ] **Step 1: Create the file**

Create `docs/superpowers/backlog.md` with this exact content:

```markdown
# Small-Fix Backlog

Manually-curated list of small, well-defined bug/polish fixes for the `loop-small-fixes` pipeline to work through — one item per run, top to bottom.

## Format

- Each item must be specific enough that no follow-up question is needed to start work. Bad: "fix the header." Good: "mobile nav overlaps logo below 375px width."
- Prefix an item with `[VERIFY-ALL]` to force a full 7-route `verify-site` sweep instead of the automatic routing table (use for anything site-wide or performance-related).
- Marking an item done happens inside the fix's own branch, not here directly — if that branch is later discarded, the item just stays unchecked and gets tried again.
- A `<!-- loop-blocked: ... -->` comment on a line means the pipeline got stuck on that item — see `.claude/skills/loop-small-fixes/SKILL.md` for what the fields mean and how to unblock it.

## Items

(empty — add a real item here when you have one)
```

- [ ] **Step 2: Verify the file reads correctly**

```bash
cat docs/superpowers/backlog.md
```

Expected: prints the exact content from Step 1, no errors.

- [ ] **Step 3: Commit**

```bash
git add docs/superpowers/backlog.md
git commit -m "Add docs/superpowers/backlog.md for the loop-small-fixes pipeline"
```

---

### Task 3: `loop-small-fixes` skill

**Files:**
- Create: `.claude/skills/loop-small-fixes/SKILL.md`

**Interfaces:**
- Consumes: `docs/superpowers/backlog.md`'s format (Task 2); `verify-site.mjs`'s `ROUTES`/`VIEWPORT`/`UNLOCK_CODE`/`BASE_URL` env vars (Task 1); `.claude/settings.json`'s `SessionStart` hook's git-sync logic (existing); `brainstorming`, `writing-plans`, `subagent-driven-development` skills (existing); `gh pr create`/`gh pr comment` (confirmed working today).
- Produces: the `loop-small-fixes` skill, invokable standalone for a single manual run (Stage 2) or as the prompt body of a scheduled job (Stage 3/4, not built yet).

- [ ] **Step 1: Write the skill**

Create `.claude/skills/loop-small-fixes/SKILL.md` with this exact content:

````markdown
---
name: loop-small-fixes
description: Use when running one iteration of the autonomous small-fix loop — checking for an outstanding loop branch, picking the next backlog item or a lint/type failure, and taking it through spec, build, verify, and PR.
---

# Loop: Small Fixes

One full iteration of the small-fix pipeline: sync check → pick work → spec → branch → build → verify → PR → notify. Designed to be safe to invoke repeatedly, including unattended on a schedule (Stage 3/4) — every step either does real, reviewable work or stops cleanly and predictably.

**Never merges or pushes to `main`** except the one narrow exception documented under "Handling BLOCKED" below (backlog.md bookkeeping only). Every actual code change goes through a `loop/*` branch and a real PR that a human reviews and merges themselves.

## Step 1: Git sync check

```bash
git fetch origin
git merge-base --is-ancestor origin/main HEAD && echo "in sync" || echo "DIVERGED"
```

If diverged: stop immediately, before touching anything else, and send a push notification saying `main` has diverged and needs manual reconciliation. Never attempt to auto-resolve — this is the exact failure mode a real incident in this project was caused by.

## Step 2: Outstanding-branch check

```bash
git ls-remote --heads origin 'loop/*'
```

For any `loop/*` ref found, check `git merge-base --is-ancestor <ref> origin/main`. If any ref is **not** yet merged into `main`, stop this run entirely — no new branch, no work, no notification (one is already waiting for review). This is what keeps the loop to one thing at a time, always reviewed before the next starts.

## Step 3: Pick the work

1. Run the pre-flight scan: `npx tsc --noEmit -p tsconfig.json` and `npm run lint`. If either is red, that failure **is** this iteration's work — it takes priority over anything in the backlog, since it's an objective, already-broken problem.
2. Otherwise, read `docs/superpowers/backlog.md`. Take the top item that is unchecked (`- [ ]`) and does **not** carry a `<!-- loop-blocked: status=escalated -->` annotation.
3. If nothing qualifies (backlog empty or fully escalated, pre-flight also clean): stop, no notification. An empty backlog isn't an event worth interrupting anyone for.

## Step 4: Spec (no branch yet)

Run the `brainstorming` skill on the picked item, working against the current `main` — do **not** create a branch first. This is a reasoning step, not a code change; cutting a branch only to abandon it at BLOCKED is wasted structure.

If brainstorming succeeds (the item was specific enough, no real ambiguity): continue to Step 5.

If brainstorming hits BLOCKED: skip to "Handling BLOCKED" below instead of continuing this sequence.

## Step 5: Branch

```bash
git fetch origin
git checkout -b loop/$(date +%Y-%m-%d)-<short-slug> origin/main
```

`<short-slug>` is a few kebab-case words describing the item (e.g. `lockgate-type-fix`). Never touch `main` directly from here on for the actual fix.

## Step 6: Build

Run `writing-plans` → `subagent-driven-development`, unmodified, using the spec from Step 4. This already includes its own per-task spec+quality review (with a fix→re-review retry loop) and a final whole-branch review before it's considered done — do not add a separate review pass on top of this; it would just re-review already-reviewed work at real extra cost, for no new safety margin (a human is always the final gate before merge regardless).

Cap retries: if the final review doesn't reach "Ready to merge: Yes" within 2 fix→re-review cycles, stop retrying for this run — proceed to Step 7 anyway (push + PR) so there's real diagnostic content for a human to look at, rather than silently giving up.

Model discipline: `subagent-driven-development`'s own guidance already scales implementer/reviewer model to the diff. Backlog items are single-file and mechanically-specified by design (Step 3's picking rule), so this should default to the cheapest capable tier — state the model explicitly when dispatching, never let it silently inherit an expensive default.

## Step 7: Verify

Copy the template and run it, scoped per this table (never the full 7-route sweep by default — pick the cheapest scope that actually covers the change):

| What the item is about | `ROUTES` to pass |
|---|---|
| Lint/TypeScript error (from Step 3's pre-flight) | The route(s) where the affected file renders, if determinable from the file path; else `/` only |
| Console warning/error naming a component | Every route that renders that component (grep its imports across `app/`/`components/` if not obvious) |
| UI bug on a named page | That page, plus `/` if the affected component is site-wide (Navbar, Footer, providers) |
| Styling/dark-mode fix | `/` plus one content-heavy World page (e.g. `/worlds/karate`) |
| Site-wide/performance work, or the item is prefixed `[VERIFY-ALL]` | Full sweep — omit `ROUTES` entirely |
| Ambiguous / not covered above | Whatever route(s) the item's own text names; if none, `/` only |

If the item mentions "mobile," a pixel width, or a breakpoint, also set `VIEWPORT` (e.g. `VIEWPORT=375x667`).

```bash
cp .claude/skills/verify-site/verify-site.mjs ./__verify-site.mjs
MSYS_NO_PATHCONV=1 ROUTES="<scoped routes>" UNLOCK_CODE=$(grep '^SITE_UNLOCK_CODE=' .env.local | cut -d= -f2) node ./__verify-site.mjs
rm ./__verify-site.mjs
```

(Drop `UNLOCK_CODE` if none of the scoped routes are gated. Add `VIEWPORT=...` per the rule above when relevant.)

## Step 8: Push, open a PR, post the review

```bash
git push -u origin loop/<branch-name>
gh pr create --title "<one-line summary>" --body "<summary + test plan, matching the project's normal PR body format>"
```

Then post `subagent-driven-development`'s already-produced final review verdict (its `Assessment` section — Ready to merge: Yes/No/With fixes, plus reasoning) as a **separate PR comment**, not folded into the body:

```bash
gh pr comment <PR number> --body "<the review's Assessment section, formatted clearly>"
```

This applies whether the review passed or hit the retry cap in Step 6 — a failed/uncertain review still gets posted, so there's real diagnostic content instead of silence.

## Step 9: Notify

Send exactly one push notification, only for a real outcome (never for "nothing to do" — that's Steps 2/3's silent-stop cases). Lead with what the human would act on:

- Success: `Loop: PR #<N> ready for review — <one-line summary>. <PR URL>`
- Review didn't pass: `Loop: PR #<N> needs attention — <what failed>. <PR URL>`

## Handling BLOCKED

When `brainstorming` (Step 4) can't proceed without an answer only a human can give:

1. Read any existing `<!-- loop-blocked: ... -->` annotation on this item in `docs/superpowers/backlog.md`.
2. Judge (semantically — phrasing varies between runs, this is not a string match) whether the new blocking question is the same underlying gap as the annotation's `last-question`, or genuinely different.
3. **Same question again**, or **this is the 2nd+ distinct block on this item within the same calendar week**: escalate. Rewrite the annotation to `<!-- loop-blocked: status=escalated -->`, send one notification (`Loop: item blocked twice — <question or "different questions this week">. Needs your input, I'll skip it until you fix or remove the line.`), and from now on Step 3 skips this item silently — no repeat notifications.
4. **Otherwise (first block, or first this week)**: update the annotation —
   ```
   <!-- loop-blocked: count=<N+1> first=<YYYY-MM-DD, keep existing if set> last-question="<question>" -->
   ```
   and send one notification with the exact question, a one-line summary of what was tried, and a deep link: `vscode://file/C:/Users/markc/Documents/personalprofile/docs/superpowers/backlog.md:<line>`.
5. **Writing the updated annotation is the one narrow exception to "never touch `main` directly.**" No `loop/*` branch exists at this point (Step 5 hasn't run yet) and this is a single-file metadata edit:
   ```bash
   git fetch origin
   git add docs/superpowers/backlog.md
   git commit -m "loop: mark item blocked — <short reason>"
   git push origin main
   ```
   This exception is scoped to backlog.md bookkeeping only — it never applies to an actual code change.

To unblock an item, a human edits the item's own text (not the annotation) with the missing detail and commits/pushes to `main` the same way — the next run fetches that and retries the item fresh.

## Common mistakes

- Creating the `loop/*` branch before running `brainstorming` — wastes a branch on something that might just hit BLOCKED and get abandoned. Spec first, branch only once there's something to build.
- Adding a second review pass after `subagent-driven-development`'s build step — it already reviews (twice: per-task and final). Don't re-review already-reviewed work.
- Running the full 7-route `verify-site` sweep by default — use the routing table; it exists specifically to avoid this.
- Forgetting `MSYS_NO_PATHCONV=1` whenever `ROUTES` is set on this machine — the leading `/` gets mangled into a Windows path otherwise and the run crashes with a confusing error.
- Committing an actual code fix to `main` directly "just this once" — the backlog-bookkeeping exception in "Handling BLOCKED" is the *only* case where writing to `main` directly is allowed.
- Sending a notification for "nothing to do" — empty backlog and "branch already outstanding" are silent-stop cases by design; a notification for these would train the human to ignore notifications.
````

- [ ] **Step 2: Verify the frontmatter is valid**

```bash
head -n 4 .claude/skills/loop-small-fixes/SKILL.md
```

Expected output:
```
---
name: loop-small-fixes
description: Use when running one iteration of the autonomous small-fix loop — checking for an outstanding loop branch, picking the next backlog item or a lint/type failure, and taking it through spec, build, verify, and PR.
---
```

- [ ] **Step 3: Cross-check internal consistency against Tasks 1-2**

Confirm by inspection (no automated check needed — these are three short, related files):
- The `VIEWPORT`/`ROUTES` env var names and the `MSYS_NO_PATHCONV=1` requirement in Step 7 match exactly what Task 1 actually implemented in `verify-site.mjs` and documented in `verify-site/SKILL.md`.
- The backlog annotation format (`<!-- loop-blocked: count=N first=YYYY-MM-DD last-question="..." status=escalated -->`) matches what Task 2's `backlog.md` template references.
- The `[VERIFY-ALL]` convention mentioned in both Task 2's template and this skill's Step 7 table is spelled identically in both places.

- [ ] **Step 4: Commit**

```bash
git add .claude/skills/loop-small-fixes/SKILL.md
git commit -m "Add loop-small-fixes skill: the full spec-build-verify-PR pipeline"
```

---

## Verification (whole plan)

After all three tasks:

```bash
npx tsc --noEmit -p tsconfig.json
npm run lint
git status --short
```

Expected: both clean, and `git status --short` shows nothing uncommitted (all three tasks' changes are already committed individually). This does not yet prove the skill works end-to-end — that's Stage 2 (a real dry run using `loop-small-fixes`, tracked separately, not part of this plan).
