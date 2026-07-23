# Vogue Design Critic — Design Spec

## Purpose

Give Emily an on-demand (and, later, automatic) design reviewer for the site — an opinionated, editorial-grade critic that judges the *entire* visual language against a Vogue-editorial standard, not just spacing/whitespace. It reports ranked, reasoned findings and, on request, produces visual mockup options as Artifacts. It never edits code directly.

## Scope of critique

Every review covers the full visual surface, not a subset:

- Typography & headings — hierarchy, pairing, scale relationships between heading levels
- Shape & geometry — borders, cropping, layering
- Layout & orientation — grid logic, asymmetry, how sections sequence against each other
- Floating/decorative objects — 3D elements, particle effects, non-content visual flourishes
- Animation & motion — timing, easing, cinematic vs. gimmicky
- Scale — proportion between elements (whitespace is one factor among these, not the whole review)
- Color — usage and restraint, not just presence of the brand accent
- Imagery treatment — cropping, filters, consistency across photos
- Text/copy fit — whether voice and tone match the editorial aesthetic

## Architecture

Two pieces working together:

### 1. `/vogue-review [scope]` skill

Lives in `.claude/skills/vogue-review/SKILL.md`. Runs in the main conversation — this is the interactive entry point.

- If invoked with a scope argument (e.g. "the karate world", "the homepage"), reviews that.
- If invoked with no argument, asks the user what to point it at (via a single multiple-choice question: e.g. Homepage / A specific World page / Moments gallery / Whole site) rather than assuming whole-site.
- Ensures the dev server is running (checks for an existing `next dev` process on the expected port before starting a new one).
- Dispatches the `vogue-critic` subagent (via the Agent tool) with: the resolved scope, the routes/files it maps to, and a pointer to `references/inspiration/` and `.claude/CLAUDE.md` Design Rules.
- Relays the subagent's ranked findings back to the user in chat, unedited in substance.
- Asks (via AskUserQuestion) whether the user wants visual mockups of the top suggestions as Artifacts.
- If yes, builds a small HTML comparison/mockup file and publishes it via the Artifact tool (following the `artifact-design` skill for styling guidance).
- Makes no code edits at any point in this flow.

### 2. `vogue-critic` subagent

Lives in `.claude/agents/vogue-critic.md`.

**Persona:** Ex-Vogue creative director — sharp, opinionated, zero sugarcoating, treats sloppy design as a personal offense, but constructive rather than cruel. Speaks in real editorial-design vocabulary (tension, hierarchy, restraint, rhythm) rather than generic "make it pop" notes.

**Tools:** Read, Glob, Grep, Bash (for dev-server checks and screenshotting), WebSearch, WebFetch. No Edit/Write access to site source — critique-only by design, matching Emily's "report, don't touch" requirement.

**Process:**
1. Reads `references/inspiration/` (if present) and `.claude/CLAUDE.md` Design Rules as its taste anchor before forming any opinion.
2. Screenshots the rendered page(s) in scope via a headless browser driven through `npx playwright` (fetched on-demand at review time — the project has no screenshot tooling installed, so the first run in a session will be slower while it downloads).
3. Reads the relevant component/CSS source for the scoped pages to understand what's driving what's on screen.
4. Runs a web search for real editorial/award-winning site references relevant to the specific issues it's flagging, to ground critique in concrete comparisons rather than vibes.
5. Returns a **ranked list of findings**, most important first. Each finding includes: what's wrong, which visual category it falls under (typography, motion, color, etc.), why it breaks the Vogue-editorial standard, severity, a concrete suggested direction, and any inspiration reference that informed the suggestion.

## Inspiration folder

New folder: `references/inspiration/`, distinct from the existing `references/` (which holds code prototypes like `moments-preview-section.html`). Emily can drop in screenshots, images, or a markdown file with links and notes on designs she loves and why. The `vogue-critic` subagent always checks this folder first, before critiquing — it's the taste anchor that lets her calibrate the critic's opinions over time without editing the agent definition. Empty at first; the agent should treat an empty/missing folder as "no inspiration on file yet" and fall back to the Design Rules alone, not throw an error.

## Error handling

- **Dev server already running:** detect an existing process on the expected port and reuse it instead of starting a duplicate.
- **`npx playwright` unavailable** (no network, blocked npx): fall back to a code-only critique for that pass and say so explicitly in the report, rather than silently skipping the visual categories.
- **Ambiguous or nonexistent scope** (e.g. user names a page that doesn't exist): the skill asks for clarification via AskUserQuestion instead of guessing.
- **Empty inspiration folder:** treated as normal, not an error — critic falls back to Design Rules only.

## Not building now (documented follow-up)

Once Emily trusts the critic's judgment, a `PostToolUse` hook on Edit/Write for component/CSS files can invoke the `vogue-critic` subagent directly on file changes, skipping the interactive scope-selection step in the skill. Out of scope for this build; flagged here so it isn't lost.

## Testing plan

Manual validation after build:
- `/vogue-review homepage` — confirms scope resolution, dev-server reuse/start, screenshot capture, and report format.
- `/vogue-review` with no argument — confirms the clarifying question fires correctly.
- A run with `references/inspiration/` populated vs. empty — confirms both paths work without erroring.
- Accepting the "want mockups?" prompt — confirms an Artifact gets published with real comparison content, not a placeholder.
