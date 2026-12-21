#!/usr/bin/env python3
"""
audit-subject-program.py — repeatable quality/gap audit for a hist-map subject-folio program
(first written for Fats & Oils, 2026-12-20; see modules/SUBJECT_FOLIO_GUIDE.md §5).

Read-only. Usage (from the repo root):
    python3 modules/audit-subject-program.py [--repo .] [--prefix fats-] [--json out.json] [--md out.md]

Checks, per folio (modules/<prefix>*.json + .nexus.json + .overview.json):
  structure   entry count, empty categories, missing fields, coords sanity, duplicate coords
  evidence    tier mix (ANCHOR / SECONDARY / CONTEXT / CONTESTED / UNVERIFIED / LEGEND),
              page-level citations, weak-source markers (not read, popular history,
              Wikipedia/web, placeholder date), dependence on one author
  coverage    date spread across the folio's period, wide-date entries, biggest gap,
              region balance (from the Overview's own `regions` block), empty regions
  links       xlinks per entry, reciprocity, links outside the program
  nexus       nodes vs entries, dangling/isolated nodes, edges running backwards in time
  overview    dangling/unused entries, stale counts ("Two entries" vs 3), rule checks from
              OVERVIEW_GUIDE.md (thread/beat/turning-point counts, word count, reviewed date),
              CONTESTED/UNVERIFIED entries not named in sources.contested, numbers in the
              Overview that do not appear in the cited entry
"""
import argparse, glob, json, os, re, sys, collections, datetime

TIERS = ["ANCHOR", "SECONDARY", "CONTEXT", "CONTESTED", "UNVERIFIED", "LEGEND"]
WEAK_TIERS = {"CONTEXT", "CONTESTED", "UNVERIFIED", "LEGEND"}
REQ = ["id", "group", "label", "date", "loc", "coords", "hint", "tag", "note", "keywords"]
CATS = ["power", "conflict", "order", "belief", "expression", "thought",
        "economy", "technology", "exchange", "world", "lives"]
REGION_ORDER = ["Europe", "Near East", "Far East", "Africa", "Americas", "Oceania", "Worldwide"]
NUMWORDS = {"no": 0, "one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "seven": 7,
            "eight": 8, "nine": 9, "ten": 10, "eleven": 11, "twelve": 12, "thirteen": 13,
            "fourteen": 14, "fifteen": 15, "sixteen": 16, "seventeen": 17, "eighteen": 18,
            "nineteen": 19, "twenty": 20}

WEAK_MARKERS = {
    "not_read":   r"\bnot read\b|\bnot been read\b|\bnot seen\b|\bunread\b|studies not read|paper not read",
    "popular":    r"popular history|journalistic|popular account|advocate",
    "web":        r"wikipedia|encyclopedia page|encyclopaedia|web summary|website|https?://|abstract only|from the abstract|abstracts",
    "placeholder": r"placeholder",
    "unsourced":  r"unsourced|names no source|no source|cannot be traced|no traceable",
    "second_hand": r"second hand|second-hand|secondhand|citing",
}
PAGEREF = re.compile(r"\bpp?\.\s*\d|\bPDF pp?\.?\s*\d|\bprinted pp?\.?\s*\d|§|\bch\.\s*\d|\bchapter\b|\bsection\b|\bvol\.|\bBook \d|\b\d+\.\d+\.\d+|\b[IVX]+\.[A-Z]\.\d")

AUTHOR_RE = re.compile(
    r"([A-Z][\w\u00C0-\u024F’'\-]+(?:(?: &| and) [A-Z][\w\u00C0-\u024F’'\-]+)*(?: et al\.?)?)"
    r",? \((?:rev\. ed\.,? )?(\d{4})\)")


# Works that carry many entries; regexes match how the notes cite them. Extend as the library grows.
KEY_WORKS = {
    "Kiple & Ornelas, Cambridge World History of Food (2000)": r"Kiple|Cambridge World History of Food",
    "Mueller, Extra Virginity (2011)": r"Mueller|Extra Virginity",
    "Ellis, Men and Whales (1991)": r"Ellis|Men and Whales",
    "Bedigian (ed.), Sesame (2011)": r"Bedigian|Sesame: The Genus|Sesamum",
    "Foxhall, Olive Cultivation (2007)": r"Foxhall",
    "Teicholz, Big Fat Surprise (2014)": r"Teicholz|Big Fat Surprise",
    "Zuckerman, Planet Palm (2021)": r"Zuckerman",
    "Khosrova, Butter (2016)": r"Khosrova",
    "Needham / Bray / Huang (Science & Civilisation)": r"Needham|Bray\b|Huang",
    "Achaya (Indian food)": r"Achaya",
    "Ward, The Clean Body (2019)": r"Ward, The Clean Body|Ward \(2019\)",
    "Ishige (Japan)": r"Ishige",
    "Dalby, Food in the Ancient World (2003)": r"Dalby",
    "Lynn / Law (West Africa palm)": r"Lynn|Law \(1995\)|Law, ",
    "Stuyvenberg, Margarine (1969)": r"Stuyvenberg|Margarine",
    "Wilson, History of Unilever": r"Wilson|Unilever",
    "Anderson, Food of China (1988)": r"Anderson",
    "Goody (Africa)": r"Goody",
    "Lucas (Egypt materials)": r"Lucas",
}


# Probe lists: edit freely. A probe is a regex run over label + loc (places) or label + hint (things).
# Zero cells in the resulting matrix are *candidate* holes, to be judged by a human (a hole may be real absence of evidence).
PLACE_PROBES = {
    "Iberia / Al-Andalus": r"Spain|Spanish|Iberia|Andalus|Portugal|Seville|C[óo]rdoba|Ja[ée]n|B[ae]tic",
    "Italy / Sicily": r"Ital|Genoa|Venice|Sicily|Apulia|Puglia|Tuscan|Naples|Rome\b|Roman",
    "Provence / France": r"Provence|Marseille|France|French|Rouen|Normand",
    "Greece / Aegean": r"Greece|Greek|Crete|Minoan|Athens|Aegean|Delos",
    "Maghreb / Tunisia / Libya": r"Tunis|Maghreb|Morocco|Algeria|Libya|Tripolit|Carthag|Sfax|Ifriq",
    "Egypt": r"Egypt|Nile|Cairo|Fayum|Fustat|Geniza|Ptolem",
    "Nubia / Sudan": r"Nubia|Sudan|Meroe|Kush|Napata|Funj",
    "Ottoman / Turkey / Levant": r"Ottoman|Turkey|Turkish|Istanbul|Anatolia|Aleppo|Syria|Palestine|Levant|Lebanon|Nablus",
    "Persia / Iran": r"Persia|Iran|Safavid",
    "Arabia / Gulf / Yemen": r"Arabia|Yemen|Oman|Gulf|Mecca|Hejaz",
    "India / South Asia": r"India|Tamil|Chola|Bengal|Gujarat|Mughal|Pakistan|Sri Lanka|Ceylon|Harappa|Indus",
    "Central Asia / Steppe": r"Mongol|Central Asia|Steppe|Silk Road|Kazakh|Turkic|Uzbek|Tibet",
    "Russia / E. Europe": r"Russia|Moscow|Siberia|Slav|Poland|Ukrain",
    "China": r"China|Chinese|Song|Tang |Ming|Qing|Zhou|Shang|Han ",
    "Japan / Korea": r"Japan|Korea|Edo|Meiji",
    "Southeast Asia": r"Indonesia|Malaysia|Java|Sumatra|Thai|Vietnam|Philippines|Burma|Cambodia|Angkor|Malay|Singapore",
    "Australia / NZ": r"Australia|New Zealand|Maori|Sydney",
    "Pacific islands": r"Pacific|Polynesia|Samoa|Fiji|Tonga|Hawai|Tahiti",
    "Caribbean": r"Caribbean|Jamaica|Cuba|Barbados|Haiti|Saint-Domingue|West Indies",
    "Andes / S. America": r"Brazil|Peru|Andes|Argentin|Chile|Bolivia|Andean|Moche|Inca",
    "Mesoamerica": r"Maya|Aztec|Mexico|Mesoamerica|Olmec|Guatemala|Belize|Nicaragua",
    "N. America": r"United States|America|Canada|Massachusetts|Nantucket|New England|California|Washington|Alaska|Greenland|Inuit|Nuxalk|Chicago|Cincinnati|Ohio",
    "West Africa": r"Nigeria|Ghana|Dahomey|Benin|Niger|Sierra Leone|Senegal|Guinea|Cameroon|Calabar|Biafra|Burkina|Gambia|Sahel",
    "Ethiopia / Horn": r"Ethiopia|Aksum|Axum|Abyssin|Somali|Eritrea|Gondar",
    "East / Southern / Central Africa": r"Kenya|Tanzania|Swahili|Zanzibar|Mozambique|Zimbabwe|South Africa|Madagascar|Pemba|Congo|Zaire|Angola|Uganda",
    "Scandinavia / Iceland": r"Norway|Norse|Iceland|Sweden|Denmark|Scandinav|Viking|Greenland",
    "Britain / Ireland": r"Britain|England|English|Ireland|Irish|Scotland|Anglo|London|Hull|Whitby",
    "Germany / Low Countries": r"German|Dutch|Netherlands|Holland|Flanders|Belgi|Antwerp|Hanse|Hamburg",
}
THING_PROBES = {
    "olive": r"olive", "palm oil / kernel": r"palm", "coconut / copra": r"coconut|copra", "sesame": r"sesame",
    "soy": r"\bsoy", "groundnut / peanut": r"groundnut|peanut|arachis", "cottonseed": r"cotton",
    "rapeseed / canola / mustard": r"rapeseed|canola|mustard|brassica|colza", "sunflower": r"sunflower",
    "linseed / flax": r"linseed|flax", "shea": r"\bshea", "butter": r"butter", "ghee": r"ghee",
    "lard / tallow / suet": r"lard|tallow|suet|dripping", "whale / spermaceti": r"whal|spermaceti",
    "fish oil / eulachon / cod liver": r"fish oil|eulachon|cod[- ]liver|herring|seal oil|train oil",
    "margarine / hydrogenation": r"margarine|hydrogen|shortening|crisco|oleo", "soap": r"\bsoap",
    "lamps / lighting": r"\blamp|candle|lighting|kerosene|gas light", "cacao": r"cacao|cocoa",
    "dairy / milk fat (herders)": r"milk|cheese|yak|camel|pastoral|cattle", "insects / game fat / marrow": r"marrow|bone grease|insect|game|tail fat|fat-tail",
    "nutrition science / health": r"cholesterol|heart|dietary|trans fat|health|Keys|AHA|diet",
    "adulteration / fraud / law": r"adulterat|fraud|counterfeit|standard|tax|duty|law",
}


def load(p):
    with open(p, encoding="utf-8") as f:
        return json.load(f)


# ---------------------------------------------------------------- dates
def parse_year_range(s):
    """Return (lo, hi) in astronomical-ish years (BC negative) or None."""
    if not s:
        return None
    s = re.sub(r"\([^)]*\)", " ", s)              # drop parentheticals
    mc = re.search(r"(early|mid|late)?\s*(\d{1,2})(?:st|nd|rd|th)[- ]century(?:\s*(BC|AD))?", s, re.I)
    if mc:
        n = int(mc.group(2)); bc = (mc.group(3) or "").upper() == "BC"
        lo, hi = (n - 1) * 100, n * 100
        w = (mc.group(1) or "").lower()
        if w == "early": hi = lo + 33
        elif w == "mid": lo, hi = lo + 33, lo + 66
        elif w == "late": lo = lo + 66
        return (-hi, -lo) if bc else (lo, hi)
    s = s.replace(",", "")                          # 40,000 -> 40000
    parts = re.split(r"\s*[–—-]\s*|\s+to\s+", s)
    vals = []
    for part in parts:
        m = re.search(r"(\d{1,6})", part)
        if not m:
            continue
        n = int(m.group(1))
        era = "BC" if re.search(r"\bBC\b|\bBCE\b", part) else ("AD" if re.search(r"\bAD\b|\bCE\b", part) else None)
        vals.append([n, era])
    if not vals:
        return None
    # inherit era from the following part, else AD
    for i in range(len(vals) - 1, -1, -1):
        if vals[i][1] is None:
            vals[i][1] = vals[i + 1][1] if i + 1 < len(vals) and vals[i + 1][1] == "BC" else "AD"
    # abbreviated second year: "1769–71" -> 1771, "1613–54" -> 1654 (otherwise it reads as AD 71)
    if len(vals) >= 2 and vals[0][1] == "AD" and vals[1][1] == "AD" and vals[1][0] < vals[0][0]:
        d0, d1 = len(str(vals[0][0])), len(str(vals[1][0]))
        if d1 < d0:
            base = int(str(vals[0][0])[: d0 - d1] + "0" * d1)
            vals[1][0] = base + vals[1][0]
    ys = [(-n if e == "BC" else n) for n, e in vals]
    return (min(ys), max(ys))


def geo_bucket(lat, lng):
    """Crude, ORDERED lat/lng boxes; approximate by design — only for spotting empty zones."""
    if lat >= 66: return "Arctic / Subarctic"
    if lng < -30:
        if lat >= 30: return "North America"
        if lat >= 8 and lng > -120: return "Mesoamerica / Caribbean"
        if lat >= 8: return "Mesoamerica / Caribbean"
        return "South America / Andes"
    if lng > 141 or (lat < -10 and lng > 100): return "Oceania / Pacific"
    if lat < -12 and lng < 60: return "Southern Africa"
    if lat < 12 and -20 < lng < 55: return "Sub-Saharan Africa (Central/East/West)"
    if 12 <= lat < 20 and -20 < lng < 25: return "Sahel / West Africa"
    if 3 <= lat < 18 and 25 <= lng < 55: return "Horn / East Africa"
    if lat >= 20 and lat < 32 and 24 <= lng <= 36 and lat < 31.5: return "Egypt / Nile"
    if lat < 36 and -20 < lng < 25 and lat >= 20: return "North Africa / Maghreb"
    if 12 <= lat < 32 and 36 <= lng < 62: return "Arabia / Gulf"
    if 95 <= lng < 141 and lat < 24 : return "Southeast Asia"
    if lat < 36 and 60 <= lng < 95: return "South Asia"
    if 24 <= lat and 95 <= lng <= 141: return "East Asia (China/Korea/Japan)"
    if 36 <= lat and 55 <= lng < 95: return "Central Asia / Steppe / Siberia"
    if 29 <= lat < 43 and 25 <= lng < 62: return "Anatolia / Levant / Mesopotamia / Iran"
    if 43 <= lat and 25 <= lng < 60: return "Eastern Europe / Russia / Caucasus"
    if lat >= 54: return "Northern Europe / Atlantic"
    if lat >= 43 or lng > 14: return "Western / Central Europe"
    return "Mediterranean Europe (Iberia / Italy / Greece)"


def words(x):
    if isinstance(x, str):
        return len(re.findall(r"\w+", x))
    if isinstance(x, list):
        return sum(words(i) for i in x)
    if isinstance(x, dict):
        return sum(words(v) for v in x.values())
    return 0


def tier_of(note):
    m = re.match(r"\s*([A-Z]+)", note or "")
    t = m.group(1) if m else ""
    return t if t in TIERS else "NONE"


WEAK_SQ = re.compile(r"popular|journalistic|not read|web|abstract|thin lead|project page|encyclopedia|hostile|partisan|not checked|no source|catalogue|news", re.I)


def quality_class(note):
    """A = primary/book/paper read; B = scholarly secondary; C = weak (popular, journalistic, web, unread, contested);
       U = SECONDARY with no stated quality."""
    t = tier_of(note)
    sq = sub_quality(note)
    if t in WEAK_TIERS:
        return "C"
    if WEAK_SQ.search(sq):
        return "C"
    if t == "ANCHOR":
        return "A"
    if t == "SECONDARY":
        return "B" if sq else "U"
    return "U"


def sub_quality(note):
    m = re.match(r"\s*[A-Z]+\s*\(([^)]*)\)", note or "")
    return m.group(1).lower() if m else ""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", default=".")
    ap.add_argument("--prefix", default="fats-", help="folio id prefix of the program to audit, e.g. fats- or sugar-")
    ap.add_argument("--json")
    ap.add_argument("--md")
    a = ap.parse_args()
    mod = os.path.join(a.repo, "modules")
    folio_files = sorted(f for f in glob.glob(os.path.join(mod, a.prefix + "*.json"))
                         if not f.endswith(".nexus.json") and not f.endswith(".overview.json"))
    folios = []
    for f in folio_files:
        d = load(f)
        base = f[:-5]
        d["_nexus"] = load(base + ".nexus.json") if os.path.exists(base + ".nexus.json") else None
        d["_ov"] = load(base + ".overview.json") if os.path.exists(base + ".overview.json") else None
        folios.append(d)
    folios.sort(key=lambda d: d["period"]["start"])
    all_ids = {(d["id"], e["id"]): e for d in folios for c in d["categories"] for e in c["entries"]}
    fats_ids = {d["id"] for d in folios}

    # ---------- external folio ids for xlink resolution
    reg_ids = set()
    try:
        gi = load(os.path.join(mod, "_global_index.json"))
        ent = gi.get("entries", gi)
        reg_ids = set(ent.keys()) if isinstance(ent, dict) else set()
    except Exception:
        pass

    out = {}
    for d in folios:
        fid = d["id"]
        R = collections.OrderedDict()
        ents = []
        cat_counts = collections.OrderedDict()
        for c in d["categories"]:
            cat_counts[c["id"]] = len(c["entries"])
            for e in c["entries"]:
                e = dict(e); e["_cat"] = c["id"]; ents.append(e)
        n = len(ents)
        R["entries"] = n
        R["categories"] = cat_counts
        R["empty_categories"] = [c for c in CATS if cat_counts.get(c, 0) == 0]
        R["cat_order_ok"] = [c["id"] for c in d["categories"]] == CATS
        R["groups"] = len({e["group"] for e in ents})

        # ----- missing fields / coords
        miss = collections.defaultdict(list)
        for e in ents:
            for k in REQ:
                if k not in e or e[k] in (None, "", []):
                    miss[k].append(e["id"])
        R["missing_fields"] = dict(miss)
        cc = collections.Counter(tuple(e["coords"]) for e in ents if e.get("coords"))
        R["coords_shared_by_4plus"] = {f"{k[0]},{k[1]}": v for k, v in cc.items() if v >= 4}
        R["coords_bad"] = [e["id"] for e in ents if not e.get("coords") or len(e["coords"]) != 2
                           or abs(e["coords"][0]) > 90 or abs(e["coords"][1]) > 180]

        # ----- evidence
        parsed_pre = {e["id"]: parse_year_range(e.get("date", "")) for e in ents}
        tiers = collections.Counter(tier_of(e.get("note")) for e in ents)
        R["tiers"] = {t: tiers.get(t, 0) for t in TIERS + ["NONE"]}
        R["anchor_pct"] = round(100 * tiers.get("ANCHOR", 0) / n, 1)
        qc = collections.Counter(quality_class(e.get("note")) for e in ents)
        R["quality_classes"] = {k: qc.get(k, 0) for k in "ABCU"}
        R["weak_ids"] = [e["id"] for e in ents if quality_class(e.get("note")) == "C"]
        R["unspecified_quality_ids"] = [e["id"] for e in ents if quality_class(e.get("note")) == "U"]
        R["weak_pct"] = round(100 * qc.get("C", 0) / n, 1)
        R["no_page_ref"] = [e["id"] for e in ents if not PAGEREF.search(e.get("note", ""))]
        R["note_len_median"] = sorted(len(e.get("note", "")) for e in ents)[n // 2]
        R["short_notes_lt150"] = [e["id"] for e in ents if len(e.get("note", "")) < 150]
        wm = {}
        for k, rx in WEAK_MARKERS.items():
            wm[k] = [e["id"] for e in ents if re.search(rx, e.get("note", ""), re.I)]
        R["weak_markers"] = wm
        # ANCHOR entries that also carry a web / not-read marker are suspicious
        R["anchor_but_web_or_notread"] = []   # superseded by mixed_tier_anchor_with_secondary_clause (below)
        R["mixed_tier_anchor_with_secondary_clause"] = [e["id"] for e in ents if tier_of(e.get("note")) == "ANCHOR"
                                                        and re.search(r"SECONDARY (?:for|within)|within (?:an |this )?(?:otherwise )?ANCHOR|SECONDARY for that", e.get("note", ""))]
        R["full_period_dates_ge90pct"] = [e["id"] for e in ents if parsed_pre.get(e["id"]) and (parsed_pre[e["id"]][1] - parsed_pre[e["id"]][0]) >= 0.9 * (d["period"]["end"] - d["period"]["start"])]
        R["subquality"] = dict(collections.Counter(sub_quality(e.get("note")) for e in ents if sub_quality(e.get("note"))).most_common(8))
        auth = collections.Counter()
        per_entry_auth = {}
        for e in ents:
            s = {m.group(1) + " " + m.group(2) for m in AUTHOR_RE.finditer(e.get("note", ""))}
            per_entry_auth[e["id"]] = s
            auth.update(s)
        R["top_sources"] = auth.most_common(6)
        kw = {}
        for name, rx in KEY_WORKS.items():
            hit = [e["id"] for e in ents if re.search(rx, e.get("note", ""))]
            if hit:
                kw[name] = len(hit)
        R["key_works_entries_citing"] = dict(sorted(kw.items(), key=lambda kv: -kv[1])[:6])
        R["entries_citing_no_key_work"] = [e["id"] for e in ents if not any(re.search(rx, e.get("note", "")) for rx in KEY_WORKS.values())]
        R["entries_with_no_author_year_cite"] = [e["id"] for e in ents if not per_entry_auth[e["id"]]]
        if auth:
            top, cnt = auth.most_common(1)[0]
            R["top_source_share_pct"] = round(100 * cnt / n, 1)

        # ----- dates / coverage
        p0, p1 = d["period"]["start"], d["period"]["end"]
        span = p1 - p0
        parsed = {}
        for e in ents:
            parsed[e["id"]] = parse_year_range(e.get("date", ""))
        R["date_unparsed"] = [e["id"] for e in ents if parsed[e["id"]] is None]
        R["date_outside_period"] = [e["id"] for e in ents if parsed[e["id"]] and
                                    (parsed[e["id"]][1] < p0 - 0.05 * span or parsed[e["id"]][0] > p1 + 0.05 * span)]
        # Era-sign check (the fats ec31 lesson): a date whose BC/AD marker contradicts the folio's own
        # period, or whose range is in the wrong order after parsing, is a typo until proved otherwise.
        # Calibrated-date figures in the NOTE that disagree with the DATE are listed separately.
        def _era_bad(e):
            ds = re.sub(r"\([^)]*\)", " ", e.get("date", ""))
            bc = re.search(r"\b(BC|BCE)\b", ds); ad = re.search(r"\b(AD|CE)\b", ds)
            return bool((bc and not ad and p0 > 0) or (ad and not bc and p1 <= 0))
        R["date_era_sign_suspect"] = [e["id"] for e in ents if _era_bad(e)]
        R["date_note_cal_mismatch"] = []
        for e in ents:
            pr = parsed[e["id"]]
            if not pr:
                continue
            for m in re.finditer(r"(\d[\d,]{2,6})\s*(?:±\s*\d+\s*)?(cal\.?\s*BC|cal\.?\s*AD|BC|BCE|AD|CE)\b", e.get("note", "")):
                n_ = int(m.group(1).replace(",", "")); neg = "B" in m.group(2).upper()
                y = -n_ if neg else n_
                # a figure far outside the entry's own date AND the folio period is worth a human look
                if (y < pr[0] - 0.5 * max(span, 1) or y > pr[1] + 0.5 * max(span, 1)) and not (p0 - span <= y <= p1 + span):
                    R["date_note_cal_mismatch"].append(f'{e["id"]}: {m.group(0)}')
                    break
        wide = [e["id"] for e in ents if parsed[e["id"]] and (parsed[e["id"]][1] - parsed[e["id"]][0]) >= 0.5 * span]
        R["wide_date_entries_ge50pct_of_period"] = wide
        R["wide_date_pct"] = round(100 * len(wide) / n, 1)
        mids = sorted((sum(parsed[e["id"]]) / 2) for e in ents if parsed[e["id"]])
        bins = [0] * 5
        for m in mids:
            i = min(4, max(0, int((m - p0) / span * 5)))
            bins[i] += 1
        R["fifths_by_midpoint"] = bins
        pts = [p0] + mids + [p1]
        gaps = [(pts[i + 1] - pts[i], pts[i], pts[i + 1]) for i in range(len(pts) - 1)]
        g = max(gaps)
        R["largest_gap_pct_of_period"] = round(100 * g[0] / span, 1)
        R["largest_gap_years"] = [round(g[1]), round(g[2])]
        R["empty_fifths"] = [i + 1 for i, b in enumerate(bins) if b == 0]

        gb = collections.Counter(geo_bucket(e["coords"][0], e["coords"][1]) for e in ents if e.get("coords") and len(e["coords"]) == 2)
        R["geo_buckets"] = dict(gb)
        R["ordinals_in_entry_text"] = [e["id"] for e in ents if re.search(r"\b\d+(?:st|nd|rd|th)\b|\b(?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth)[- ]century",
                                          e.get("hint", "") + " " + e.get("date", ""), re.I)]

        # ----- timeline
        tl_ids = {ev.get("entryId") for lane in d.get("timeline", []) for ev in lane.get("events", [])}
        R["not_on_timeline"] = [e["id"] for e in ents if e["id"] not in tl_ids]
        R["timeline_dangling"] = sorted(i for i in tl_ids if i and (fid, i) not in all_ids)

        # ----- xlinks
        xl_out = xl_in_fats = xl_ext = nonrecip = 0
        no_x = []
        for e in ents:
            xs = e.get("xlinks", [])
            if not xs:
                no_x.append(e["id"])
            for x in xs:
                tf, _, te = x.partition("::")
                if tf in fats_ids:
                    xl_in_fats += 1
                    t = all_ids.get((tf, te))
                    if t is None:
                        R.setdefault("xlinks_dangling", []).append(f"{e['id']}->{x}")
                    elif f"{fid}::{e['id']}" not in t.get("xlinks", []):
                        nonrecip += 1
                else:
                    xl_ext += 1
        R["xlinks_total"] = xl_in_fats + xl_ext
        R["xlinks_within_fats"] = xl_in_fats
        R["xlinks_outside_fats"] = xl_ext
        R["xlinks_non_reciprocal"] = nonrecip
        R["entries_without_xlinks_pct"] = round(100 * len(no_x) / n, 1)
        R["entries_without_xlinks"] = no_x

        # ----- nexus
        nx = d["_nexus"]
        if nx:
            nid = {nd["id"]: nd for nd in nx["nodes"]}
            eid = {e["id"] for e in ents}
            ext = {i for i, nd in nid.items() if nd.get("external")}
            R["nexus_nodes"] = len(nid) - len(ext)
            R["nexus_external_nodes"] = len(ext)
            R["nexus_edges"] = len(nx["edges"])
            R["nexus_entries_not_in_nexus_pct"] = round(100 * len(eid - set(nid)) / n, 1)
            R["nexus_nodes_not_entries"] = sorted(set(nid) - eid - ext)
            deg = collections.Counter()
            back = []
            for ed in nx["edges"]:
                a_, b_ = ed[0], ed[1]
                deg[a_] += 1; deg[b_] += 1
                if a_ in nid and b_ in nid and nid[a_].get("year") is not None and nid[b_].get("year") is not None:
                    if ed[2] != "loose" and a_ not in ext and b_ not in ext and nid[a_]["year"] > nid[b_]["year"]:
                        back.append(f"{a_}->{b_}")
            R["nexus_edge_endpoints_dangling"] = [f"{ed[0]}->{ed[1]}" for ed in nx["edges"] if ed[0] not in nid or ed[1] not in nid]
            R["nexus_edges_running_backwards_in_time"] = back
            R["nexus_edge_types"] = dict(collections.Counter(ed[2] for ed in nx["edges"]))
            R["nexus_loose_pct"] = round(100 * sum(1 for ed in nx["edges"] if ed[2] == "loose") / max(1, len(nx["edges"])), 1)
            R["nexus_isolated_nodes"] = [i for i in nid if deg[i] == 0 and i not in ext]
            R["nexus_nodes_without_src"] = [i for i, nd in nid.items() if not nd.get("src")]
        else:
            R["nexus_nodes"] = None

        # ----- overview
        ov = d["_ov"]
        if ov:
            eid = {e["id"] for e in ents}
            txt = json.dumps(ov, ensure_ascii=False)
            refs = set(re.findall(r"\[\[([^\]]+)\]\]", txt))
            for sec in ("big_ideas", "regions"):
                for it in ov.get(sec, []):
                    refs.update(it.get("entries", []))
            for th in ov.get("threads", []):
                for b in th.get("beats", []):
                    if b.get("entry"):
                        refs.add(b["entry"])
            for tp in ov.get("turning_points", []):
                if tp.get("entry"):
                    refs.add(tp["entry"])
            R["ov_dangling_refs"] = sorted(refs - eid)
            R["ov_entries_never_mentioned"] = sorted(eid - refs)
            R["ov_entries_never_mentioned_pct"] = round(100 * len(eid - refs) / n, 1)
            beat_entries = collections.Counter()
            for th in ov.get("threads", []):
                for b in th.get("beats", []):
                    if b.get("entry"):
                        beat_entries[b["entry"]] += 1
            R["ov_entries_in_a_thread_pct"] = round(100 * len(beat_entries) / n, 1)
            R["ov_entries_in_2plus_threads"] = [k for k, v in beat_entries.items() if v > 1]
            R["ov_counts"] = {"big_ideas": len(ov.get("big_ideas", [])), "threads": len(ov.get("threads", [])),
                              "turning_points": len(ov.get("turning_points", [])),
                              "beats_per_thread": [len(t.get("beats", [])) for t in ov.get("threads", [])]}
            R["ov_rule_violations"] = []
            if not 3 <= len(ov.get("big_ideas", [])) <= 6: R["ov_rule_violations"].append("big_ideas not 3-6")
            if not 3 <= len(ov.get("threads", [])) <= 7: R["ov_rule_violations"].append("threads not 3-7")
            if any(len(t.get("beats", [])) < 3 for t in ov.get("threads", [])): R["ov_rule_violations"].append("thread with <3 beats")
            if not 8 <= len(ov.get("turning_points", [])) <= 12: R["ov_rule_violations"].append("turning_points not 8-12")
            keys = {t["key"] for t in ov.get("threads", [])}
            if any(tp.get("thread") not in keys for tp in ov.get("turning_points", [])): R["ov_rule_violations"].append("turning point without valid thread")
            R["ov_words"] = words({k: ov.get(k) for k in ("thesis", "big_ideas", "threads", "turning_points")})
            R["ov_reviewed"] = ov.get("reviewed")
            R["ov_has_before_after"] = ("before" in ov, "after" in ov)
            # regions
            regs = {r["region"]: r for r in ov.get("regions", [])}
            R["ov_region_order_ok"] = [r["region"] for r in ov.get("regions", [])] == REGION_ORDER
            reg_counts = collections.OrderedDict((k, len(regs[k]["entries"]) if k in regs else None) for k in REGION_ORDER)
            R["region_counts"] = reg_counts
            seen = collections.Counter(i for r in regs.values() for i in r["entries"])
            R["region_dupes"] = [k for k, v in seen.items() if v > 1]
            R["region_unassigned"] = sorted(eid - set(seen))
            stale = []
            for k, r in regs.items():
                t = " ".join(r.get("text", []))
                m = re.match(r"\s*(" + "|".join(NUMWORDS) + r")\s+(?:\w+\s+){0,2}entr(?:y|ies)\b", t, re.I)
                if m:
                    claimed = NUMWORDS[m.group(1).lower()]
                    if claimed != len(r["entries"]):
                        stale.append(f"{k}: text says '{m.group(0)}', block holds {len(r['entries'])}")
            R["ov_region_text_count_mismatch"] = stale
            # sources
            src = ov.get("sources", {})
            contested_txt = json.dumps(src.get("contested", []), ensure_ascii=False)
            weak_ids = [e["id"] for e in ents if tier_of(e.get("note")) in {"CONTESTED", "UNVERIFIED", "LEGEND"}]
            R["ov_weak_entries_missing_from_sources_contested"] = [i for i in weak_ids if f"[[{i}]]" not in contested_txt]
            gaps_txt = " ".join(src.get("gaps", []))
            R["ov_gaps_len_items"] = len(src.get("gaps", []))
            # stale-gap heuristic: gap text claims "no entry/nothing" for a place the folio now has entries for
            # (kept simple: flag if gaps mention Americas/Africa/Maya/Aksum/Swahili while regions say entries exist)
            flags = []
            for kw, rg in (("Maya", "Americas"), ("Americas", "Americas"), ("Aksum", "Africa"),
                           ("Swahili", "Africa"), ("Africa has one", "Africa")):
                if kw in gaps_txt and rg in regs and regs[rg]["entries"]:
                    flags.append(f"gaps mention '{kw}' but {rg} block holds {len(regs[rg]['entries'])} entries — check it is not stale")
            R["ov_possible_stale_gaps"] = flags
            # numbers cited in overview vs the entry text
            emap = {e["id"]: e for e in ents}
            numbad = []
            def chk(text, eids, where):
                for num in re.findall(r"\b\d[\d,\.]*\d\b|\b\d{3,}\b", text):
                    nn = num.replace(",", "")
                    if len(nn) < 3 or re.fullmatch(r"(1[0-9]|20)\d\d", nn):   # skip plain years
                        continue
                    blob = " ".join(emap[i]["label"] + " " + emap[i]["hint"] + " " + emap[i].get("note", "") + " " + emap[i]["date"]
                                    for i in eids if i in emap).replace(",", "")
                    if nn not in blob:
                        numbad.append(f"{where}: '{num}' not found in {','.join(eids)}")
            for th in ov.get("threads", []):
                for b in th.get("beats", []):
                    if b.get("entry"): chk(b.get("text", ""), [b["entry"]], f"beat {th['key']}/{b['entry']}")
            for tp in ov.get("turning_points", []):
                if tp.get("entry"): chk(tp.get("text", ""), [tp["entry"]], f"turning {tp.get('date')}")
            for bi in ov.get("big_ideas", []):
                chk(bi.get("text", ""), bi.get("entries", []), f"big_idea '{bi['title'][:30]}'")
            R["ov_numbers_not_found_in_cited_entries"] = numbad
            R["ov_ordinals"] = len(re.findall(r"\b\d+(?:st|nd|rd|th)\b", txt))
        else:
            R["ov_missing"] = True
        out[fid] = R

    # ----------------------------------------------------- program-level
    prog = {}
    prog["folios"] = len(folios)
    prog["entries"] = sum(r["entries"] for r in out.values())
    reg_tot = collections.Counter()
    for r in out.values():
        for k, v in (r.get("region_counts") or {}).items():
            reg_tot[k] += v or 0
    prog["entries_by_region"] = dict(reg_tot)
    prog["region_by_folio_matrix"] = {fid: r.get("region_counts") for fid, r in out.items()}
    prog["empty_region_folio_cells"] = [(fid, k) for fid, r in out.items() for k, v in (r.get("region_counts") or {}).items() if v == 0]
    cat_tot = collections.Counter()
    for r in out.values():
        for k, v in r["categories"].items():
            cat_tot[k] += v
    prog["entries_by_category"] = dict(cat_tot)
    tt = collections.Counter()
    for r in out.values():
        tt.update(r["tiers"])
    prog["tiers"] = dict(tt)
    gt = collections.defaultdict(dict)
    for fid, r in out.items():
        if fid.startswith("_"): continue
        for b, v in r["geo_buckets"].items():
            gt[b][fid] = v
    prog["geo_bucket_totals"] = {b: sum(v.values()) for b, v in sorted(gt.items(), key=lambda kv: -sum(kv[1].values()))}
    prog["geo_bucket_by_folio"] = dict(gt)
    allb = ["Western / Central Europe", "Mediterranean Europe (Iberia / Italy / Greece)", "Northern Europe / Atlantic",
            "Eastern Europe / Russia / Caucasus", "Anatolia / Levant / Mesopotamia / Iran", "Egypt / Nile", "Arabia / Gulf",
            "North Africa / Maghreb", "Sahel / West Africa", "Horn / East Africa", "Sub-Saharan Africa (Central/East/West)",
            "Southern Africa", "Central Asia / Steppe / Siberia", "South Asia", "East Asia (China/Korea/Japan)", "Southeast Asia",
            "Oceania / Pacific", "North America", "Mesoamerica / Caribbean", "South America / Andes", "Arctic / Subarctic"]
    prog["geo_buckets_with_zero_entries_program_wide"] = [b for b in allb if b not in gt]
    # program-wide source concentration
    allauth = collections.Counter()
    for d in folios:
        for c in d["categories"]:
            for e in c["entries"]:
                for m in AUTHOR_RE.finditer(e.get("note", "")):
                    allauth[m.group(1) + " " + m.group(2)] += 1
    prog["top_sources"] = allauth.most_common(15)
    kwp = collections.Counter()
    for d in folios:
        for c in d["categories"]:
            for e in c["entries"]:
                for name, rx in KEY_WORKS.items():
                    if re.search(rx, e.get("note", "")):
                        kwp[name] += 1
    prog["key_works_entries_citing"] = kwp.most_common()
    # duplicate-ish labels across folios (cheap near-duplicate detector)
    def norm(s):
        return re.sub(r"[^a-z0-9 ]", "", s.lower())
    lab = collections.defaultdict(list)
    for (fid, eid), e in all_ids.items():
        toks = frozenset(w for w in norm(e["label"]).split() if len(w) > 4)
        lab[toks].append(f"{fid}::{eid}")
    order = [d["id"] for d in folios]
    def matrix(probes, fields):
        m = {}
        for name, rx in probes.items():
            row = {}
            for d in folios:
                cnt = 0
                for c in d["categories"]:
                    for e in c["entries"]:
                        if re.search(rx, " ".join(e.get(f, "") for f in fields), re.I):
                            cnt += 1
                row[d["id"]] = cnt
            m[name] = row
        return m
    prog["place_probe_matrix"] = matrix(PLACE_PROBES, ["label", "loc"])
    prog["thing_probe_matrix"] = matrix(THING_PROBES, ["label", "hint"])
    prog["place_probes_zero_cells"] = {k: [f for f in order if v[f] == 0] for k, v in prog["place_probe_matrix"].items()}
    prog["thing_probes_zero_cells"] = {k: [f for f in order if v[f] == 0] for k, v in prog["thing_probe_matrix"].items()}
    prog["folio_order"] = order
    prog["identical_label_word_sets"] = [v for k, v in lab.items() if len(v) > 1 and len(k) >= 3]
    # Jaccard near-duplicates on label+loc
    items = [(f"{fid}::{eid}", set(w for w in norm(e["label"] + " " + e["loc"]).split() if len(w) > 4)) for (fid, eid), e in all_ids.items()]
    near = []
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            A, B = items[i][1], items[j][1]
            if len(A) >= 4 and len(B) >= 4:
                jac = len(A & B) / len(A | B)
                if jac >= 0.5:
                    near.append((round(jac, 2), items[i][0], items[j][0]))
    prog["near_duplicate_pairs_jaccard_ge_0.5"] = sorted(near, reverse=True)[:25]
    # entries in different folios with identical date + near-identical hint start
    out["_program"] = prog

    # ----------------------------------------------------- gap score (transparent, unweighted sum)
    for fid, r in out.items():
        if fid.startswith("_"):
            continue
        pts = 0
        pts += r["weak_pct"] / 10                                # every 10% weak = 1
        pts += (100 - r["anchor_pct"]) / 25                      # lack of ANCHOR
        pts += len(r["no_page_ref"]) / max(1, r["entries"]) * 10
        pts += r["wide_date_pct"] / 10
        pts += r.get("largest_gap_pct_of_period", 0) / 10
        pts += len(r["empty_categories"]) * 0.5
        pts += len(r.get("region_counts") and [k for k, v in r["region_counts"].items() if v == 0] or []) * 0.7
        pts += r["entries_without_xlinks_pct"] / 20
        pts += r.get("ov_entries_never_mentioned_pct", 0) / 10
        pts += len(r.get("ov_region_text_count_mismatch", [])) * 1.0
        pts += len(r.get("ov_possible_stale_gaps", [])) * 1.0
        pts += len(r.get("ov_numbers_not_found_in_cited_entries", [])) * 0.2
        pts += len(r.get("ov_weak_entries_missing_from_sources_contested", [])) * 0.5
        r["gap_score"] = round(pts, 1)

    if a.json:
        with open(a.json, "w", encoding="utf-8") as f:
            json.dump(out, f, ensure_ascii=False, indent=1, default=list)
    # ------------------------------------------------ markdown summary
    L = []
    P = lambda s="": L.append(s)
    P(f"# {a.prefix.rstrip('-')} program audit — machine output")
    P(f"_generated {datetime.date.today()} by audit-subject-program.py_\n")
    hdr = "| folio | n | ANCHOR% | weak% | no page ref | wide-date% | biggest gap | empty cats | empty regions | no-xlink% | ov never-mentioned% | gap score |"
    P(hdr); P("|" + "---|" * 12)
    for fid, r in out.items():
        if fid.startswith("_"): continue
        er = [k for k, v in (r.get("region_counts") or {}).items() if v == 0]
        P(f"| {fid} | {r['entries']} | {r['anchor_pct']} | {r['weak_pct']} | {len(r['no_page_ref'])} | {r['wide_date_pct']} | "
          f"{r['largest_gap_pct_of_period']}% | {len(r['empty_categories'])} | {len(er)} | {r['entries_without_xlinks_pct']} | "
          f"{r.get('ov_entries_never_mentioned_pct','-')} | **{r['gap_score']}** |")
    md = "\n".join(L)
    if a.md:
        with open(a.md, "w", encoding="utf-8") as f:
            f.write(md + "\n")
    print(md)


if __name__ == "__main__":
    main()
