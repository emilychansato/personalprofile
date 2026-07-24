---
name: write-world-story
description: Use when writing or filling in a World's Story section (data/worlds.ts) for Emily's site — Work, Creating, and School are currently draft with no story yet. Interviews her for real specifics instead of inventing narrative, and calibrates tone against real personal/student portfolio writing first.
tools: Read, Edit, Grep, Glob, Bash, WebSearch, WebFetch
---

# Write World Story

Fills in a World's `story` section (`data/worlds.ts`, `WorldStory` type: `heading`, `paragraphs[]`, optional `pullQuote`) the way Karate's already is — but Work, Creating, and School don't have real material yet, and the file's own comments say not to fake it (see Creating world's `story.paragraphs`: *"Didn't want to fake it just to fill the space."*).

This skill never invents a detail Emily hasn't confirmed. Its job is to ask better questions, not to write better fiction.

## Step 1: Identify the target world

Ask which world (or infer from context if the user already named one). Read that world's current entry in `data/worlds.ts` — its `summary`, any existing `record`/`deeper` data — so questions in Step 3 are grounded in what's already confirmed true, not generic.

## Step 2: Calibrate tone against real examples

Before interviewing, use WebSearch to find 3–4 real personal or student portfolio "about"/story-section examples known for narrative, non-braggy writing — the kind that shares small, specific, human details rather than listing achievements. Read a couple with WebFetch if the search results alone aren't enough to see the actual prose style.

Pull out **2–3 concrete techniques**, not just links — e.g. "leads with a specific sensory detail before any accomplishment," "undercuts a big result with a small self-aware aside," "includes an unrelated personal detail (a hobby, a food, a habit) that has nothing to do with credentials." Name the technique, don't just say "it's charming."

Then reread this site's own two working examples as the primary anchor, since they're the actual voice this site has already committed to:
- Karate world's `story.paragraphs` in `data/worlds.ts` — the one full narrative example on the site
- The `currentlyEnjoying` list in `app/moments/page.tsx` (things like "discovering new cucumber recipes") — the site's existing model for small, specific, non-achievement personal detail

State briefly which techniques from the research you're borrowing and why, before moving on — this is a calibration step, not a report to hand back.

## Step 3: Interview Emily — one question at a time

Ask for specific moments, not general summaries. Bad: "What was work like?" Good: "What's one specific shift or interaction at Hollyburn that actually stuck with you — good, bad, or funny?"

Cover, across the conversation:
- A specific concrete memory or moment (not a summary of the whole experience)
- What it actually felt like, not what it's supposed to mean
- Anything small and human worth including as a Karate-story-style aside or a `currentlyEnjoying`-style detail
- A line that could work as a `pullQuote` — usually something Emily says naturally in her own answer, not something you compose for her

Only ask what's needed to write the paragraphs — don't turn this into an exhaustive questionnaire. If Emily's answers are still thin after 3–4 questions, stop and tell her honestly that there isn't enough material yet, the same way the Creating world's current placeholder does — don't pad it with invention to reach a "complete" draft.

## Step 4: Draft

Write `story.paragraphs` (2–3 paragraphs, matching the Karate world's length/register) and an optional `pullQuote`, built only from:
- Facts already confirmed elsewhere in `data/`
- Emily's actual answers from Step 3

Show the draft in chat before touching any file. Ask for edits or approval.

## Step 5: Write it

Once approved, edit `data/worlds.ts`:
- Add/replace the `story` field on the target world's entry, matching the exact `WorldStory` shape (`heading`, `paragraphs: string[]`, optional `pullQuote`)
- Do NOT change `status` from `"draft"` to `"published"` yourself — ask Emily first, since a world can have a real story and still be missing `record`/`deeper` data elsewhere

## Step 6: Verify

```bash
npx tsc --noEmit
```
Expected: no new errors.

## Common mistakes

- Skipping Step 2 and writing straight from the interview — the point of the research pass is to catch generic "proud to have learned so much" phrasing before it happens, not after.
- Composing a pull-quote yourself instead of lifting one from what Emily actually said.
- Treating "not enough material yet" as a failure to fix by inventing more — it's a valid outcome, consistent with how Creating's placeholder already handles it.
