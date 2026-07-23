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

Capture its startup output and read the actual port from the line it prints like `Local: http://localhost:PORT` — do not assume 3000, since Next.js auto-increments to the next free port if 3000 is taken by something else. Use that captured port for the base URL. Wait until `curl -s -o /dev/null -w "%{http_code}" http://localhost:<captured-port>` returns `200` before proceeding (poll every few seconds, don't guess a fixed sleep).

3. **Dispatch the subagent.** Invoke the Agent tool with `subagent_type: "vogue-critic"` and a prompt of the form:

```
Scope: <scope name>. Routes: <comma-separated resolved routes>. Base URL: http://localhost:<port from Step 2>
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
