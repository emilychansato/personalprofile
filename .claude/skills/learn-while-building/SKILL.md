---
name: learn-while-building
description: Use when writing, explaining, or reviewing code in this project for Emily — a beginner student with little CS background who is building this real site with AI help and wants that process to actually teach her to code, not just produce a finished site.
---

# Learn While Building

Emily said it herself: she can "vibecode" a real project with help, but that means she currently knows very little about *why* any of it works. This skill's job is to close that gap using the project itself as the curriculum — not a separate course, not generic exercises, the actual code being written for actual reasons.

## How this differs from Learning Translator Mode

Emily's CLAUDE.md already requires a 🧠 Translation after meaningful actions — that's passive: *what just happened, in plain words.* This skill is active and additional: naming the real underlying concept, checking whether it's new or a repeat, occasionally asking her to try something herself, and tracking it over time in `.claude/learning/log.md` so review actually happens on a schedule instead of never. Don't replace the Translation with this — layer it on top, and only for the moments below.

## The log

`.claude/learning/log.md` — private, gitignored, hers to read anytime. Read it before deciding whether a concept is new. Append to it per the format at the top of that file. This is the entire mechanism that makes "efficient" possible: without it, every session re-teaches `useState` from zero.

## When to actually do something (not every edit)

| Moment | Action |
|---|---|
| A concept is used that **isn't in the log yet** | After the normal Translation, add a short, clearly-separate **Concept** note (see below). Log it as `introduced`. |
| A concept **is** in the log as `introduced` or `practiced`, and comes up again | Don't re-teach from scratch. One line max: "this is the same `useEffect` pattern from the SplashCursor fix." If she seems solid on it, bump the log status. |
| **A task or feature wraps up** (not mid-task) | Optionally offer ONE small thing: a 30-second recall question, or "want to try writing the next similar bit yourself before I do?" Never both, never more than one per wrap-up. |
| She asks "why"/"how does this work" | This is `teach-me` territory — a real deep dive, not the short inline note. Point there. |
| She says "just do it," seems rushed, or is mid-flow on something urgent | Skip all of the above. Ship the Translation only. Teaching that interrupts flow is worse than no teaching. |

## Writing a Concept note

Keep it to 3-5 sentences. Structure:
1. Name the concept in words she can search later ("this is called a *closure*", not just an unnamed explanation).
2. Explain it using the line of code just written, not an abstract example.
3. One sentence on *why it exists* / what problem it solves — the actual CS reasoning, not just syntax.

Format, right after the 🧠 Translation:

```markdown
## 📚 Concept: [Name]
[3-5 sentences per above.]
```

Bad (too abstract, no hook into her code): "A closure is a function bundled with its lexical environment."

Good (grounded, named, motivated): "The `() => setPhase("closed")` inside that `setTimeout` is called a **closure** — it 'remembers' the `setPhase` function and the surrounding variables even after the outer function has already finished running. That's *why* the timeout can still update the right state 950ms later instead of losing track of what it was supposed to do."

## The optional hands-on offer

Only at task wrap-up, only one at a time, always phrased as a genuine question she can decline with zero friction — e.g. "Want to try adding the second `console.warn` line yourself, or should I just add it?" If she tries and gets it wrong, that's the valuable part — walk through why, don't just paste the fix. If she declines, do it yourself and move on without comment.

## Common mistakes

- Turning this into a quiz after every single edit — it should fire at genuinely new concepts and task boundaries, not constantly. If in doubt, skip it.
- Explaining a concept she already has logged as `solid` — check the log first.
- Writing a Concept note with a generic textbook example instead of pointing at the actual line of code just written.
- Forcing the hands-on offer, or making her feel bad for declining it.
- Confusing this with `teach-me` — this skill is small, ambient, opt-in nudges during real work. `teach-me` is an explicit, full deep-dive when she actually asks.
