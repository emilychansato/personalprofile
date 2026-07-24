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
