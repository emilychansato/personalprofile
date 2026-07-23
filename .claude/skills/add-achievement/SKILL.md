---
name: add-achievement
description: Use when adding a new award, medal, title, competition result, or recognition to Emily's site — keeps data/awards.ts, data/highlights.ts, and data/profile.ts's journey timeline in sync instead of editing them separately by hand.
---

# Add Achievement

Adds one new achievement across every file that needs to know about it, using the same shape as the existing entries — never invent details the user didn't give you.

## Why this exists

This site stores the same achievement in up to three places:
- `data/awards.ts` — the trophy-case list (`AwardEntry`)
- `data/highlights.ts` — the fuller narrative version (`HighlightEntry`), often sharing the *same `id`* as its `awards.ts` counterpart (e.g. `"national-champion"` appears in both)
- `data/profile.ts`'s `journey` array — only for milestones significant enough for the homepage timeline (`JourneyPoint`)

A world's page (`data/worlds.ts`) pulls from these by filtering on hardcoded id lists (e.g. `KARATE_AWARD_IDS`, `CREATING_AWARD_IDS`) — a new id has to be added there too, or it won't show up anywhere.

## Steps

1. **Gather the facts.** Ask the user (don't guess or embellish):
   - Title (e.g. "BC Provincial Champion")
   - Event/context (e.g. "BC Provincial Championships (Richmond, BC)")
   - Year(s) — match existing format style, e.g. `"2026"` or `"2022, 2025 & 2026"`
   - One-sentence description
   - Which world this belongs to (Karate / Work / Creating / School / Speaking / none)

   Use AskUserQuestion for the classification choices below rather than open text where options are fixed.

2. **Classify it.** Ask (multiSelect where applicable):
   - Does this belong in `data/awards.ts`? If yes, what tier: `gold` / `silver` / `bronze` / `honor`?
   - Does this belong in `data/highlights.ts`? If yes, what category: `Karate` / `School` / `Leadership` / `Service` / `Recognition`, and what status: `Active` / `Completed` / `Ongoing`?
   - Is this significant enough for the homepage `journey` timeline in `data/profile.ts`?

   Most competition results belong in both `awards.ts` and `highlights.ts` with the same id (that's the existing pattern — check both files for precedent before assuming). Recognition/one-off items sometimes only need `highlights.ts`.

3. **Generate the id.** Kebab-case slug from the title (e.g. "BC Provincial Champion" → `bc-provincial-champion`). Grep both `data/awards.ts` and `data/highlights.ts` for the slug first — reuse an existing id only if this is genuinely the same achievement being updated (e.g. adding a new year to an existing multi-year title like `national-champion`), not for a new achievement that happens to have a similar name.

4. **Write `data/awards.ts` entry** (if applicable), matching the exact `AwardEntry` shape:
   ```ts
   {
     id: "kebab-case-id",
     title: "...",
     event: "...",
     year: "...",
     description: "...",
     tier: "gold" | "silver" | "bronze" | "honor",
   }
   ```
   Insert in the array wherever fits (existing entries are roughly grouped by theme — karate wins, then recognition, then school — not strict chronology).

5. **Write `data/highlights.ts` entry** (if applicable), matching the exact `HighlightEntry` shape:
   ```ts
   {
     id: "kebab-case-id", // same id as awards.ts if both exist
     title: "...",
     category: "Karate" | "School" | "Leadership" | "Service" | "Recognition",
     year: "...",
     summary: "...", // one short line
     description: "...", // fuller sentence(s)
     details: ["...", "..."], // bullet list of concrete facts only
     stats: [{ label: "...", value: "..." }], // optional — only if there's a real number
     status: "Active" | "Completed" | "Ongoing",
     tags: ["...", "..."],
   }
   ```

6. **Add to the homepage journey, if flagged in Step 2.** Insert a `JourneyPoint` into `data/profile.ts`'s `journey` array (`{ year, title, description }`), in chronological order by year.

7. **Wire it into the right World, if applicable.** Open `data/worlds.ts` and find the id-list constant for the relevant world (e.g. `KARATE_AWARD_IDS`, `CREATING_AWARD_IDS`). Add the new id to that array so it surfaces in that world's `record.rows` (awards) and/or `deeper.timeline` (highlights) automatically — these are filtered from the shared arrays, not duplicated.

8. **Verify.** Run:
   ```bash
   npx tsc --noEmit
   ```
   Expected: no new errors. If the id shape or field types don't match, fix before continuing — don't loosen the type to make it compile.

9. **Summarize.** Tell the user exactly which files/arrays got the new entry, and where it'll now appear on the site (which world page, whether it's on the homepage journey). Ask before committing — this skill doesn't commit on its own.

## Common mistakes

- Adding to `highlights.ts` but forgetting the matching `awards.ts` entry (or vice versa) when the achievement is genuinely both a trophy-case item and a narrative highlight.
- Forgetting Step 7 — the entry exists in the data files but never appears on any World page because its id isn't in that world's filter list.
- Inventing a `description` or `details` bullet the user didn't actually confirm — ask, don't embellish, consistent with the "no invented facts" rule already followed elsewhere in this codebase (see `data/worlds.ts`'s Creating-world comments).
