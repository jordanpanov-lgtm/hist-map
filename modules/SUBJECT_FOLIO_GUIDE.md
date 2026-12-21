# Subject-folio programs — method guide

How to build and keep a **special-topic program**: a family of folios that follow one *thing* (a
commodity such as sugar, fats and oils) across the world, one folio per `PERIODS` cell. Written
2026-12 from the Fats & Oils program (11 folios, about 360 entries, PRs 1–9), so that the next program
starts where that one ended up, not where it started.

This guide is **method**. Where it touches a neighbour, the neighbour wins on its own subject:
`FIELD_GUIDE.md` is the schema, `GROUPING_GUIDE.md` the taxonomy (see its "Subject folios" section for
placement and groups), `NEXUS_GUIDE.md` the causal web, `OVERVIEW_GUIDE.md` the Overview tab.
Step-by-step commands: `.claude/commands/new-subject-folio.md` (a new folio), `add-subject-batch.md`
(a batch of new sources into existing folios), `audit-subject-program.md` (gap finding).

---

## 1. The evidence policy (a standing decision of the project owner)

Special-topic folios are too "meta" for primary texts to be the standard. **Academic secondary
sources are the standard**; "no primary text was read" is not a defect and must not be reported as one.
Region folios still follow FIELD_GUIDE.md's primary-source rule; this policy is the subject-folio
exception.

**Every entry's `note` opens with a tier and says what was actually read:**

| Tier | Means | Notes |
|---|---|---|
| `ANCHOR (…)` | A scholarly book, paper, translation or thesis **was read** and the entry follows it. NOT "a primary text was read". | State the work and exact pages. |
| `SECONDARY (…)` | The claim comes through another work, an abstract or a review; the original was not read. | Say which. |
| `CONTEXT` | Background that frames the program but is not itself a dated fact. | |
| `CONTESTED` | The scholarship disputes it. State both sides. | Also list it in the Overview's `sources.contested`. |
| `UNVERIFIED` | A thin lead. | Allowed in a young field, only labelled. |
| `LEGEND` | A tradition with no evidential basis. | |

Rules that came out of the audit:

1. **Locator on every note.** Printed page, chapter, section or paragraph. Scans and copies without printed
   pages: say so ("copy has no printed pages; chapter 4, section 2"). If the PDF page index differs from the
   printed page, cite the printed page (see §2 for the cases where it cannot be known).
2. **Weak sources stay weak in the tier.** Popular history, journalism, advocacy books, Wikipedia, encyclopaedia
   pages, press releases, abstracts and "found by web search" are `SECONDARY` at best, normally `CONTEXT` or
   `UNVERIFIED`, and the parenthetical says why. An advocate's book carrying a whole chain of entries (the
   diet-heart story rested on one partisan book) is replaced or paired with a scholarly work before the
   folio is called done. See the upgrade map workflow in §5.
3. **Mixed-tier entries are not `ANCHOR`.** If part of the claim is second-hand (a quotation read through a
   chapter, a critique "reported secondhand in this paper"), the note says which part, and the headline
   tier is `SECONDARY` unless the second-hand part is peripheral. A headline tier that overstates is the
   audit's single most common finding.
4. **One book must not carry a folio.** Count works per folio. One encyclopaedia carried 17% of the whole
   program, one journalist's book 9%. A single error then spreads. Where a work carries more than about a
   fifth of a folio, look for a second scholarly source for its biggest entries.
5. **Never cite a work that was not read** (and never in the Overview's `sources.main`). A "to be read" list
   belongs in `sources.gaps` or the program's reading list.
6. **Check the file is the book.** Library files are mislabelled. Examples met so far: a physics paper
   filed under a fats paper's name, a trucking-industry paper under a nutrition one, a scan with no text
   layer. Read the title page before trusting a file name.
7. **Check numbers against the source's own table.** A paper's text and its table can disagree (the
   Tabasco sunflower, `fats-8000bc-1200bc::ec31`, where an AMS date in the text did not match the table's
   range, so the note refuses to use that date). When they differ, use neither silently: say so in the note.
8. **Check for an existing entry first.** `grep` the whole `modules/` folder for the source's name and the
   thing's name before writing (the Periplus was added twice; whaling, kerosene and groundnut entries
   already existed when a batch tried to add them). If it exists, cross-reference or upgrade; do not duplicate.
9. **Do not force a fit.** A source that is about camelids chosen by age and coat colour is not a fats entry.
   Record the dead end in the reading list or `sources.gaps` ("no fat evidence found in X") so the gap is
   documented, not open-ended.

---

## 2. The source library and how to read it

The books live outside the repo (far too large, mostly copyrighted). CLAUDE.md names the folder. It does
not travel with `git clone`; on a new machine the device link must be approved again.

- **PDF with a text layer:** `pdftotext` in non-layout mode (plain `pdftotext in.pdf out.txt`), not `-layout`.
  PyMuPDF with a `[[PDFPAGE n]]` marker per page also works (CLAUDE.md has the snippet).
- **Garbled text layer** (ligatures, columns scrambled): try a clean copy of the same book first (the
  Achaya book read badly from one file and cleanly from the "z-library" copy); then OCR.
- **Scan with no text layer:** OCR with `pip install rapidocr-onnxruntime pymupdf`, rendering at about
  130 dpi, about 3 seconds a page. Do only the chapters needed (Habib's Mughal agrarian book was done this
  way). OCR page numbers can be off by one: say "pages read from a scan, ±1".
- **epub:** `zipfile` plus tag stripping, one `[[EPUBFILE name]]` marker per file.
- **djvu:** the owner converts to PDF; do not hunt for a converter.
- **Write extracted text to scratch space**, grep there, and cite the *printed* page. Never commit
  extracted text.
- **Network:** the sandbox allows few hosts. youtube.com is blocked (ask the owner to paste a transcript);
  publisher sites often return 403 to automated fetches. Open-access PDFs on university repositories
  usually work. Do not treat a failed fetch as "no source exists".
- **What the library lacks is information.** When a search of the held books finds nothing for a region
  (Near East 1500–1750, the Caribbean, Nubia), say so in the reading list and give the owner verified
  candidate titles. "Verified" means the title, publisher and DOI or URL were checked; mark titles
  recalled from memory as such.

---

## 3. Regions: keep the labels, weigh by real size

The Overview `regions` block (and from it the regional Timeline and Nexus, §7) uses seven labels in
fixed order: **Europe, Near East, Far East, Africa, Americas, Oceania, Worldwide**. The owner keeps
these labels as a mnemonic, including "Far East" and **Egypt filed under the Near East** (the atlas
taxonomy does the same). The labels must not skew the content:

1. **Weigh regions by their real size and weight in the subject, not by equal counts.** Europe is small;
   the Far East is huge (China, India, Japan, Southeast Asia together). Do not read "Europe 28%" as
   balance or imbalance without that.
2. **Never add Europe-heavy material to fix a count.** A hole is filled by evidence from the hole.
3. **Say plainly in the Overview where one region, or one library, carries most entries.** Name what the
   other regions lack and which work would fill it. An empty region's text says *why* it is empty (no
   source held, named work needed), never implying nothing happened.
4. **Worldwide must be covered in every period.** Conventions, international bodies, price series,
   climate baselines and the routes that connect regions are not in any region; a folio with an empty
   Worldwide block is almost always missing its connective tissue (peanut routes, the whaling leader
   change, the 1861–90 price fall were all Worldwide gaps).
5. **Skew has two causes.** A *source-driven* skew (Greek olive entries from one Greek book) is fixed by
   counterweights from other regions. A *substantive* skew (1750–1850 really is Europe-led) is stated,
   not fixed.
6. **The sub-region table is more reliable than the seven counts.** For finding holes, probe finer places
   (§5), not just the seven blocks.

---

## 4. Writing entries

- **Date what the source describes**, not when it was compiled; a report preserved in a later author belongs
  to the report's period (GROUPING_GUIDE "Subject folios"). Put the compilation date in `note`.
- **The date must lie in the folio's period.** An entry dated 1769–71 sat in a folio ending 1750 until the
  audit found it; move it to the right folio and fix both folios' counts. Straddling the boundary at one
  end is fine.
- **Sign and era check (BC/AD).** Before saving, re-read each date's era against the folio's period and against
  the note: a BC/AD slip or a calibrated range typed backwards puts an entry 4000 years away and nothing
  complains. The audit script reports `date_era_sign_suspect` and `date_note_cal_mismatch`; run it.
  Calibrated dates keep their `cal BC` marker and their source ("c.2875–2482 cal BC").
- **No placeholder dates.** If the source gives only a long span, use the span and say so; if a date is a
  convention, the note says "placeholder" and the audit lists it for upgrade.
- **Pick the substance group** for Economy, Technology and Exchange (GROUPING_GUIDE "Substance groups").
  The first draft of that list was Mediterranean-shaped (no tree butters), a reminder to write the group
  list from the whole world's substances, not from the first source's.
- **Same-folio xlinks are avoided;** xlinks go to other folios, in both directions (reciprocity is checked).
- **Keywords are auto-generated** (`node modules/build-keywords.js`); never hand-written.
- **Edit main folio JSON by line-level text insertion**, not by loading and re-dumping with `json.dumps`.
  The main folio files are not byte-identical on a round trip and the diff drowns the change. Nexus and
  Overview sidecars *do* round-trip exactly with `json.dumps(indent=2, ensure_ascii=False)` plus a final
  newline, so scripted edits of those are safe.
- **Hedge honestly in prose:** model projections are labelled as such (the Xylella entry), single
  uncorroborated reports stay one report (Ibn Battuta's ghee), allegations stay "not adjudicated".

---

## 5. Audit, upgrade map, reading list, coverage

A program is never uniformly good. Run an audit at the start of a program's second half, after every
few batches, and before calling it done. Artifacts go to `/mnt/project-files/<program>-audit/` (they are
working papers, not repo content; the **script** is in the repo).

```
python3 -I modules/audit-subject-program.py --prefix <program>- --json audit.json --md audit.md
```

Edit `PLACE_PROBES`, `THING_PROBES` and `KEY_WORKS` at the top of the script for a new commodity (the
defaults are the Fats & Oils ones). It reports, per folio: tier mix, source-quality class (A read book/paper,
B scholarly secondary, C weak, U unstated), missing locators, weak-source markers, concentration on key works,
dates outside the period, era-sign suspects, wide dates, largest gap, region counts, a place-probe and a
thing-probe matrix, xlink coverage and reciprocity, Nexus coverage, and Overview staleness (region text
count versus block, gap text that contradicts a block, `CONTESTED` entries missing from `sources.contested`).
A zero in a probe matrix is a **lead, not proof**; a hole can be a real absence of evidence.

The audit feeds four papers, written once and then kept current:

1. **Audit report** — scorecard per folio, hidden gaps, a prioritised plan (P0 hygiene, P1 upgrades within
   reach, P2 regional holes, P3 housekeeping).
2. **Source upgrade map** — each weak entry mapped to the held book that would replace its source. Do
   upgrades first: they are cheapest and raise the floor.
3. **Region and topic coverage** — region × period matrix, a verdict per period (not a problem /
   source-driven skew / under-covered region / over-weight but justified), and numbered proposed entries
   (N1…Nn) each marked *library hit*, *partial* or *source needed*.
4. **Reading list** — books for the owner to find, each marked verified (title confirmed by search) or
   from memory, plus the verdict **GET / ALT / LIVE WITHOUT**.

**Wish-lists go stale.** The first next-sources list kept "open" items after they were done. When an
item is done, move it out of the open lists in the same commit; regenerate the list at each audit.

---

## 6. Batch workflow (how the program actually advanced)

One **batch** = one set of newly available sources, mined together. Typical sizes were 8–20 entries plus
upgrades.

1. Stage the sources (§2); read before writing. Ask the owner for the missing ones, in the reading list's order.
2. Grep for existing coverage (§1 rule 8).
3. Write entries and upgrades (§4). Upgrades change `note` and tier; they may also move a date or a number
   (the toxic oil syndrome entry lost an inflated death count when re-anchored on a clinical source).
4. Update the folio's **Nexus** (new nodes and sourced edges; orphans stay honest), **Overview** (counts in
   region text, `sources.main/contested/gaps`, threads and big ideas so that every new entry is reachable,
   `reviewed` set to the date of a real re-read), and timeline events if the folio has a `timeline`.
5. `node modules/build-keywords.js`, `node modules/build-global-index.js`, `node modules/validate.js`
   (0 errors, 0 warnings). CI also rebuilds the index and fails on a diff.
6. Commit on the dev branch; **one PR per batch**. If the previous batch's PR has merged, a new PR from the
   same branch name (restarted from the default branch) is correct. The PR body lists entries added,
   entries upgraded, what was read and not read, and the remaining gaps.
7. After a usage limit, resume without waiting; approval gates the owner set still apply.

---

## 7. Overview and the regional Timeline and Nexus

The Overview is part of every subject folio (OVERVIEW_GUIDE.md, v2 format). Three rules from the
program:

- **Every entry is reachable:** named in a big idea or as a thread beat. `validate.js` warns on orphans.
- **At most seven big ideas**, no artificial merging to stay under six; threads 3–7; turning points 8–12.
- **The `regions` block is complete** (every entry in exactly one region) because the app builds the
  Timeline and Nexus tabs from it.

For any folio whose Overview has a `regions` block, **Timeline and Nexus lay their lanes out by region**
(`viz/regional-lanes.js`, PR 9) with the category as the dot's colour, and everything else falls
through to the category lanes. So:

- An entry in no region appears in an **Unplaced** lane; a Nexus external force in **External forces**.
- An entry appears on the Timeline only if the folio's `timeline` has an event for it.
- A region with nothing says so on the lane. Keep the empty-region text honest (§3).
- Duration bars are parsed from the date text for display only; keep date text in the usual forms
  (`1613–1654`, `c.6500–6000 BC`, `c.2875–2482 cal BC`).
- The Sugar folios still carry v1 Overviews without `regions` and so show category lanes. Upgrading them
  to v2 with regions is the way to get the regional views and fix their unreached entries (many Sugar
  entries are in no theme).

---

## 8. Starting a new program (checklist)

1. Register the commodity in the `History of Food` block of `config/regions.js` (tier 1 › tier 2 › tier 3).
2. List the substance groups from the whole world (§4), not from the first source.
3. Take stock of the library: which books cover which region and period. Write the first reading list now.
4. Decide the period cells; a thin cell stays its own folio. Create each with `new-subject-folio.md`.
5. After the first full pass, run the audit (§5) and plan the next batches from it, not from memory.
6. Overview, Nexus and `regions` before calling a folio finished; audit before calling the program finished.
7. Save to project memory what a new session would otherwise ask again: the evidence policy, the library
   location, the region rule, the editing method, and what the library lacks.

---

## 9. Pitfalls seen in the Fats & Oils program

- CI red for two months because the index builder wrote link lists in a different order on every run; the
  site still deployed so nobody noticed. The builder now sorts. Check CI after every PR.
- `ANCHOR` read as "primary text read" (it never meant that).
- Overview text left behind after gaps were filled ("Africa has one entry" beside a block holding two).
- An entry filed in the wrong folio by period.
- Counts written as words ("Fourteen entries") that no check watches; recount whenever a block changes.
- Poor OCR (one Persian-economy book was unusable and not cited; one Ottoman chapter came from a garbled scan,
  pages ±1). Do not cite a figure you cannot read cleanly; say what the copy's limits are in the note.
- Region balance judged from the seven blocks alone; one region's sub-regions can be empty while its block
  looks full.
