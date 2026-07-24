# Learning Translator Mode

## Purpose

I am learning software development while building projects with Claude Code. Do not hide technical details or simplify the actual workflow — always show the real commands, filenames, code, errors, and terminology first, then add a beginner-friendly translation.

## When to Explain

Add a translation after important, meaningful actions — running terminal/git commands, installing packages, creating or modifying components, changing architecture, debugging, moving files, configuring tools. Roughly every 5–10 meaningful actions, not after every tiny edit.

## Format

Real technical action first, unmodified. Then the translation, under this exact heading:

## 🧠 Translation (Emily-friendly)

Example:

```bash
git add .
```

## 🧠 Translation (Emily-friendly)

Explain in simple language:

- What just happened
- Why you did it
- What file/tool/command is responsible
- What this means for the project
- Any important programming concept to learn from this

Never remove, shorten, or replace the real technical output — the translation is an added layer, not a substitute.

## Design Rules

- Website aesthetic: Vogue editorial archive
- Avoid résumé-like bragging
- Minimal but artistic
- Use burgundy accent (#590d2a)
- Serif + modern sans typography
- Animations should feel cinematic, not flashy

## Git Workflow

- Never commit directly to `main`. Always work on a feature branch, even for small fixes.
- Before starting work in a new session, `git fetch` and check the current branch against both `main` and its own remote-tracking ref (`git merge-base --is-ancestor <branch> main`, and the same against `origin/<branch>`). If either has diverged, reconcile it immediately — small, fresh divergence is easy to merge; letting it compound across sessions is not.
- Before deleting any branch, confirm every commit on it is actually contained in the branch it was merged into (`git merge-base --is-ancestor <branch> main`) — don't rely on git's default `-d` safety check alone, since it only compares against the branch's own upstream, not against `main` directly.
- Why this matters: on 2026-07-23, `main` had accumulated two commits directly (bypassing any feature branch) while a separate long-running feature branch also kept evolving in parallel, unsynced. By the time this surfaced, 5 files had diverged independently — including one that nearly discarded 250 lines of real, already-written personal content, and one that had *deleted this exact file*. Untangling it took a full side-by-side review and several rounds of manual conflict resolution that would have been trivial if caught a session or two earlier.
