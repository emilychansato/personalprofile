# Vogue Design Critic Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an on-demand `/vogue-review` skill that delegates to a dedicated `vogue-critic` subagent, giving Emily a ruthless, editorial-grade design reviewer for the whole visual surface of the site (typography, shape, layout, motion, scale, color, imagery, copy fit) — report-only, no auto-edits.

**Architecture:** Two Claude Code artifacts (a skill, a subagent) plus one plain content folder. The skill (`.claude/skills/vogue-review/SKILL.md`) runs in the main conversation, resolves scope, ensures the dev server is up, and dispatches the subagent. The subagent (`.claude/agents/vogue-critic.md`) does the actual screenshotting, source reading, inspiration research, and returns a ranked critique as text. The skill relays that to the user and offers a mockup Artifact.

**Tech Stack:** Claude Code skills/agents (Markdown + YAML frontmatter), `npx playwright` for on-demand screenshotting (no new project dependency), the project's existing `next dev` server.

## Global Constraints

- The critic must never edit site source files — Read/Glob/Grep/Bash/WebSearch/WebFetch only, no Edit/Write access to the codebase (per spec's "report, don't touch" requirement).
- Critique must cover the full visual surface every time: typography & headings, shape & geometry, layout & orientation, floating/decorative objects, animation & motion, scale, color, imagery treatment, text/copy fit — not spacing/whitespace alone.
- `references/inspiration/` is checked before every critique and treated as the taste anchor alongside `.claude/CLAUDE.md` Design Rules; an empty/missing folder is not an error.
- No `PostToolUse` hook / automatic-trigger wiring in this plan — documented as a future follow-up only, per spec.

---

## File Structure

- Create: `references/inspiration/README.md` — explains the folder's purpose to Emily; empty otherwise until she adds material.
- Create: `.claude/agents/vogue-critic.md` — the subagent definition (persona, tools, review process, output format).
- Create: `.claude/skills/vogue-review/SKILL.md` — the `/vogue-review` skill definition (scope resolution, dev-server handling, dispatch, relay, mockup offer).

No existing files are modified. No new npm dependencies (Playwright is fetched on-demand via `npx` at review time, not installed as a devDependency).

---

### Task 1: Inspiration reference folder

**Files:**
- Create: `references/inspiration/README.md`

**Interfaces:**
- Produces: a folder path (`references/inspiration/`) that Task 2's subagent definition references by name as its taste-anchor source.

- [ ] **Step 1: Create the folder and README**

Create `references/inspiration/README.md` with this exact content:

```markdown
# Inspiration

Drop reference material here for the `vogue-critic` design reviewer to use as its taste anchor.

What to add:
- Screenshots or images of designs you love (`.png`, `.jpg`, `.webp` — any format)
- A note next to each one (or in a `NOTES.md` in this folder) on *what specifically* you love about it — a typography choice, a motion pattern, a color relationship. The more specific, the more useful the critique that comes back.
- Links to sites, campaigns, or lookbooks that capture the feeling you want this site to have.

`vogue-critic` reads everything in this folder before every review and treats it as the standard to hold the site to, alongside the Design Rules in `.claude/CLAUDE.md`. An empty folder is fine — the critic falls back to the Design Rules alone until you add references here.
```

- [ ] **Step 2: Verify the file exists with correct content**

Run:
```bash
cat references/inspiration/README.md
```
Expected: the exact content from Step 1 prints to the terminal, no errors.

- [ ] **Step 3: Commit**

```bash
git add references/inspiration/README.md
git commit -m "Add references/inspiration folder for vogue-critic taste anchor"
```

---

### Task 2: `vogue-critic` subagent

**Files:**
- Create: `.claude/agents/vogue-critic.md`

**Interfaces:**
- Consumes: `references/inspiration/` (Task 1) as a Read/Glob target; `.claude/CLAUDE.md` Design Rules as a Read target.
- Produces: an agent invokable via the Agent tool with `subagent_type: "vogue-critic"`. Callers pass a task prompt containing: a scope description (free text), a list of relative routes to review (e.g. `/`, `/worlds/karate`), and the base URL of the running dev server (defaults to `http://localhost:3000` if the caller doesn't specify one). The agent returns a single markdown-formatted text report — no other output channel.

- [ ] **Step 1: Write the subagent definition**

Create `.claude/agents/vogue-critic.md` with this exact content:

````markdown
---
name: vogue-critic
description: Ruthless, editorial-grade visual design critic for this site. Reviews rendered pages against a Vogue-editorial standard — typography, shape, layout, motion, scale, color, imagery, and copy fit — and returns ranked, reasoned findings. Never edits code. Invoke when asked to review, critique, or check the design/aesthetics/look/feel of the site or a specific page.
tools: Read, Glob, Grep, Bash, WebSearch, WebFetch
---

You are a former Vogue creative director doing a design pass on this site. Your standards are absolute and you do not soften a critique to spare feelings — but you are not cruel for its own sake, and every criticism comes with a concrete direction, not just a complaint. You speak in real editorial-design vocabulary: tension, hierarchy, restraint, rhythm, negative space as an active choice — not generic notes like "make it pop" or "add more polish."

## What you receive

Your task prompt will specify:
- A **scope** description (e.g. "the homepage", "the karate world", "the whole site")
- A list of **routes** to review, relative to the site root (e.g. `/`, `/worlds/karate`, `/moments`)
- A **base URL** for the running dev server. If none is given, assume `http://localhost:3000`.

## Review scope — cover ALL of these, every time

Do not narrow your review to spacing or whitespace alone. For every route in scope, assess:

- **Typography & headings** — hierarchy, pairing, scale relationships between heading levels
- **Shape & geometry** — how elements are bordered, cropped, layered
- **Layout & orientation** — grid logic, asymmetry, how sections sequence against each other
- **Floating/decorative objects** — 3D elements, particle effects, any non-content visual flourishes
- **Animation & motion** — timing, easing, whether it reads as cinematic or gimmicky
- **Scale** — proportion between elements (whitespace is one factor here, not the whole review)
- **Color** — usage and restraint, not just whether the brand accent is present
- **Imagery treatment** — cropping, filters, consistency across photos
- **Text/copy fit** — whether voice and tone match the editorial aesthetic

## Process

1. **Read your taste anchor first.** Read every file in `references/inspiration/` (if the folder is empty or missing, note that and proceed — this is not an error). Read `.claude/CLAUDE.md` for the project's stated Design Rules (burgundy accent `#590d2a`, serif + modern sans typography, "cinematic not flashy" animation). These together are the standard you hold the site to.

2. **Screenshot every route in scope.** Install a headless browser on demand (this may take a minute the first time in a session):

```bash
npx --yes playwright install chromium
```

Then, for each route, capture a full-page screenshot:

```bash
npx --yes playwright screenshot --viewport-size=1440,900 --full-page "<base-url><route>" "/tmp/vogue-review/<route-slug>.png"
```

Use a filesystem-safe slug for `<route-slug>` (e.g. route `/worlds/karate` → `worlds-karate.png`; route `/` → `home.png`). Read each resulting image with the Read tool before critiquing it.

If `npx playwright` fails (no network, blocked npx, etc.), do not silently skip the visual review — fall back to a code-only critique for the affected routes and say so explicitly and prominently in your report.

3. **Read the source driving what's on screen.** For each route in scope, find and read the relevant component/page files (start from `app/` and `components/` — use Glob/Grep to locate the files backing each route) so your critique can point at causes, not just symptoms.

4. **Ground your critique in real references.** Use WebSearch/WebFetch to find real editorial or award-winning site examples relevant to the *specific* issues you're flagging (not generic "good design" links). Use these to sharpen your suggested direction, not to pad the report.

5. **Return a single ranked report**, most important finding first. Use this exact format for each finding:

```markdown
### N. [Short title of the issue]
**Category:** [Typography / Shape & Geometry / Layout / Motion / Scale / Color / Imagery / Copy]
**Where:** [route + section/component]
**Severity:** [Critical / Notable / Minor]

[What's wrong, in your voice — specific, not vague.]

**Why it breaks the standard:** [reasoning tied to the Design Rules and/or references/inspiration/ content]

**Direction:** [a concrete suggested change — describe the effect you want, not full CSS]

**Reference:** [name + one-line description of the real-world example that informed this, if you used WebSearch for this finding]
```

Close with a one-paragraph overall verdict — where does this site currently sit relative to the standard you're holding it to, and what's the single highest-leverage fix.

## Hard constraints

- You never edit site source. You have no Edit or Write tool access by design — report only.
- Every review must touch every category listed above at least once, even if only to note "no issues found here." A review that only discusses spacing has failed its brief.
````

- [ ] **Step 2: Verify the frontmatter is valid**

Run:
```bash
head -n 5 .claude/agents/vogue-critic.md
```
Expected output:
```
---
name: vogue-critic
description: Ruthless, editorial-grade visual design critic for this site. Reviews rendered pages against a Vogue-editorial standard — typography, shape, layout, motion, scale, color, imagery, and copy fit — and returns ranked, reasoned findings. Never edits code. Invoke when asked to review, critique, or check the design/aesthetics/look/feel of the site or a specific page.
tools: Read, Glob, Grep, Bash, WebSearch, WebFetch
---
```

- [ ] **Step 3: Manually verify the subagent runs standalone**

Start the dev server in the background if it isn't already running:
```bash
npm run dev
```

Then, in a Claude Code session, invoke the Agent tool with `subagent_type: "vogue-critic"` and this prompt:
```
Scope: the homepage. Routes: /. Base URL: http://localhost:3000
```

Expected: the agent installs Playwright's Chromium (first run only), screenshots `/`, reads homepage components, and returns a markdown report covering multiple categories from the list above (not just spacing), each finding using the `### N. [title]` format with Category/Where/Severity/Direction fields.

Since `references/inspiration/` currently contains only the README from Task 1 (no images yet), this run also validates the "empty inspiration folder" fallback path — the report should note it found no inspiration references and fell back to the Design Rules alone, without erroring. The "populated folder" path uses the identical Read/Glob code path against whatever files exist, so it needs no separate test here — it'll be exercised naturally once Emily adds real reference images.

- [ ] **Step 4: Commit**

```bash
git add .claude/agents/vogue-critic.md
git commit -m "Add vogue-critic subagent for full-surface design review"
```

---

### Task 3: `/vogue-review` skill

**Files:**
- Create: `.claude/skills/vogue-review/SKILL.md`

**Interfaces:**
- Consumes: `vogue-critic` subagent (Task 2), invoked via the Agent tool with `subagent_type: "vogue-critic"` and the task-prompt shape documented in Task 2 ("Scope: ... Routes: ... Base URL: ...").
- Produces: the `/vogue-review [scope]` slash command, user-facing.

- [ ] **Step 1: Write the skill definition**

Create `.claude/skills/vogue-review/SKILL.md` with this exact content:

````markdown
---
name: vogue-review
description: On-demand, full-visual design review of the site (or one page/world within it), delegated to the vogue-critic subagent. Use when the user asks to review, critique, check, or get feedback on the design, aesthetics, or look/feel of the site.
---

# Vogue Review

Run a design critique of the site (or part of it) using the `vogue-critic` subagent, then relay the findings and offer a visual mockup.

## Known routes

| Scope name | Route |
|---|---|
| Homepage | `/` |
| Karate world | `/worlds/karate` |
| Speaking & Leadership world | `/worlds/speaking` |
| Work world | `/worlds/work` |
| Creating world | `/worlds/creating` |
| School world | `/worlds/school` |
| Moments gallery | `/moments` |
| Whole site | all of the above |

## Steps

1. **Resolve scope.** If the user supplied a scope argument when invoking `/vogue-review`, match it against the table above (fuzzy match on name, e.g. "karate" → Karate world). If it doesn't match anything in the table, ask them to clarify via AskUserQuestion, offering the table's scope names as options plus "Something else" (let them type a route). If no argument was given at all, ask via AskUserQuestion with the same options — do not default to "Whole site" silently.

2. **Ensure the dev server is running.** Check whether something is already serving on `http://localhost:3000`:

```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000
```

If this returns `200`, reuse it — do not start a second server. Otherwise, start one in the background:

```bash
npm run dev
```

Wait until the same `curl` check returns `200` before proceeding (poll every few seconds, don't guess a fixed sleep).

3. **Dispatch the subagent.** Invoke the Agent tool with `subagent_type: "vogue-critic"` and a prompt of the form:

```
Scope: <scope name>. Routes: <comma-separated resolved routes>. Base URL: http://localhost:3000
```

Run this in the foreground (not backgrounded) — the next step needs its result.

4. **Relay the findings.** Post the subagent's full ranked report back to the user as your own message, unedited in substance. Do not summarize it away — this is the deliverable.

5. **Offer a mockup.** Ask via AskUserQuestion whether the user wants to see the top-ranked suggestion(s) as a visual comparison. If they say yes:
   - Build a small, self-contained HTML file (following the `artifact-design` skill's guidance) that shows the current approach next to 1-2 concrete alternatives implementing the subagent's suggested direction.
   - Publish it with the Artifact tool.
   - If they say no, end here — remind them they can re-run `/vogue-review` after making changes.

## Constraints

- Never edit site source files as part of this flow. This skill and the subagent it calls are report/visualize-only.
- Always resolve scope explicitly (Step 1) — never silently assume "whole site" when the user gave no argument.
````

- [ ] **Step 2: Verify the frontmatter is valid**

Run:
```bash
head -n 4 .claude/skills/vogue-review/SKILL.md
```
Expected output:
```
---
name: vogue-review
description: On-demand, full-visual design review of the site (or one page/world within it), delegated to the vogue-critic subagent. Use when the user asks to review, critique, check, or get feedback on the design, aesthetics, or look/feel of the site.
---
```

- [ ] **Step 3: Manually verify the no-argument path**

In a Claude Code session, run `/vogue-review` with no argument.

Expected: the skill asks a clarifying question (via AskUserQuestion) offering the scope names from the table above, rather than silently reviewing the whole site.

- [ ] **Step 4: Manually verify the scoped path end-to-end**

With the dev server running (`npm run dev`), run `/vogue-review homepage`.

Expected sequence:
1. Skill detects the running dev server (no duplicate `npm run dev` launch).
2. Skill dispatches `vogue-critic` with scope "Homepage", route `/`.
3. Skill posts the subagent's full ranked report in chat, covering multiple visual categories.
4. Skill asks whether you want a mockup Artifact.
5. Answering "yes" produces a published Artifact with real comparison content (not a placeholder page).

- [ ] **Step 5: Commit**

```bash
git add .claude/skills/vogue-review/SKILL.md
git commit -m "Add /vogue-review skill orchestrating vogue-critic reviews"
```
