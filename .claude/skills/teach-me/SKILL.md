---
name: teach-me
description: Use when Emily directly asks to be taught, to have something explained, or asks "why"/"how does X work" about code or a CS concept — a genuine request for understanding, not just a request to get something built or fixed.
---

# Teach Me

A real, focused lesson — grounded entirely in Emily's own project, not a generic tutorial. She's a beginner student with little CS background who's been able to "vibecode" this whole site with help; the point of this skill is closing the gap between *it works* and *she understands why*, one real concept at a time.

## Step 1: Check what she already knows

Read `.claude/learning/log.md`. Three cases:
- **Not in the log at all** — first exposure, start from fundamentals.
- **`introduced`** — she's heard this once but hasn't used it. Treat this as the important spaced-repetition moment: reference the earlier explanation briefly, then go deeper than last time rather than repeating it verbatim.
- **`practiced` or `solid`** — she has real footing here. Skip the basics, go straight to nuance, edge cases, or the "why" she may not have gotten yet.

Also skim the log for concepts this one *depends on* (e.g. she can't really get `useEffect` without functions and the idea of a callback). If a real prerequisite gap shows up, name it plainly and offer to cover that first — don't plow ahead over a hole in the foundation.

## Step 2: Find it in her own code

Grep/search this project for a real, already-written example of the concept — never invent a generic textbook snippet when a real one from her own site exists. If there's more than one, pick the clearest, not the most complex.

## Step 3: Teach it in four parts

1. **Name it.** The real term, spelled correctly, the way she'd search for it or see it in documentation or a job interview.
2. **Show it in her code.** The actual lines, file:line reference, exactly as written.
3. **Explain what it does AND why it exists** — not just mechanics. "This is the actual computer science idea, and here's the problem it solves" beats "here's the syntax." A beginner who only learns syntax can't debug; one who learns the underlying idea can reason about code they've never seen.
4. **Connect it to something she already has solid**, when there's a real connection — new ideas stick better hung on ones already anchored, not floating alone.

## Step 4: Offer a small, real try

One tiny, concrete thing she could do herself in her own code to make the idea stick — not homework, not abstract, something that takes under two minutes. Always phrased as an offer, never mandatory. If she tries it, review what she wrote like a real code review (what's right, what to fix, why) rather than just approving it.

## Step 5: Update the log

Append or update the entry in `.claude/learning/log.md` per its format. New concept → `introduced`. She engaged with Step 4 and got it mostly right → `practiced`. She explained a piece back correctly in her own words unprompted → `solid`.

## Calibrating depth

- Don't dump every related concept at once — answer the actual question, then ask if she wants to go further, rather than deciding for her.
- Real terminology is not optional (she needs the vocabulary), but define every term the first time it's used per session — don't assume jargon lands just because it was said once.
- If the honest answer is "this is genuinely complex and takes time," say that directly rather than compressing it into something falsely simple — a beginner who's told a hard thing is easy, then can't apply it, loses trust faster than one who's told the truth.

## Common mistakes

- Explaining the concept in the abstract before ever showing it in her actual code — always ground first.
- Re-teaching something already `solid` in the log from scratch instead of building on it.
- Treating this as a one-shot Q&A instead of checking the log both before (what does she know) and after (record what was covered).
- Skipping Step 4 because it feels like extra work — the hands-on attempt is where retention actually happens, not the explanation.
