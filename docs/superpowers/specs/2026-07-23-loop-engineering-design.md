# Loop Engineering — Design Spec

## Purpose

Give Emily a way to have small, well-defined bug/polish fixes worked on autonomously — spec → build → review → PR, on a schedule — without needing to be at her computer. Adapted from a "loop engineering" pattern seen in two YouTube videos (which use Linear + Slack), rebuilt entirely on this project's own existing tools instead of copying tools Emily doesn't have.

## Why this is higher-stakes than a normal feature

Two things: (1) this is Emily's live personal portfolio site — anything reaching `main` is effectively public; (2) this repo already suffered a real incident on 2026-07-23 — two Claude environments (a local VS Code session and a separate cloud session) worked in parallel without syncing, and `main` silently diverged from a feature branch for ~2 days until it surfaced as 5 conflicting files, one of which nearly discarded 250 lines of real content. An unattended, scheduled loop is exactly the kind of thing that could recreate that failure mode. This spec treats that as a first-class constraint throughout, not an afterthought.

## Scope

**In scope for the first loop:** small, well-defined bug/polish fixes — the kind of work done earlier today (lint errors, console warnings, small UI bugs).

**Explicitly out of scope:** open-ended feature work, and content-writing tasks (World stories, Takeaways sections) — those require interviewing Emily for real facts (`write-world-story` and similar are interview-based) and cannot run unsupervised.

**Autonomy ceiling:** the loop may build and verify autonomously, but must **never** merge or push to `main` without Emily's explicit approval — matching how she worked with the assistant all session on 2026-07-23.

**Notification channel:** Claude's native push notification (not Discord/Slack).

## What already exists (reused, not rebuilt)

- `brainstorming` → `writing-plans` → `subagent-driven-development`/`executing-plans`: a working spec→plan→build→review pipeline, used successfully on 2026-07-23 for the persistent-unlock-icon feature. Currently manually triggered — this spec makes it schedulable, not different.
- `.claude/skills/verify-site/verify-site.mjs` — the project's existing automated "review/test" step (real-browser smoke test; console/page/HTTP-error detection). Already supports route scoping via a `ROUTES` env var.
- `.claude/skills/finishing-a-development-branch/SKILL.md` — already always presents a human-facing merge/PR/keep/discard menu and never auto-merges. The loop hands off to Emily doing this herself, later — it is not reimplemented here.
- `.claude/settings.json`'s `SessionStart` hook — contains the git-safety logic (`git fetch origin`, `git merge-base --is-ancestor`) reused verbatim for the loop's own sync check.
- `subagent-driven-development`'s existing model-selection cost discipline and its implementer→reviewer→fix→re-review retry shape, including a per-task spec+quality review and a final whole-branch review — reused directly; no new review pass is added on top (see "PR-delivered review" below).

No backlog/issue tracker exists in the repo today (no `.github/`, no TODO/BACKLOG file). No CI/CD or deploy pipeline exists either (no vercel.json, no GitHub Actions) — merging to `main` and pushing is not confirmed to trigger a live deploy.

**Confirmed by Emily:** `C:\Users\markc\Claude\Scheduled\claude-daily-briefing\SKILL.md` is a routine she set up herself previously. It proves `RemoteTrigger`-based scheduling + artifact delivery genuinely works on her account. It does **not** prove repo/git access, since it's a pure research routine that never touches git or runs code — that remains open (see Open Questions).

## Backlog source

A single, manually-curated markdown checklist at `docs/superpowers/backlog.md`, same plain-docs convention as `specs/`/`plans/`. Emily adds items herself — near-zero setup, no new tool to learn.

- Flat checklist, top-to-bottom priority: `- [ ] <specific, actionable description>`.
- Each item must be specific enough that no human dialogue is required to start (e.g. "mobile nav overlaps logo below 375px," not "fix the header") — see BLOCKED handling below for why.
- Marking an item done happens inside the same branch as its fix. If that branch is later discarded, the item just stays unchecked and gets picked up again — self-correcting.
- **Pre-flight scan takes priority over the manual list**: each iteration runs `npm run lint` + `npx tsc --noEmit` first. If either is red, that failure *is* the iteration's work — ahead of anything in `backlog.md`. (Both are clean as of 2026-07-23 — a safety net for the future, not today's actual first item.)

## Loop mechanics

### The safety invariant

**At most one loop-owned branch may be outstanding (pushed, not yet merged to `main`) at any time.** Every iteration, after the git-sync check, runs `git ls-remote --heads origin 'loop/*'`. If any `loop/*` ref is not yet an ancestor of `origin/main`, skip the iteration entirely — no new branch, no work, no notification. This directly prevents the divergence failure mode from the 2026-07-23 incident, prevents runaway retries on a stuck item, and paces the loop to one thing at a time, always reviewed before the next starts.

### Per-iteration sequence

Brainstorming runs *before* any branch exists — it's a reasoning/interview step, not a code change, so cutting a branch that might just get abandoned at BLOCKED is wasted structure. The branch is only created once there's an actual spec to build from.

1. **Git sync check** — reuse the `SessionStart` hook's logic against `origin/main`. If diverged, stop before any work and notify. Never auto-resolve.
2. **Outstanding-branch check.** If one exists, stop silently, no notification.
3. **Pick the work**: pre-flight lint/tsc scan first; else top unchecked, non-escalated `backlog.md` item; else stop, no notification.
4. **Spec, against current `main`, no branch yet**: run `brainstorming` on the item. BLOCKED → see below. Success → continue.
5. **Branch**: cut `loop/<date>-<slug>` off freshly-fetched `origin/main`. Never touch `main` directly for the actual fix.
6. **Build**: `writing-plans` → `subagent-driven-development`, unmodified — including its own per-task and final whole-branch review.
7. **Verify**: run `verify-site`, scoped per the routing table below.
8. **Push the branch and open a PR** (`gh pr create`, base `main`) — the PR is what makes the work reviewable from Emily's phone/anywhere.
9. **Post `subagent-driven-development`'s already-produced final review verdict as a PR comment** (its `Assessment` section) — the existing review, delivered somewhere she'll see it, not a new check.
10. **Notify** with the PR link + a one-line summary — only for real outcomes, never "nothing to do."

### PR-delivered review, not a duplicate review pass

`subagent-driven-development` already runs a per-task spec+quality review (with fix→re-review retry) and a final whole-branch review before considering work done. A separate reviewer subagent would just re-review already-reviewed work at real extra cost, for no new safety margin — Emily is always the final gate before merge regardless. So: no new review pass. What's genuinely new is *delivery*: today that review ends up in a local file under `.superpowers/sdd/`, which does nothing for reviewing from a phone. Posting its actual verdict to a PR closes that gap. No new model decision is needed either — `subagent-driven-development`'s own guidance already scales reviewer model to the diff.

If the final review doesn't reach approval within 2 fix→re-review cycles (capped tighter than that skill's uncapped default, to bound cost): still push the branch, open the PR, and post the review's actual findings as the comment — Emily gets real diagnostic content, not silence.

**Known blocker:** `gh` CLI is not installed in the local environment (confirmed `gh: command not found`). PR creation cannot work in the Stage 2 dry run without it — installing/authenticating `gh` is a prerequisite, not something to discover mid-run.

### BLOCKED → unblock → retry

State lives inline in `backlog.md` as an HTML comment on the item's line — invisible in normal reading, readable by both the loop and Emily:

```
- [ ] Icon animation on unlock should be smooth <!-- loop-blocked: count=1 first=2026-07-23 last-question="run on mount or only on click?" -->
```

When brainstorming hits BLOCKED:

1. Read any existing `loop-blocked` annotation first.
2. Judge (semantically, not by string match) whether the new blocking question is the same underlying gap as `last-question`, or genuinely different.
3. **Same question again → escalate:** rewrite the annotation to `status=escalated`, notify once (`Item #<N> blocked twice on the same question ("<question>"). Needs your investigation.`). Future iterations skip escalated items silently — no repeat notifications.
4. **Different question, but 2nd+ distinct block within the same calendar week → also escalate**, with a message noting it's likely a full rewrite, not another quick clarification.
5. **Otherwise (first block, or first this week) → notify and stay retriable:** update the annotation (`count`, `last-question`, `first`), and notify with the exact question, a one-line summary of what was tried, and a `vscode://file/C:/Users/markc/Documents/personalprofile/docs/superpowers/backlog.md:<line>` deep link straight to the item.

**Emily's unblock workflow:** open the deep link, add the missing detail to the item text itself (not the annotation), commit **directly to `main`** (see exception below), push. The next iteration fetches the updated `main` and retries.

**Deliberate, narrow exception to "never commit to main":** `.claude/CLAUDE.md`'s Git Workflow rule says never commit directly to `main`. This spec carves out one specific exception, scoped only to `docs/superpowers/backlog.md` bookkeeping — both the loop's own annotation updates and Emily's manual clarifications. No `loop/*` branch exists yet at the blocked stage, these are single-file metadata edits with low realistic collision risk, and the loop always fetches immediately before writing. This exception does not extend to any actual code change, which always goes through a `loop/*` branch and Emily's review.

### verify-site routing and scoping

`verify-site.mjs` already supports route scoping via its `ROUTES` env var (comma-separated, defaults to all 7 known routes). `loop-small-fixes` applies this routing table:

| Backlog item type | Routes passed via `ROUTES` |
|---|---|
| Lint/TypeScript error (pre-flight) | The route(s) where the affected file renders, if determinable; else homepage only |
| Console warning/error naming a component | Every route that renders that component |
| UI bug on a named page | That page, plus homepage if the affected component is site-wide (Navbar, Footer, providers) |
| Styling/dark-mode fix | Homepage + one content-heavy World page (e.g. `/worlds/karate`) |
| Site-wide/performance work | Full sweep — omit `ROUTES` entirely |
| Item tagged `[VERIFY-ALL]` | Full sweep regardless of type — explicit human override |

Default when ambiguous: whatever route(s) the item's text names; if none, homepage-only rather than the full sweep. Remember `MSYS_NO_PATHCONV=1` whenever `ROUTES` is set, per `verify-site/SKILL.md`'s documented Windows/Git-Bash gotcha.

**Viewport testing is a real, currently-unfilled gap** — `verify-site.mjs` has no viewport override today, so a bug like "mobile nav overlaps logo below 375px" can't actually be verified. Add a `VIEWPORT` env var (e.g. `VIEWPORT=375x667`), same pattern as the existing `BASE_URL`/`ROUTES`/`UNLOCK_CODE` vars, parsed once and passed to `browser.newContext({ viewport: {...} })`. `loop-small-fixes` sets it whenever an item mentions "mobile," a pixel width, or a breakpoint.

## Stop/notify table

| Situation | Action |
|---|---|
| Backlog empty (pre-flight also clean) | Stop, no notification |
| A loop branch is already outstanding | Stop, no notification |
| An item is `status=escalated` | Skip silently, no re-notification |
| `main` diverged at sync check | Stop before any work, **notify** |
| First BLOCKED on an item (this week) | Stop, **notify** with question + tried + deep link, annotate for retry |
| Second BLOCKED (same question, or 2nd distinct this week) | Escalate: mark `status=escalated`, **notify** once |
| Build + verify succeed, review approves | PR opened with approval comment, stop before merge, **notify** with PR link |
| Build/verify fails, or review doesn't reach approval within 2 cycles | Stop; PR opened with review findings as the comment; **notify** with PR link + what failed |

**When build/verify/review fails**, Emily's options (PR already open with diagnostics): edit the backlog item + commit to `main` for a fresh retry; manually fix the code directly on the PR's branch and push; or close the PR and delete the branch to discard the attempt, leaving the item unchecked.

## Safety rails and cost

- One backlog item per fire — never drain the whole list in one run.
- Implementer subagents default to the cheapest capable tier per `subagent-driven-development`'s existing guidance; state the model explicitly.
- `CronCreate` (session-scoped scheduling option) auto-expires recurring jobs after 7 days — an already-enforced backstop.
- `RemoteTrigger` has no stated auto-expiry/quota in its schema, and the one confirmed example doesn't exercise this either — standing rule to check the routine monthly rather than assume a built-in bound.
- Conservative cadence: weekly, not daily, to start.

## Staged rollout

1. **Stage 0 — Formalize** (this document + its paired plan).
2. **Stage 1 — Build scaffolding, merged normally, no automation yet.** Prerequisite: install and authenticate `gh` CLI. Create `docs/superpowers/backlog.md`, `.claude/skills/loop-small-fixes/SKILL.md`, and add `VIEWPORT` to `verify-site.mjs`. Lands on `main` through normal review.
3. **Stage 2 — Manual dry run.** One real backlog item, Emily present, no `CronCreate`/`RemoteTrigger` yet. Must run cleanly before proceeding.
4. **Stage 3 — `CronCreate` test (optional).** Multi-hour interval, session open, bounded by the tool's 7-day expiry.
5. **Stage 4 — `RemoteTrigger` for genuine unattended scheduling.** Only after Stage 2 (ideally 3). Read the full `schedule` skill first. Confirm the routine's execution environment has repo/push access and can run the dev server + Playwright before trusting an unattended fire.
6. **Stage 5 — Ongoing.** Monthly cost check-in; Emily runs `finishing-a-development-branch` herself on notification.

## Open questions

1. `RemoteTrigger`'s real persistence/quota behavior beyond the raw API shape.
2. Whether the routine execution environment has this repo checked out with push access and can run the dev server + Playwright.
3. Whether the `PushNotification` tool is the right delivery path from a headless routine, vs. the routine system's own completion mechanism.
4. Whether `git`/`gh` CLI are available in that environment.

## Testing plan

- Stage 1: `npx tsc --noEmit` + `npm run lint` clean after adding the new skill file (no code changes expected to affect either).
- Stage 2: the manual dry run itself is the verification — every per-iteration step actually happens (fresh branch, real spec/plan docs, `verify-site` run per the routing table, a real PR opened via `gh pr create`, the review verdict posted as a PR comment, a real push notification received, nothing touching `main` except the explicitly-scoped backlog exception).
- Stage 3: confirm the `CronCreate` job appears in `CronList`, fires on schedule, self-expires at 7 days.
- Stage 4: confirm via `RemoteTrigger` `get`/`list` that the routine is registered, then confirm a manually-triggered `run` completes the full pipeline and a notification arrives — before ever letting the cron fire unattended.
