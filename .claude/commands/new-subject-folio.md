---
description: Author a new subject-folio (commodity) folio, or start a new subject-folio program. Read first, then follow the batch workflow.
---

You are about to author a **subject folio**: one folio of a program that follows one *thing* (sugar,
fats and oils, …) across the world for one period cell. For a *region* folio use `new-folio.md` instead.
This command only lists what differs; the shared steps (skeleton, validation, keywords, registry,
index, xlinks, Nexus) are the same and are not repeated here.

Read, in this order, before writing any JSON:

```
modules/SUBJECT_FOLIO_GUIDE.md   ← the program method: evidence policy, regions, audit, batches (READ ALL)
modules/GROUPING_GUIDE.md        ← "Subject folios" section: placement, substance groups, dating, tiers
modules/FIELD_GUIDE.md           ← schema; "Subject folios" paragraph for `region`/`mapZoom`
modules/OVERVIEW_GUIDE.md        ← the Overview (required for subject folios; v2 format with `regions`)
modules/NEXUS_GUIDE.md           ← causal web (standard step), plus its regional-lane section
```

Do not infer conventions from existing JSON. The Sugar folios are older (v1 Overviews, no `regions`);
the Fats & Oils folios are the current model.

## Differences from `new-folio.md`

**Step 1 (identity).** `id` is `<commodity>-<period>` (`fats-1500-1750`); `region` is the commodity's
zone id from the `History of Food` block of `config/regions.js`; `mapZoom` ≤ 3; `period_label` from
`PERIODS`. A new commodity first needs its tier-1/2/3 entry in `regions.js`. One folio per period cell,
even a thin one.

**Step 2 (groups) and Step 3 (counts).** Economy, Technology and Exchange use *substance groups*; every
other category the ordinary groups. Expect Economy to hold about half the entries and Power to be empty
or nearly: that is normal for a commodity (leave empty categories as `entries: []`, no placeholders). Do
not plan counts against a region sibling. Plan them against the **library**: list which held books cover
this period and which regions they cover, and draft the reading list (SUBJECT_FOLIO_GUIDE §2, §5).
Wait for the owner's approval of groups and the source plan, as in `new-folio.md`.

**Step 4 (entries).** Write in batches by *source*, not only by category (see `add-subject-batch.md`).
Every note: tier + what was read + pages (SUBJECT_FOLIO_GUIDE §1). Grep the whole of `modules/` for the
source and the thing first (duplicates). Check each date's era and period (§4). Edit the JSON by
line-level insertion, not by a `json.dumps` round trip.

**Between Step 7 and Step 8, add the Overview** (OVERVIEW_GUIDE.md, v2): thesis, 3–7 big ideas, 3–7
threads with dated beats, 8–12 turning points, the `regions` block in the fixed seven-label order,
`how_to_read`, `sources`, `reviewed`. Rules that `validate.js` does not catch: every entry reachable from
a big idea or a thread beat (it warns), region text counts match the blocks, sources listed were actually
read, the dominant region or library is named plainly, every empty region says why.

**Step 9 (Nexus).** As in `new-folio.md`, plus: node ids must be the folio's own entry ids; because the
app lays out both Nexus and Timeline by region from the Overview's `regions`, finish the `regions` block
first, then check `#<folio>/timeline` and `#<folio>/nexus` in the preview for an **Unplaced** lane
(it means an entry is in no region) and for entries missing a timeline event.

**Last step (new).** Run `python3 -I modules/audit-subject-program.py --prefix <commodity>-` and read the
rows for the new folio: weak share, missing locators, era-sign suspects, empty regions, stale Overview
text. Fix what it flags before the PR. `node modules/validate.js` must show 0 errors **and 0 warnings**.

## Commits and PR

Commit after every batch. One PR per batch (new PR from the same dev branch once the last has merged).
The PR body lists what was added, what was upgraded, what was read and not read, and what is still a gap.
After pushing, confirm CI is green: the index check fails on any stale `_global_index.json`.
