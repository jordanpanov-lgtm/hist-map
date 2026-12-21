---
description: Add a batch of newly found sources to existing subject folios (new entries plus source upgrades), with Overview, Nexus and index kept in step.
---

Use this when new books or papers have arrived for an existing subject-folio program (Fats & Oils,
Sugar, …) and need mining. It is the most frequent job in a program. Read `modules/SUBJECT_FOLIO_GUIDE.md`
§1 (evidence policy), §2 (library), §4 (writing) and §6 (batches) first.

1. **Stage and identify.** List the new files. Open each title page; confirm it is the book the file name
   says (library files are sometimes the wrong paper or a scan with no text layer). Extract text
   (SUBJECT_FOLIO_GUIDE §2), to scratch space only.
2. **Map the sources to the program.** Use the program's source upgrade map, coverage matrix and reading
   list (in `/mnt/project-files/<program>-audit/`) to decide *where* each source's passages go: an
   upgrade of an existing entry (preferred, cheapest) or a new entry at a numbered gap (N1…Nn).
3. **Grep before writing.** Search `modules/` for the author, the work and the thing. If an entry exists,
   upgrade it or cross-reference it; do not add a duplicate.
4. **Write.** New entries and upgrades follow GROUPING_GUIDE (group, tier, dating) and FIELD_GUIDE (fields).
   Each note: tier, what was read, printed page or chapter. Check the BC/AD sign and that the date lies in
   the folio's period. Use only what the source says; model projections, single reports and allegations
   keep their labels. Insert by line-level text edit; the main folio JSON does not round-trip byte-exact.
5. **Keep the layers in step.**
   - Nexus: nodes for new entries, sourced edges only (an honest orphan beats an invented edge).
   - Overview: counts in `regions[].text`, the region `entries` lists, `sources.main` (only works read),
     `sources.contested`, `sources.gaps` (remove a gap you filled; add the one you found), threads and
     big ideas so every new entry is reachable, `reviewed` = today only if the Overview was re-read.
   - Timeline event for each new entry.
   - State plainly where one region or one book dominates; never fill a count with Europe-weighted material.
6. **Build and validate.** `node modules/build-keywords.js` · `node modules/build-global-index.js` ·
   `node modules/validate.js` (0 errors, 0 warnings) · `python3 -I modules/audit-subject-program.py --prefix <program>-`
   for the touched folios.
7. **Commit and open one PR for the batch.** Title says the batch and its count ("Fats batch 7: …, 20 entries").
   Body: entries added (id, folio, one line), entries upgraded, what was read and what was not (and why:
   scan, garbled, absent), remaining gaps. Then update the program's reading list and wish-list: items now
   done leave the open lists.
8. **Report to the owner** in a few lines: what was added, what changed in an existing entry (a corrected
   date or number is worth stating), what the library still lacks, and the next sources worth getting.
