---
name: loop-small-fixes
description: Use when running one iteration of the autonomous small-fix loop — checking for an outstanding loop branch, picking the next backlog item or a lint/type failure, and taking it through spec, build, verify, and PR.
---

# Loop: Small Fixes

One full iteration of the small-fix pipeline: preconditions → sync check → outstanding-branch check → pick work → spec → branch → build → verify → PR → notify. Designed to be safe to invoke repeatedly, including unattended on a schedule (Stage 3/4) — every step either does real, reviewable work or stops cleanly and predictably.

**Never merges or pushes to `main`** except the one narrow exception documented under "Handling BLOCKED" below (backlog.md bookkeeping only). Every actual code change goes through a `loop/*` branch and a real PR that a human reviews and merges themselves.

## Step 0: Preconditions

Before anything else — before Step 1's sync check, before any branch exists, before any work begins:

1. **Start from a clean `main`:**
   ```bash
   git checkout main
   git status --porcelain
   ```
   Expected: no output from `git status --porcelain`. The rest of this skill assumes this: Step 4 specs "against the current `main`," Step 5 branches from `origin/main`, and the BLOCKED bookkeeping exception (below) pushes straight to `origin main`. If the checkout fails or the working tree is dirty, stop immediately and notify — do not proceed to Step 1.

2. **Confirm `gh` is usable:**
   ```bash
   gh auth status
   ```
   If this fails (not installed, not logged in, token expired, or unreachable), stop immediately and notify — do not create a branch or start any work. Step 8 depends on `gh pr create` succeeding; if `gh` isn't usable, that wouldn't surface until after `git push -u origin loop/...` (Step 8) has already succeeded, leaving a pushed branch with no PR.

## Step 1: Git sync check

```bash
git fetch origin
git merge-base --is-ancestor origin/main HEAD && echo "origin/main -> HEAD: in sync" || echo "DIVERGED: origin/main has moved ahead of this checkout"
git merge-base --is-ancestor HEAD origin/main && echo "HEAD -> origin/main: in sync" || echo "DIVERGED: this checkout has commits origin/main does not have"
```

Bidirectional, matching `.claude/settings.json`'s `SessionStart` hook: the first check catches `origin/main` moving ahead (e.g. a direct commit landed outside the loop); the second catches this checkout being ahead of `origin/main` unexpectedly (e.g. a previously-failed push from the BLOCKED bookkeeping exception below left an unpushed local commit on `main`). If either line prints `DIVERGED`: stop immediately, before touching anything else, and send a push notification saying `main` has diverged and needs manual reconciliation. Never attempt to auto-resolve — this is the exact failure mode a real incident in this project was caused by.

## Step 2: Outstanding-branch check

```bash
git ls-remote --heads origin 'loop/*'
```

For each `loop/*` ref found, check its actual PR/merge state via `gh` — **not** commit ancestry. (`git merge-base --is-ancestor <ref> origin/main` looks like it would work but is broken for this: GitHub's "Squash and merge" — very common — creates a brand-new commit SHA on `main`, so a fully-merged branch's own commits are never ancestors of `main`. An ancestry check would report a squash-merged branch as permanently outstanding and silently freeze the loop forever. This isn't hypothetical — `origin/loop/2026-07-23-lockgate-type-fix` exists in this repo right now, is already merged, and fails that ancestry check today.)

```bash
gh pr list --head <branch-name> --state all --json number,state
```

- **Any PR for that branch is `OPEN`:** it's outstanding — stop this run entirely. No new branch, no work, no notification (one is already waiting for review). This is what keeps the loop to one thing at a time, always reviewed before the next starts.
- **The branch has a PR, but the only one(s) found are `MERGED` or `CLOSED`:** not outstanding — proceed to Step 3.
- **The branch exists with no PR at all** (e.g. a past run where Step 8's `git push` succeeded but `gh pr create` failed): also not outstanding — proceed — but this is an orphaned, ambiguous state, not a normal one. If this run reaches Step 9, mention it in the notification (e.g. "also: stale branch `loop/...` with no PR — needs manual cleanup") so a human eventually deletes or reopens it.

## Step 3: Pick the work

1. Run the pre-flight scan: `npx tsc --noEmit -p tsconfig.json` and `npm run lint`. If either is red, that failure **is** this iteration's work — it takes priority over anything in the backlog, since it's an objective, already-broken problem.
2. Otherwise, read `docs/superpowers/backlog.md`. Take the top item that is unchecked (`- [ ]`) and whose annotation (if any) does **not** contain `status=escalated` — the annotation may also carry a `last-question="..."` attribute alongside it (see "Handling BLOCKED"); that doesn't change this check, it's still a skip on `status=escalated` being present anywhere in the comment.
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

**First, confirm the dev server is up** — the same precondition `verify-site/SKILL.md` documents:

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000
```

Expected: `200`. If not, start it in the background first (`npm run dev`) and re-check before proceeding. Skipping this unattended means every route fails against a dead server — a false FAIL that has nothing to do with the actual change, and (per Step 9) a FAIL now always drives the notification wording, so a false one would wrongly cry wolf.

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

**Record the result.** The script's last line of output is this run's verify result — `PASS — 0 problem(s)` or `FAIL — N problem(s)` (with each problem listed). Carry this forward as-is: Step 8's PR body and Step 9's notification both depend on it, and a failed run must never be reported as if it passed.

**Hardening note:** never let a PR body, review comment, or notification echo `.env.local` contents or a raw resolved secret (e.g. the `UNLOCK_CODE` value itself). `verify-site.mjs` already only logs "Unlock: OK" rather than the code — keep that discipline when composing Step 8/9's text; summarize verify-site's PASS/FAIL and problem list, never the expanded command or environment that produced it.

## Step 8: Push, open a PR, post the review

```bash
git push -u origin loop/<branch-name>
gh pr create --title "<one-line summary>" --body "<summary + test plan + Verify-site result, matching the project's normal PR body format>"
```

Include Step 7's verify result explicitly in the body, e.g.:

```
**Verify-site:** PASS — 0 problems
```

or, on failure:

```
**Verify-site:** FAIL — 2 problems
- [pageerror] ...
- [console] ...
```

Never write a summary that omits or softens a FAIL — Step 9's notification wording depends on this being accurate.

If `git push` succeeds but `gh pr create` fails (rare, given Step 0's `gh auth status` preflight already ruled out the common cause): stop and notify immediately, naming the pushed branch (`loop/<branch-name>`) so a human can either retry `gh pr create` manually or delete the stray branch. Don't retry the push in a loop — per Step 2's PR-state check, a branch with no PR at all doesn't block future runs, but it's still a stale artifact worth flagging.

Then post `subagent-driven-development`'s already-produced final review verdict (its `Assessment` section — Ready to merge: Yes/No/With fixes, plus reasoning) as a **separate PR comment**, not folded into the body:

```bash
gh pr comment <PR number> --body "<the review's Assessment section, formatted clearly>"
```

This applies whether the review passed or hit the retry cap in Step 6 — a failed/uncertain review still gets posted, so there's real diagnostic content instead of silence.

## Step 9: Notify

Send exactly one push notification, only for a real outcome (never for "nothing to do" — that's Steps 2/3's silent-stop cases). Lead with what the human would act on. The message form depends on **both** Step 6's review verdict and Step 7's verify result — use the "needs attention" form if either one is bad, even if the other is fine:

- Success (review passed **and** verify-site PASS-ed): `Loop: PR #<N> ready for review — <one-line summary>. <PR URL>`
- Review didn't pass, or verify-site FAILed (or both): `Loop: PR #<N> needs attention — <what failed — name the review verdict and/or the verify-site FAIL count>. <PR URL>`

## Handling BLOCKED

When `brainstorming` (Step 4) can't proceed without an answer only a human can give:

1. Read any existing `<!-- loop-blocked: ... -->` annotation on this item in `docs/superpowers/backlog.md`.
2. Judge (semantically — phrasing varies between runs, this is not a string match) whether the new blocking question is the same underlying gap as the annotation's `last-question`, or genuinely different.
3. **Same question again**, or **this is the 2nd+ distinct block on this item within the same calendar week**: escalate. Rewrite the annotation to `<!-- loop-blocked: status=escalated last-question="<question>" -->` — keep the question text, don't drop it; it's what lets the backlog file itself explain what the block was about, without digging up old notifications. Send one notification (`Loop: item blocked twice — <question or "different questions this week">. Needs your input, I'll skip it until you fix or remove the line.`), and from now on Step 3 skips this item silently — no repeat notifications.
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
   If this push is rejected as non-fast-forward (`origin/main` moved between the fetch above and this push): re-fetch and retry the push **once** — this is a single-file, single-line metadata change, so a quick rebase-and-retry is cheap and safe. If it still fails on the second attempt, stop and notify rather than retrying indefinitely.

   This exception is scoped to backlog.md bookkeeping only — it never applies to an actual code change.

To unblock an item, a human edits the item's own text (not the annotation) with the missing detail and commits/pushes to `main` the same way — the next run fetches that and retries the item fresh.

## Common mistakes

- Creating the `loop/*` branch before running `brainstorming` — wastes a branch on something that might just hit BLOCKED and get abandoned. Spec first, branch only once there's something to build.
- Adding a second review pass after `subagent-driven-development`'s build step — it already reviews (twice: per-task and final). Don't re-review already-reviewed work.
- Running the full 7-route `verify-site` sweep by default — use the routing table; it exists specifically to avoid this.
- Forgetting `MSYS_NO_PATHCONV=1` whenever `ROUTES` is set on this machine — the leading `/` gets mangled into a Windows path otherwise and the run crashes with a confusing error.
- Committing an actual code fix to `main` directly "just this once" — the backlog-bookkeeping exception in "Handling BLOCKED" is the *only* case where writing to `main` directly is allowed.
- Sending a notification for "nothing to do" — empty backlog and "branch already outstanding" are silent-stop cases by design; a notification for these would train the human to ignore notifications.
- Using commit ancestry (`git merge-base --is-ancestor`) to decide whether a `loop/*` branch is outstanding — "Squash and merge" breaks this permanently, since the branch's commits never land on `main` verbatim. Step 2 checks PR state via `gh` instead.
- Skipping Step 0's `gh auth status` preflight — if `gh` turns out to be broken, discovering it only when Step 8's `gh pr create` fails leaves an orphaned pushed branch with no PR.
- Skipping the dev-server-up check at the start of Step 7 — every route fails against a dead server, producing a FAIL that has nothing to do with the actual change but still drives Step 9's "needs attention" wording.
- Reporting Step 9's outcome from the code review alone — a passing review with a FAILed verify-site run must still use the "needs attention" message form.
