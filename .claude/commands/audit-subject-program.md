---
description: Audit a subject-folio program for uneven quality and hidden gaps, and produce the audit report, source upgrade map, coverage matrix and reading list.
---

Use at the start of a program's second half, after every few batches, and before calling a program done.
Method and definitions: `modules/SUBJECT_FOLIO_GUIDE.md` §5. Read-only: the audit changes no repo content.

1. Run the script from the repo root:
   `python3 -I modules/audit-subject-program.py --prefix <program>- --json audit.json --md audit.md`
   For a commodity other than fats, first edit `PLACE_PROBES`, `THING_PROBES` and `KEY_WORKS` at the top.
2. Read the per-folio table, then the flagged ids. Check by hand the three or four weakest folios and any
   entry the script lists as `date_era_sign_suspect`, `date_note_cal_mismatch` or `date_outside_period`.
   The quality class comes from the note's own words; it cannot judge whether the source is right.
3. Write four papers into `/mnt/project-files/<program>-audit/` (dated filenames):
   - `AUDIT_<date>.md`: short version first, architecture, per-folio scorecard, weakest folios and why,
     hidden gaps (infrastructure, evidence ledger, stale Overview text, geography), prioritised plan.
   - `SOURCE_UPGRADE_MAP_<date>.md`: each weak entry, the held book that would replace its source, batch order.
   - `REGION_AND_TOPIC_COVERAGE_<date>.md`: region × period matrix with a verdict per period, proposed entries
     N1…Nn marked library hit / partial / source needed. Judge regions by real size, never by equal counts,
     and never propose Europe-weighted entries to fix a count (SUBJECT_FOLIO_GUIDE §3).
   - `READING_LIST_<date>.md`: books for the owner to find; mark each title verified by search or from
     memory; verdict GET / ALT / LIVE WITHOUT.
4. Report to the owner in a few lines: not all folios are equal; the weakest, the hidden gaps, what to do
   first. Offer the P0 hygiene PR (index, stale text, misfiled entries) before evidence upgrades.
5. Respect the evidence policy: academic secondary sources are the standard. Do **not** report "no
   primary text read" as a defect; report weak *secondary* sources (popular, journalistic, Wikipedia,
   web-only, abstract-only), missing locators, one-book dependence, and headline tiers that overstate.
