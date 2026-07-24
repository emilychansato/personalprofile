# Small-Fix Backlog

Manually-curated list of small, well-defined bug/polish fixes for the `loop-small-fixes` pipeline to work through — one item per run, top to bottom.

## Format

- Each item must be specific enough that no follow-up question is needed to start work. Bad: "fix the header." Good: "mobile nav overlaps logo below 375px width."
- Prefix an item with `[VERIFY-ALL]` to force a full 7-route `verify-site` sweep instead of the automatic routing table (use for anything site-wide or performance-related).
- Marking an item done happens inside the fix's own branch, not here directly — if that branch is later discarded, the item just stays unchecked and gets tried again.
- A `<!-- loop-blocked: ... -->` comment on a line means the pipeline got stuck on that item — see `.claude/skills/loop-small-fixes/SKILL.md` for what the fields mean and how to unblock it.

## Items

(empty — add a real item here when you have one)
