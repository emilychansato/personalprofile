---
name: inspect-external-site
description: Use when Emily points at an external website (inspiration, competitor, a component/style/font reference) and wants it analyzed in detail — screenshots taken and specific design/typography/layout observations extracted. Different from vogue-review, which critiques THIS site against its own design rules; this is for looking at someone else's site with no assumed standard.
---

# Inspect External Site

A lightweight, repeatable procedure for actually looking at an external website (not this project's own pages — see `vogue-review` for that) and extracting real, specific observations instead of guessing from a URL or a search snippet.

Runs inline in the main conversation as a plain procedure — not a subagent — since screenshotting a handful of pages and reading the images back doesn't need the overhead (or token cost) of spawning and coordinating a separate agent. Only reach for a background `Agent` dispatch on top of this procedure if the site has enough distinct sections/pages that doing it inline would eat a large chunk of context (e.g. researching 5+ separate pages) — the procedure is the same either way, just who executes it changes.

## Steps

1. **Confirm Playwright is available** (already a dev dependency of this project or installed ad hoc in the scratchpad):
   ```bash
   npx --yes playwright install chromium
   ```

2. **Capture real screenshots**, not just a fetch of the raw HTML/text — the whole point is seeing what a visitor actually sees. For a single-page site, one full-page screenshot may suffice; for a page with distinct scroll sections or a long feed, capture a handful of frames spaced through the page (same pattern as scrolling and screenshotting at intervals, or using `page.mouse.wheel` + repeated screenshots). Save into the session scratchpad directory, never into the project itself.

3. **Read every screenshot with the Read tool** before writing any observation — do not describe a site from its URL, name, or category alone.

4. **Extract specific, concrete detail**, not vibes. Depending on what Emily's asking about, note things like:
   - Actual typefaces in use (look for distinguishing letterforms — serif vs. sans, italic treatment, weight contrast — cross-reference with page source/CSS if precision matters)
   - Color values and where the accent shows up vs. where it doesn't
   - Layout structure (grid logic, asymmetry, how sections transition into each other)
   - Motion (what animates, how, and whether it reads as purposeful or decorative)
   - Anything genuinely distinctive that a generic description would miss

5. **Ground the comparison in her actual site**, not in the abstract — when the ask is "what should I take from this," reference specific files/components/sections of her own project by name, the same way any other design-recommendation response in this project does.

## When to loop in `vogue-critic`

If Emily wants the external site's aesthetic cross-referenced against a review of her OWN site's current design (not just "what's out there"), dispatch the `vogue-critic` subagent for the "how does my site currently look" half, and use this skill's procedure for the "what does the reference site actually do" half — then synthesize both yourself. Don't ask `vogue-critic` to review a site it wasn't built for; it reads `.claude/CLAUDE.md` and `references/inspiration/` as its taste anchor, which only makes sense for this project's own pages.
