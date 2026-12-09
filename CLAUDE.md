# Hist-Map — Agent Instructions

## This project

- **Repo:** `C:\Users\josol\Downloads\[]AI Projects\Claude - hist-map` (GitHub: `jordanpanov-lgtm/hist-map`) —
  moved from `04. social\hist-map` in 2026; the old path and the `C:\histmap_preview` junction are dead
- **Dev server:** `npx http-server -p 8134 -c-1 .` from the repo root (preview config `hist-map`, port 8134,
  in `.claude/launch.json` — serves the repo path directly, no junction needed)
- **Do NOT confuse with** `sci-map` (a sibling project in `04. social/` — same architecture family,
  organised by scientific field instead of region×time) or `mydceo`/`knowledge-library` — separate
  repos, separate servers.

Hist-Map organises history by **region × time period**, not by domain like sci-map. Every folio is
one kingdom/state/era (e.g. "Visigothic Spain 589–711", "Spain 1975–today"). Entries anchor to a
**datable primary source** (chronicle, inscription, coin, treaty text, official gazette) — the
history-folio equivalent of sci-map's landmark-study anchor. Facts are events, not scientific
findings; the two projects share tooling, not content methodology.

**Subject folios.** A second folio type follows one *thing* (a commodity) across the world instead of
one place — the first is `sugar-300bc-600ad`, filed under `History of Food › Sweeteners › Sugar` in
`config/regions.js`. It uses the same 11 categories, `PERIODS`, schema, Nexus and xlink pipeline as a
region folio; only placement differs (`region` is the commodity's zone id, `mapZoom` ≤ 3). See
GROUPING_GUIDE.md's "Subject folios" section.

---

## For any folio work — read these first, every time

```
modules/GROUPING_GUIDE.md       ← WHAT group/taxonomy to use, terminology rules, historiographic
                                   corrections — this is hist-map's hard-won content methodology,
                                   specific to history-as-events. Do not import sci-map's science-
                                   specific rules (repl badges, domain taxonomy) into this file.
modules/FIELD_GUIDE.md          ← entry/folio SCHEMA reference (fields, keywords, xlinks, validation)
.claude/commands/new-folio.md   ← full creation workflow incl. batch checkpointing
modules/NEXUS_GUIDE.md          ← building a folio's "Nexus" causal-web view — a STANDARD step of
                                   every folio (new-folio.md Step 9), not optional
modules/OVERVIEW_GUIDE.md       ← the optional "Overview" tab (editorial executive summary, default view);
                                   standard for subject-folio programs (Sugar, Fats & Oils, …)
```

Do **not** infer the schema from existing JSON files — a few predate the current conventions.
FIELD_GUIDE.md is the schema truth; GROUPING_GUIDE.md is the content-taxonomy truth.

---

## Key locations in `config/`

| Thing | Where |
|---|---|
| `MODULES` array (register a folio, its `region`/`period`) | `config/registry.js` |
| `TAXONOMY` (region tree) / `PERIODS` (time axis) | `config/regions.js` |
| `CAT_ICONS` / `CAT_COLORS` (category icon + color, fixed globally) | `config/style.js` |

Register every new folio in `config/registry.js`'s `MODULES`. Unlike sci-map, there is no separate
study-plan file and no `TAG_COLORS` — entry accent color comes from its own category's `accent`
(via `CAT_COLORS`, same centralization as icons), and there is no per-tag color system.

---

## Keywords — auto-generated, do not hand-author

Unlike sci-map (where keywords are manually written, 3–5 per entry, during folio authoring),
hist-map's keywords are **entirely auto-generated** by a proper-noun-phrase extractor, because the
cross-folio linking signal here is names and places, not abstract concepts:

```
node modules/build-keywords.js
```

Run this once after all entries in a folio are written — it's idempotent (skips entries that already
have `keywords`) and safe to re-run. Do not write `keywords` by hand; if the extractor produces a bad
phrase for a specific entry, fix it by improving `build-keywords.js`'s extraction rules (it's a shared
utility used corpus-wide), not by hand-patching one entry's output.

---

## Global cross-folio index and xlinks

`modules/_global_index.json` maps every `folio::entryId` across all folios, aggregates keywords into
a corpus-wide inverted index, and tracks xlink reciprocity. It's also fetched at runtime by
`index.html` (as `GIDX`) to label the "RELATED ENTRIES" panel in the entry modal — it is not just a
build artifact, keep it in sync.

**Rebuild it after any change to entries, keywords, or xlinks:**
```
node modules/build-global-index.js
```
CI fails if the committed file doesn't match a fresh rebuild — always commit it alongside content
changes.

**Xlink workflow (propose → review → apply), more automated than sci-map's fully-manual version:**
1. `node modules/build-xlink-candidates.js` — scans for candidates via figure-name matching (dynasty
   + date sanity-checked) and keyword overlap (geographic-only matches with a real date gap are
   dropped automatically). Writes `modules/_xlink_candidates.json`. Also writes
   `dynasty_alignment_proposals` — cases where the same person has inconsistent `dynasty` labels
   across entries; these are a signal to fix the *source data*, not to add an xlink.
2. **Human reviews** the candidates file. Even after all the automated checks, treat every "high
   confidence" match with real scrutiny — this pipeline has repeatedly produced confident-sounding,
   factually wrong matches (e.g. two different rival kings sharing a regnal name) that only caught
   on close historical review. Don't trust a match just because the tooling accepted it.
3. `node modules/apply-xlinks.js` — applies an explicitly reviewed/selected set of pairs (edit
   `SELECTED_PAIRS`'s construction at the top of the script to control scope). Never apply
   everything in the candidates file blindly.

---

## Validate before every commit

```
node modules/validate.js
```
Must show 0 errors before committing. Warnings are informational (currently 0 in the corpus — keep it
that way; if a check starts producing noise, fix the check or the data, don't let it accumulate).

---

## Source library (NOT in this repo — set up separately on any machine)

The books and papers mined for Fats & Oils, Sugar, and other subject-folio entries live in
`C:\Users\josol\Downloads\02. area studies\Global\Food History` (~9 GB of PDFs/epubs: Pankhurst,
Goody, Coe, Moody's eulachon thesis, Patton et al., White's Maya diet volume, Walshaw, Phillipson,
etc.). This folder is **never** committed here — it's far too large and much of it is
copyrighted library material, not something to put on GitHub. On a new machine, recreate the folder
at the same relative path (or wherever's convenient) and transfer it directly (external drive, cloud
sync) — it does not travel with `git clone`.

**Extracting text for lookup** (PyMuPDF for PDFs, zipfile+regex for epubs) is a five-minute script to
rewrite from scratch each session — do not go looking for a missing extraction tool. The pattern used
throughout the Fats & Oils and Africa passes:
```python
import fitz  # PyMuPDF
doc = fitz.open(path)
text = "\n".join(f"[[PDFPAGE {i+1}]]\n" + pg.get_text() for i, pg in enumerate(doc))
```
For epub: `zipfile.ZipFile(path)`, read every `*.html`/`*.xhtml` entry, strip tags with a regex, join
with an `[[EPUBFILE name]]` marker per file. Write extracted text to the session scratchpad, grep/find
passages there, cite the printed book with its own page numbers (not the PDF page index) in each
entry's `note` field.

**Before adding an entry about a primary source likely cited elsewhere** (the Periplus, Ibn Battuta,
any widely-translated traveller's account), `grep` the target generator/JSON for the source's name
first — this corpus has already produced two near-duplicate entries this way (same Periplus §14
passage added twice, once via the Sugar program's own citation, once freshly via a new source), both
caught only at render-check and fixed by cross-referencing instead of duplicating.

## Note on the old per-folio generator-script convenience layer

Several 2026-10 sessions used a scratch convenience layer — per-folio `g<N>-<name>.js` files sharing
a `lib-folio.js` (`add()` / `buildFolio` / `buildNexus`) and a `patch()` helper for appending new
`add()` calls into an existing generator file without hand-editing JSON — to make large batches of new
entries faster to write. **This layer lived only in the session scratchpad, was never committed, and
has since been cleaned up by the OS; it no longer exists anywhere.** This is not a problem: every
entry it ever produced was built into the committed `modules/*.json` files, which are the actual
source of truth and are fully intact and pushed. It only means that editing an *existing* folio today
means hand-editing its `modules/<folio>.json` directly (perfectly fine — it's just JSON) rather than
re-running a generator script. Don't go looking for `lib-folio.js` or any `gN-*.js` file; they're gone
and were never meant to be permanent.
