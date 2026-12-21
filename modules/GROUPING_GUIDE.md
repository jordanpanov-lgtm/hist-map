# Histomap — Grouping Taxonomy

This is the content/taxonomy authoring guide — what `group` to use per category, terminology and
framing rules, and historiographic corrections specific to this project's actual content (history
as datable events, not scientific findings). For the entry/folio **schema** (fields, `dynasty`,
`keywords`, `xlinks`, validation), see `FIELD_GUIDE.md` — the two are deliberately separate files
since schema is mechanical and stable while this taxonomy reflects editorial decisions revised more
often, some of them hard-won across many folios (see the historiographic warnings and terminology
rules below — these came from real mistakes in earlier drafts, not abstract principle).

Every entry has a `"group"` field. For **Power**, group = empire/kingdom subdivision
(e.g. "Western Empire", "Eastern Empire", "Kingdom of France"). For all other categories,
use the taxonomies below. These are the *standard* groups — you may add context-specific
ones (e.g. "Gothic Wars", "First Crusade") but keep the structure.

---

## ⚜️ Power
*Rulers, dynasties, and the exercise of sovereign authority*

**Power entries about a named ruler must be dated to their reign span** (accession – end of rule),
never to a single achievement within that reign. Tag with `SUCCESSION` or a more specific
accession-type tag (`COUP`, `DEPOSED`, `APPOINTED`, `MARRIAGE`) as the content warrants — never a
content-type tag like `CONSTRUCTION`/`TEXT`/`DOCUMENT`. That achievement belongs in its own entry, in
whichever category it actually represents (Expression, Technology, Order...) — see how Rome keeps
Caracalla (Power, reign-dated `211–217`) separate from the Baths of Caracalla (Technology, point-dated
`212`). This is what lets the timeline render an unbroken chain of reign bars (`y2` set per Structural
Invariant §5) instead of scattered single-year dots.

**Exception — pre-state / non-monarchical Power content.** Where there is no named ruler to date a
reign to (archaeological cultures, proto-state horizons), point-dated `EVIDENCE` entries are correct —
see Predynastic Egypt's `predynastic-cultures` lane: five Neolithic culture-horizons rendered as dots,
versus its three attested proto-kings (Scorpion I, Iry-Hor, Ka), which are reign-dated with bars.

**Granularity — one entry per ruler is the default, not a rule.** Pick the tier that keeps the Power
category *and* its timeline lane readable, per folio:

| Tier | When | Example |
|---|---|---|
| Whole-regime block | No individual ruler in the stretch is independently significant/documented | Al-Andalus taifa fragmentation 1031–1086 — one `SUCCESSION` entry for the whole regime, not one per taifa king |
| Compressed reign-cluster | A dynasty mixes well-documented and minor rulers | Nasrid Granada: "Muhammad I to Muhammad IV — building the emirate" bundles four minor sultans into one entry, while Yusuf I and Muhammad V (individually pivotal) get their own |
| One entry per ruler | Reigns are individually significant/documented and not too dense for the folio's span | Roman emperors, Sassanid shahs, Visigothic kings — even very short reigns (Rome's "Year of Six Emperors") stay individual, since the resulting cluster of short bars *is* the meaningful signal |

For long, dynasty-heavy folios (e.g. Egyptian Old/Middle/New Kingdom, ~30 kings per few hundred
years), group by **Dynasty number** (matching standard Egyptological convention) rather than
inventing ad hoc lane names, and default to the compressed-cluster tier — most dynasties collapse
into one or two entries, with only the individually famous kings (Djoser, Sneferu, Khufu, Pepi II)
breaking out on their own.

See "Power entries in Modern folios" below for the modern-period-specific two-lane (Head of State +
Governments) convention, which extends rather than replaces the rules above.

---

## ⚔️ Conflict
| Group | Use for |
|---|---|
| `Civil Wars` | internal Roman/state conflicts, usurpations |
| `Gothic Wars` | conflicts involving Goths (Visigoths, Ostrogoths) |
| `Hunnic Wars` | Attila, Hunnic invasions |
| `Vandal Wars` | Vandal raids and campaigns |
| `Parthian / Persian Wars` | conflicts with Parthia or Sassanid Persia |
| `Rhine Frontier` | Germanic crossings, Rhine/Danube frontier events |
| `Gallic Empire` | breakaway Gallic state conflicts |
| `Palmyrene Conflict` | Zenobia, Palmyrene Empire |
| `[Named War]` | use the specific war name for future periods |

**Peace treaty placement rule:**
- **Peace treaties that END a named war** → `Conflict` (they are the terminal event of the conflict)
- **Diplomatic acts between sovereign powers** (embassies, alliances, personal correspondence) → `Exchange`
- **Religious edicts that also end a conflict** (e.g. Edict of Nantes, Henotikon) → `Order`
- The test: if removing the treaty from Conflict would leave the war's story incomplete, it belongs in Conflict.

---

## ⚖️ Order
Order covers **all government-driven acts** — laws, decrees, administrative reforms, fiscal policy, trade legislation, and any state intervention in economic or social life.

**The key distinguishing question:** *Did a government or sovereign authority cause this?* If yes → Order. If it emerged from market forces, demographic change, ecological factors, or non-state actors → Economy.

| Group | Use for |
|---|---|
| `Imperial Law` | law codes, constitutions, compilations |
| `Constitutional Law` | constitutions, charters, declarations of rights |
| `Administrative Reform` | provincial reorganisation, offices, bureaucracy, prefectural systems |
| `Military Decree` | conscription, frontier policy, army reforms |
| `Ecclesiastical Act` | edicts touching religion (even if issued by ruler) |
| `Fiscal & Monetary Policy` | taxation systems, currency reform, state debt, budget legislation, sovereign defaults |
| `Trade Legislation` | tariff laws, trade agreements, trade monopolies, free trade decrees |
| `Colonial Law` | colonial charters, governance acts, indigenous rights legislation |
| `Social Reform` | state-driven changes to social structure, education, welfare |
| `Human Rights` | legal recognition or denial of rights; judicial landmark cases |
| `Health & Consumer Law` | food-safety, additive, labelling and liability law and official dietary guidance — the home of a subject folio’s regulation of what is in the food (as distinct from taxes, which are `Fiscal & Monetary Policy`) |

**Examples of what belongs in Order (not Economy):**
- Philip II's bankruptcies → `Fiscal & Monetary Policy` (Crown decision)
- Colbert's mercantilist ordinances → `Trade Legislation` (state policy)
- Code Noir → `Colonial Law` (legislative act)
- Necker's Compte rendu → `Fiscal & Monetary Policy` (state transparency act)
- Ferry's education laws → `Social Reform` (government legislation)
- Free Trade Decree of 1778 → `Trade Legislation`

---

## 🙏 Belief
| Group | Use for |
|---|---|
| `Church of Rome` | Rome-centred Christianity (replaces "Catholic / Western Church") |
| `Eastern Church` | Constantinople-centred Christianity |
| `Christological Controversy` | Nestorian, Monophysite, Chalcedonian disputes |
| `Church of the East (Nestorian)` | Syriac Christianity centred on Seleucia-Ctesiphon |
| `Graeco-Roman Polytheism` | Traditional Roman/Greek religion, mystery cults — NOT "pagan" or "non-Christian" |
| `Traditional Arab Religion` | Pre-Islamic Arabian religious practice |
| `Zoroastrianism` | Sasanian state religion and related traditions |
| `Manichaeism` | Mani's syncretic religion |
| `Judaism` | Jewish communities and institutions |
| `Buddhism` | Buddhist traditions and institutions |
| `Persecution` | State persecution of any religious group |
| `Missions & New Churches` | Missionary activity, new Christian communities |
| `[Specific Tradition]` | Always name the actual tradition — never use "non-[religion]" framing |

**Key rule:** Never define a tradition by what it is *not* relative to another. "Non-Christian", "non-Muslim", "non-Western" are not valid groups. Name what the tradition *is*.

---

## ✨ Expression
| Group | Use for |
|---|---|
| `Architecture` | buildings, monuments, urban projects |
| `Sculpture & Relief` | stone carving, sarcophagi, triumphal reliefs |
| `Mosaic & Painting` | floor/wall mosaics, panel painting, fresco |
| `Metalwork & Luxury Arts` | coins, plate, ivory, jewellery, enamel |
| `Manuscript & Book Arts` | illuminated manuscripts, decorated codices |
| `Music & Performance` | documented musical instruments, performance records, music theory texts, court musicians, named composers — include even when evidence is indirect (instrument depictions on reliefs, descriptions in literary sources) |
| `Literature & Poetry` | verse, epic, drama (as artistic works, not scholarship) |
| `Cookery & Food Writing` | recipe collections, cookbooks, dining and banquet texts — and evidence that a food is *absent* from them (the natural home of a subject folio's food texts) |
| `Advertising & Popular Culture` | commercial imagery, brand icons, slogans and mass-market products shaping taste — the home of a subject folio’s advertising and packaging evidence |

---

## 💡 Thought
| Group | Use for |
|---|---|
| `History & Chronicle` | annals, chronicles, narrative histories |
| `Theology` | systematic theology, biblical commentary, apologetics |
| `Philosophy` | philosophical works, Neoplatonism, ethics |
| `Science & Geography` | natural history, medicine, astronomy, cartography |
| `Political Theory` | works on governance, law theory, political philosophy |
| `Letters & Correspondence` | letter collections as intellectual sources |
| `Grammar & Lexicography` | grammars, dictionaries, glossaries and etymologies — the fixing of a language's vocabulary, and the evidence for when a thing first has a name |

---

## 💰 Economy
Economy covers **material life independent of government decree** — how people produce, trade, survive, and how economic conditions emerge from non-state forces. This includes bottom-up economic activity, demographic change, ecological factors, and structural economic shifts.

**The key distinguishing question:** *Did this emerge from material, demographic or ecological forces rather than a government decision?* If yes → Economy. If a government caused it → Order.

| Group | Use for |
|---|---|
| `Agriculture & Land` | farming systems, land use, irrigation, crop introduction, famine, enclosure |
| `Trade & Commerce` | merchant activity, commercial networks, market prices, trading companies as economic actors |
| `Industry & Production` | manufacturing, mining, craft production, factory system, industrialisation |
| `Fiscal & Monetary` | currency debasement, inflation, market-driven economic crises, silver flows — when not caused by a single government act |
| `Epidemic & Demographic` | plague, population decline or growth, migration as demographic phenomenon |
| `Climate & Environment` | droughts, famines, ecological shifts affecting material life |
| `Nomadic & Subsistence` | hunter-gatherer, pastoral, nomadic economies; the transition between economic modes (nomadic → agricultural; agricultural → urban) |

**Examples of what belongs in Economy (not Order):**
- Potosí silver and the Price Revolution → `Fiscal & Monetary` (market-driven inflation)
- Columbian Exchange crops (potato, maize) transforming European diet → `Agriculture & Land`
- Black Death demographic collapse → `Epidemic & Demographic`
- Haussmann's Paris displacement of workers → `Trade & Commerce` (social consequence of urban economics)
- French industrialisation — railways and banking → `Industry & Production`
- Huguenot refugees bringing manufacturing skills to Prussia → `Trade & Commerce`

**Economy vs Exchange:** Economy covers production and material conditions *within* a society or region. Exchange covers the *movement* of goods, people, and ideas *across* boundaries. The Incense Road as a route → Exchange. The agricultural surplus that fuels it → Economy.

**Economy vs Order:** When a government explicitly legislates an economic condition, it goes in Order (Colbert's tariffs, Free Trade Decree, Code Noir). When the economic condition emerges from market forces, demographic change or ecology, it goes in Economy (silver inflation, famine, industrialisation).

---

## ⚙️ Technology
| Group | Use for |
|---|---|
| `Military Engineering` | fortifications, siege technology, naval construction |
| `Civil Engineering` | roads, aqueducts, bridges, harbours |
| `Information & Communication` | writing technology, book production, archives |
| `Agriculture & Industry` | mills, crop innovation, metallurgy |

---

## 🌍 World
| Group | Use for |
|---|---|
| `Geopolitical Shift` | new empires, state collapses, territorial changes |
| `Migration & Invasion` | population movements, barbarian settlements |
| `Climate & Environment` | droughts, earthquakes, volcanic events, cooling |
| `Epidemic` | pandemic-scale disease events |

---

## Notes for Claude when generating new folios

When asked to generate a new histomap folio, always:
1. Add `"group"` to **every** entry using these taxonomies
2. Use context-specific conflict group names (e.g. "First Crusade", "Hundred Years War")
   rather than generic ones where the period has a named conflict
3. For Belief, always specify the actual tradition/stream — never use "non-[religion]" framing
4. For Expression, always specify the medium — never leave ungrouped
5. Power entries always use empire/kingdom subdivision as group + dynasty field
6. **The Economy / Order distinction is critical.** Before placing any economic entry, ask: *Did a government cause this?* If yes → Order. If it emerged from material/demographic/ecological forces → Economy. When in doubt, ask which category's absence would leave the folio's story more incomplete.
7. **Always look for Music & Performance evidence** — instrument finds, court musicians, music theory texts, depictions of instruments on reliefs or mosaics, named performers. Every culture has music; it is consistently underrepresented. Anchor types include: named instrument finds with museum inventory numbers; descriptions in literary sources; instrument depictions on dated visual art; theoretical treatises. Examples by region/period: Roman (hydraulis, Aquincum find 228 CE; Boethius De Institutione Musica); Sassanid (chang/barbat/ney on Taq-e Bostan reliefs; Barbad at court of Khosrow II); Lakhmid/Arab (barbat→oud transmission via al-Hira); Byzantine (Ambrose antiphonal hymnody 386 CE); Islamic (Kitab al-Aghani as primary source); European Medieval/Early Modern (printed music editions with BnF/BL shelfmarks).

**Terms to avoid in authored text (hints, subtitles):**
- `non-Christian`, `non-Muslim`, `non-Western` — define by what it IS, not what it is not
- `barbarian` — use "Germanic peoples", "federate troops", "steppe peoples" etc. as appropriate;
  exception: when directly quoting or describing a primary source that uses the term
- `the last pagans`, `pagan darkness`, `Dark Ages` — teleological framing
- `Eastern` as a synonym for inferior, exotic or underdeveloped
- `Catholic` for pre-schism Western Christianity — use "Church of Rome" before 1054
- `Byzantine` is acceptable as standard historiographic terminology for the Eastern Roman Empire

---

## 🪞 Lives
*Gender, sexuality & the experience of the marginalised — including categorical shifts*

| Group | Use for |
|---|---|
| `Women's Agency` | documented exercise of political, intellectual, economic or creative power by women |
| `Same-Sex Practice & Law` | evidence of same-sex relations, desire or identity; laws regulating them |
| `Gender Variance` | documented gender non-conforming persons, roles or categories |
| `Enslaved Lives` | legal status, resistance, manumission, and the humanity of enslaved persons |
| `Marginalised Communities` | evidence for the lived experience of any systematically excluded group |
| `Health & Body` | illness, diet and remedies in ordinary life — including what a food was said to do to the body (teeth, fevers, cures) |

**Two tags specific to this category:**
- `CATEGORICAL SHIFT` — entries documenting when a *new way of classifying* a phenomenon emerges: a new legal category, a new theological framework, a new social role. The Foucauldian layer.
- `EVIDENCE` — direct evidence of a person's or group's life, practice or agency (as opposed to prescriptive texts *about* them)

**Key methodological rules for Lives entries:**
1. **Distinguish acts from identities.** Roman law punished acts and roles; modern identity categories (gay, transgender) are anachronistic if applied uncritically. Note the framework the *source* uses, not the framework we bring.
2. **Distinguish evidence from prescription.** A law against something is evidence the thing existed and was visible — but note it is legal evidence, not biographical evidence.
3. **Name the Foucauldian shift when it occurs.** When a new framework for classifying a category of person or practice emerges, that shift is itself the historical event. Date it, anchor it to a text.
4. **No retroactive identity labels without flagging.** Writing "Elagabalus was transgender" is an anachronistic claim; writing "SHA describes Elagabalus using feminine pronouns and seeking surgical feminisation — modern scholars read this as gender variance" is honest.
5. **The Zoroastrian/Roman/Islamic frameworks are not interchangeable.** Each constructs its categories differently; the differences are historically significant.

---

## 🔀 Exchange
*Diplomacy, trade routes, cultural transmission & the movement of peoples, goods and ideas*

| Group | Use for |
|---|---|
| `Diplomatic Exchange` | formal and informal diplomatic contacts, treaties, embassies, royal correspondence |
| `Silk Road & Trade Routes` | overland and maritime trade routes, caravan networks, trade disruptions |
| `Cultural Transmission` | deliberate movement of texts, artistic forms, technologies or religious ideas across boundaries |
| `Intellectual Exchange` | scholars, philosophers, translators crossing between traditions |
| `Migration & Settlement` | population movements with documented cultural consequences |

**Position in folio:** between Subsistence and World.

**Key principle:** Exchange entries should document the *interface* between cultures, not internal developments. The question is always: what crossed a boundary, how, and what happened as a result?

**Note on moved entries:** some entries that previously lived in Subsistence (trade), Thought (translation) or World (diplomacy) may be better placed here. The test: if the entry is primarily about contact and transmission *between* entities rather than internal to one, it belongs in Exchange.

---

## 🗺️ Folio Region & Sub-Region Taxonomy

Every folio must have a `region` field in the `MODULES` array in `config/registry.js` (not
`index.html` — the config was extracted out of the main script) set to one of the sub-region IDs
below, OR to the top-level region ID when the entity spans multiple sub-regions. The same taxonomy
also lives in `config/regions.js`'s `TAXONOMY` constant, which the app reads at runtime — the table
below should match it; if they ever diverge, `config/regions.js` is the one the app actually uses.

### Exception rule — when to use the top-level region ID
Use the **top-level region ID** (e.g. `"Europe"`, `"Near East"`) when the entity's territorial scope genuinely spans multiple sub-regions and no single sub-region contains its core. Examples:
- Roman Empire → `"Europe"` (spans South Europe, Near East, North Africa)
- Byzantine Empire → `"Near East"` (Constantinople is the core)
- Ottoman Empire → `"Near East"` (Anatolia/Constantinople is the core)
- Mongol Empire → `"Far East"` (Mongolia is the origin)
- Islamic Caliphate → `"Near East"` (Arabia/Iraq is the core)

**Cross-listing.** When an entity genuinely belongs to two top-level regions, keep one home `region` and add the
registry field `also:["<region id>"]` (any tier). The picker then shows the folio in both regions' rows, with a
neutral "A ↔ B" tag, and counts it in both; the home `region` only decides where it is filed. `also` lives in
`config/registry.js` only (not in the folio JSON); `validate.js` checks the ids.

### Sub-region IDs and their coverage

**Europe** (`"Europe"`)
| Sub-region ID | Coverage |
|---|---|
| `Iberia` | Spain, Portugal |
| `Mediterranean` | Italy, Greece, Malta, Cyprus |
| `West Europe` | Britain, Ireland, France, Germany, Belgium, Netherlands |
| `Central Europe` | Austria, Switzerland, Poland, Czechia, Slovakia, Hungary |
| `North Europe` | Denmark, Finland, Sweden, Norway, Iceland, Baltic States |
| `East Europe` | Russia (European), Belarus, Ukraine, Moldova, Romania, Bulgaria, Western Balkans |

**Near East** (`"Near East"`)
| Sub-region ID | Coverage |
|---|---|
| `Turkey` | Anatolia, Bosphorus region |
| `Caucasus` | Armenia, Georgia, Azerbaijan |
| `Levant` | Syria, Lebanon, Palestine, Jordan, Israel |
| `Egypt` | Nile Valley, Sinai, Delta |
| `Arabia` | Arabian Peninsula, Hejaz, Yemen, Oman, Gulf states |
| `Iraq` | Mesopotamia, Tigris-Euphrates basin |
| `Iran` | Persia, Fars, Khorasan, Zagros region |

**Far East** (`"Far East"`)
| Sub-region ID | Coverage |
|---|---|
| `North Asia` | Siberia, Russian Far East |
| `Central Asia` | Afghanistan, Uzbekistan, Turkmenistan, Tajikistan, Kyrgyzstan, Kazakhstan |
| `East Asia` | China, Tibet, Xinjiang, Mongolia, Korea, Japan |
| `South Asia` | North India, Pakistan, Himalaya, Deccan, South India, Sri Lanka |
| `South East Asia` | Vietnam, Cambodia, Laos, Thailand, Myanmar, Malaysia, Indonesia |

**Africa** (`"Africa"`)
| Sub-region ID | Coverage |
|---|---|
| `North Africa` | Morocco, Algeria, Tunisia, Libya, Sudan |
| `East Africa` | Ethiopia, Somalia, Kenya, Tanzania, Uganda |
| `West Africa` | Mali, Ghana, Nigeria, Senegal, Ivory Coast |
| `Central Africa` | DRC, Congo, Cameroon, Chad |
| `South Africa` | South Africa, Zimbabwe, Mozambique, Zambia, Namibia, Madagascar |

**Americas** (`"Americas"`)
| Sub-region ID | Coverage |
|---|---|
| `North America` | Canada, United States, Mexico |
| `Central America` | Central America, Caribbean |
| `South America` | Brazil, Argentina, Chile, Colombia, Ecuador, Peru, Bolivia |

**Oceania** (`"Oceania"`)
| Sub-region ID | Coverage |
|---|---|
| `Australia` | Australian continent |
| `Oceania` | New Zealand, Melanesia, Micronesia, Polynesia, Easter Island, Hawaii |

### Note on Russia
Russia appears in **two** sub-regions:
- European Russia → `"East Europe"`
- Siberia / Far East Russia → `"North Asia"`

A folio about Russia as a whole (e.g. Tsarist Russia, Soviet Union) → `"Europe"` (the core/capital is western).


---

## 🕐 Modern Period Folios (1900–today) — Special Guidance

Modern folios differ from ancient/medieval ones in evidence type, political sensitivity and the problem of living history. The rules below apply to any folio with `period_label: "Modern"`.

---

### Evidence anchor types for the Modern period

The hierarchy of anchor strength shifts in the modern period:

| Anchor type | Reliability | Examples |
|---|---|---|
| Official state gazette (BOE, Gaceta, etc.) | Highest — legal record | Laws, decrees, appointment dates, constitutional texts |
| Electoral results (Interior Ministry) | High — primary numerical data | Election outcomes, turnout, party seat counts |
| Parliamentary records (Diario de Sesiones) | High — verbatim primary source | Speeches, votes, debates |
| Declassified government documents | High — but note classification date and releasing government's interests | 23-F files (2026), diplomatic cables |
| Statistical surveys (INE, CIS, Eurostat) | High for quantitative claims — note survey methodology | Unemployment, housing prices, public opinion |
| Eyewitness journalism (same-day press) | Medium — note publication's editorial line | El País, ABC, Le Monde dispatches |
| Official commission / inquiry reports | Medium — note who commissioned them | 11-M Commission, Defensor del Pueblo |
| Academic studies | Medium — useful for synthesis, not primary | Carr, Preston, Payne etc. |
| Oral testimony / memoir | Lower — subject to retrospective distortion | Flag explicitly |

**Key principle:** in the modern period, the BOE (Boletín Oficial del Estado) and its equivalents are the primary anchor for almost every Power and Order entry. Always cite the BOE date and decree number where applicable.

---

### Power entries in Modern folios

**Always use two lanes in Modern Power:**

1. **Head of State lane** — monarchs, presidents, using the dynasty field for their party or institutional affiliation (e.g. `"dynasty":"Bourbon"`, `"dynasty":"Republic"`)

2. **Governments lane** — prime ministers / heads of government as dynasty-equivalent, using `"dynasty":"[party abbreviation]"` (e.g. `"dynasty":"PSOE"`, `"dynasty":"PP"`). Each entry anchored to the BOE appointment decree.

**Cross-regional / cross-period entities** (e.g. the EU, NATO) belong in Exchange or World, not Power.

**Ongoing governments:** if a PM is still in office at the time of folio generation, give `y2` as the folio's end year and note in the hint that the tenure continues. Never make forward-looking claims.

---

### Conflict entries in Modern folios

Modern conflict groups to use:

| Group | Use for |
|---|---|
| `[Named War]` | Use the specific war name (e.g. "Spanish Civil War", "Falklands War") |
| `Terrorism` | Non-state political violence with named perpetrator group |
| `Coup Attempt` | Military or political attempts to overthrow constitutional order |
| `Social Movements` | Mass protest movements that constitute historical events (15-M, 8-M) |
| `Colonial Wars` | Wars of decolonisation or imperial conflict |

**Social movements belong in Conflict**, not in World or Thought — they are the exercise of political force by non-state actors, and their documentary evidence (manifestos, turnout data, police records) is primary source material.

---

### Economy entries in Modern folios

Modern economic events should be anchored to:
- **Statistical data with source**: "unemployment peaked at 27%: INE, EPA Q1 2013" — not just "high unemployment"
- **Official policy documents**: decrees, budget laws (BOE), EU commission decisions
- **Note the discrepancy between official and alternative measurements** where it exists (e.g. official COVID deaths vs excess mortality)

Groups to use:
| Group | Use for |
|---|---|
| `Agriculture & Land` | Food production, land reform, agricultural crises |
| `Industry & Production` | Industrial output, factory conditions, economic sectors |
| `Trade & Commerce` | Market-driven economic activity, commercial crises, housing markets |
| `Epidemic & Demographic` | Disease events, population shifts, migration |
| `Climate & Environment` | Environmental disasters, climate policy |

**Note:** Fiscal policy, taxation, trade legislation and government economic decisions belong in **Order**, not Economy.

---

### Lives entries in Modern folios

The Modern period has the richest Lives evidence of any period — opinion surveys, legal texts, parliamentary debates, oral testimony, journalism. Key guidance:

- **Legal CATEGORICAL SHIFTs are the backbone**: every change in the legal status of a group (criminalisation, decriminalisation, equal rights) is a dateable event with a BOE anchor. These are the most reliable Modern Lives entries.
- **Distinguish legal equality from lived reality**: a law granting rights does not mean those rights are exercised equally. Use statistical sources (CIS, INE, NGO reports) to document the gap where it exists.
- **Political sensitivity**: Modern Lives entries on LGBTQ+ rights, minority communities, and gender violence are politically contested in many countries. The folio's job is not to adjudicate but to document. Note where the evidence is disputed.
- **Ongoing situations**: flag clearly with "as of [year]" and note that the situation continues. Never project future outcomes.

---

### World entries in Modern folios

| Group | Use for |
|---|---|
| `Geopolitical Shift` | Major changes in international position, alliances, territorial changes |
| `Climate & Environment` | Environmental disasters, climate agreements |
| `Migration & Invasion` | Mass population movements with documented historical significance |

**International organisations** (EU, NATO, UN) appear in World when their decisions affect the folio's entity, and in Exchange when the entity's relationship with them is the story.

---

### Sensitivity guidelines for Modern folios

Modern folios inevitably cover politically live territory. Follow these rules:

1. **Numbers must be sourced and uncertainty flagged.** Never give a single figure for contested counts (casualties, protest turnout, economic damage) without noting the range and the sources' interests.
2. **Ongoing events are flagged as such.** Add "as of [year of folio generation]" for entries describing situations still in progress.
3. **Government sources are primary but not neutral.** A government's own data (BOE, Interior Ministry) is the authoritative legal record but may undercount (deaths, casualties) or overcount (economic achievements). Note where alternative sources give different figures.
4. **Living political figures.** Avoid characterising living politicians beyond what documentary evidence supports. Describe actions and their documented consequences, not motivations.
5. **No forward-looking claims.** The folio records what happened and when. It does not predict outcomes of ongoing situations (e.g. Catalan independence, housing crisis resolution).
6. **The Lives category requires special care in Modern folios.** Entries on LGBTQ+ rights, minority communities, reproductive rights, and gender violence must cite legal texts and statistical data, not advocacy sources. The CATEGORICAL SHIFT tag is appropriate when a legal framework changes; the EVIDENCE tag for documented lived experience.

---

## 🏛️ Imperial entities that span several folios (Rome, the Caliphate, and future empires)

Some entities are too large in space and time for one folio and get a **run of folios** instead
(Rome → three; the Caliphate → three). Two rules govern them:

- **Region.** Use the **top-level region ID** (`"Europe"`, `"Near East"`, `"Far East"`…), chosen by
  the institution's *core*, not its maximum extent — see the "Exception rule" under the Region
  Taxonomy above. A moving capital does not change this: the Caliphate is `"Near East"` whether the
  caliph sits in Medina, Damascus or Baghdad.
- **Centre vs. periphery — division of labour.** The imperial folio carries the **institution** (the
  ruler and succession, the central administration, the army, the court, and whatever cultural /
  religious / economic history radiates from the centre). A **regional folio** covering one of the
  empire's provinces tells that province's *own* story and does **not** re-narrate the empire — it
  carries an entry or two on the imperial relationship and `xlinks` up to the imperial folio.
  Al-Andalus, the Gulf folios and (later) Egypt / Khurasan / the Levant are regional branches of the
  Caliphate story in exactly this sense. The imperial folios become xlink hubs, the way the Rome
  folios already are for the late-antique Mediterranean.
- **Where to stop.** End the run when the polity stops being a functioning state, even if the title
  persists. Rome stops at 500 and lets Byzantium be implied; the Caliphate stops at 1258 and the
  residual Cairo / Ottoman caliphate becomes coda entries in the successor folios.
- **Forward references.** When a folio's thread is picked up by a successor folio that does not yet
  exist (the territorial empires — Mamluk 1250–1517, Ottoman, Safavid, Mughal — are still to be
  built), name that folio in the entry's `note` and leave the `xlink` for when it exists. E.g.
  `caliphate-945-1258` flags that the mature Genoese/Venetian Black Sea slave trade to the Mamluks
  belongs to the Mamluk folio.

---

## 🕌 Gulf & Arabian Peninsula Folios

The Gulf littoral (the six modern GCC states) has **one shared past and six recent states**. Modern
borders are treaty lines drawn 1913–1974; every polity, trade sphere and archaeological horizon
before that cuts across them. So: **each pre-national era is one folio, named for its dominant
polity or material-culture horizon, never for the modern map**; and **each modern nation-state gets
its own folio from its independence**, where the shared pre-independence folio hands off.

The **Dilmun / Magan split is load-bearing** — eastern Arabia (Dilmun sphere, Mesopotamia-facing)
and the Oman peninsula (Magan sphere, copper- and Indian-Ocean-facing) are genuinely different
Bronze Age societies and must not be merged into a generic "Gulf" folio; they converge only from
the Hellenistic period. The same caution applies wherever two regions share a coast but not a
history.

### Region and coordinates

- `region` is **`Arabia`** for every Gulf folio (the finest zone in `config/regions.js` covering the
  peninsula and Gulf; there is no finer zone, do not invent one).
- Entities that straddle the **Persian shore** (the Kingdom of Hormuz, the Portuguese Gulf — Hormuz
  island, Bandar Abbas, Lingeh) still take `region:"Arabia"` when the eastern-Arabian coast carries
  more of the folio's weight, but individual `coords` go on the actual (sometimes Iranian) site,
  noted in `loc`.
- `mapCenter`: the Gulf itself (~26.0 N, 51.5 E) for folios spanning both shores; the entity's
  heartland otherwise.

### Gulf-specific taxonomy notes

- **Power, pre-state horizons** — Dilmun and Magan have no king-lists; use point-dated `EVIDENCE`
  entries for culture-phases (Hafit, Umm an-Nar, Wadi Suq, Barbar temple periods) exactly as
  Predynastic Egypt's `predynastic-cultures` lane does. Named rulers appear only from the
  Hellenistic period (the "Abiel" coin-kings of Mleiha) onward.
- **Economy** — the **pearl fishery** is the structural backbone of Gulf material life from the
  6th millennium BC (Marawah, Umm al-Quwain) to the 1930s. Give it recurring Economy entries in
  every folio; the 1929–35 collapse (Japanese cultured pearls + Depression) is a first-order
  historical event, not background. Copper (Magan), dates, dhow-building, and the horse trade to
  India (Julfar, Hormuz) are the other recurring Economy threads.
- **Exchange** — the Gulf is a *route*, not a periphery: Dilmun brokers Mesopotamia↔Indus; Gerrha
  and Hormuz broker the incense and Indian-Ocean trades. Exchange should be one of the fuller
  categories in these folios.
- **Belief** — name the actual tradition: pre-Islamic eastern-Arabian cult (the Barbar temple,
  Awal); **Church of the East** (not "Nestorian" as a slur — the folio may note the label);
  **Ibadi Islam** in Oman (a distinct, third branch — never fold it into "Sunni" or treat it as a
  sect of convenience); Twelver Shia in Bahrain and al-Ahsa; the Qarmatian movement; Wahhabism
  from the 18th c.
- **Conflict** — use named groups: `Ridda Wars`, `Qarmatian Campaigns`, `Portuguese–Ottoman Naval
  War`, `Qawasim–British Wars`, `Saudi–Omani Wars`, `Buraimi Dispute`.

### Historiographic discipline for the Gulf

- **Reject the "empty desert before oil" narrative.** Pre-oil Gulf society was urban, literate,
  monetised and globally connected (pearl merchants banking in Bombay, Hormuz coining money,
  Dilmun sealing contracts). Oil wealth is a transformation of an existing commercial society, not
  the arrival of history.
- **Tribal maritime confederations are state-like actors.** The Qawasim fleet, the Bani Yas, the
  Al Bu Said — treat their treaties, tribute systems and successions as Power/Order content, not
  ethnography.
- **Naming.** Use "the Gulf" in authored hint/subtitle text. "Persian Gulf" and "Arabian Gulf"
  are both live political claims; the neutral form is "the Gulf". In `note` citations, keep
  whatever form the cited source uses.
- **Keep Ibadi Oman distinct.** Oman's Imamate/Sultanate trajectory diverges from the rest of the
  Gulf from the 8th century; resist absorbing it into a single "Gulf" storyline.
- **Colonial-era sourcing.** The India Office records, the Bushire Residency files and Lorimer's
  *Gazetteer of the Persian Gulf* (1908–15) are the dominant primary corpus for 1820–1947 — rich
  but written by the protecting power. Flag where the British record is the only witness, and
  prefer an Arabic chronicle, a treaty text, or a pearl-merchant's account where one exists.

---

## Historiographic Warnings for AI-Generated Content

These notes address known biases in the source tradition that Claude should correct for when generating new folios.

### The "Reconquista" label
The term "Reconquista" as a continuous, providential holy war 718–1492 is a **19th-century nationalist construct** — modern medievalists (O'Callaghan, Linehan, Fletcher) demonstrate it was retrojected to build a national founding myth. In practice, Christian and Muslim kingdoms operated in shifting webs of military alliances, *parias* extortion, inter-dynastic marriages, and civil wars. Use "Reconquista" as a Conflict group label for navigational clarity, but always note in entry hints/notes when the specific event was pragmatic rather than ideological.

### Castilian-centric teleology
The folio structure privileges Castilian entities. When generating folios touching the Crown of Aragon, always include entries on **pactismo** (constitutional limitation of royal power through Corts contracts) as a counterweight to Castilian absolutism. Similarly, **Basque and Navarrese fueros** represent continuous constitutional self-governance predating any centralising tendency.

### Habsburg "inevitable decline" narrative
The traditional "decline" narrative of 17th-century Spain has been substantially revised by Elliott, Kamen, and Grafe. The empire was a decentralised, resilient composite confederation, not a failing monolith. When generating late Habsburg entries, acknowledge this revisionism — particularly in World category entries.

### Peninsular vs. imperial geography
The Spain folios oscillate between peninsular and global imperial scope. Colonial entries (Americas, Philippines) are legitimate for the Habsburg folio since they are part of the empire's story, but always use the primary administrative location for `coords` and flag the geographic distance in `loc`.

### Primary source discipline — modern anchors
Entries anchoring to **modern legislation** (e.g. Historical Memory Law 2007) or **modern academic debates** (e.g. convivencia historiography) as their PRIMARY source violate the methodology. These may be referenced as **secondary interpretive frameworks** but the primary anchor must be a medieval/contemporary source: a court record, treaty text, council act, or dated chronicle. Flag this explicitly in the note field.

---

## Subject folios (commodity folios — e.g. Sugar)

A subject folio follows one *thing* across the world instead of one place. It is a different **placement**,
not a different folio: same 11 categories, same `PERIODS`, same schema, Nexus and xlink pipeline. First
instance: `sugar-300bc-600ad`.

- **Placement.** `region` is the commodity's zone id (`"Sugar"`), defined in the `History of Food` block at
  the end of `config/regions.js` (tier 1 subject area › tier 2 family › tier 3 commodity). One folio per
  `PERIODS` cell by default; a thin cell stays a folio of its own — never merged across periods.
- **Map.** Subject folios are global: `mapCenter` on the commodity's core of that phase, `mapZoom` 3 or lower.
- **Groups.** The `group` field works exactly as for region folios — the tables above are the inventory of
  *reusable* groups, and a subject folio draws on them (Science & Geography, Trade & Commerce, Silk Road &
  Trade Routes, Enslaved Lives …). A group used by only one folio does not need an entry here: Power
  subdivisions (`Sasanian Iran`), named wars (`Northern Wei–Liu Song War`) and named traditions
  (`Han Funerary Offerings`) are folio-specific by design. Add a row to a table above only when a group
  is plausibly reusable across folios (`Cookery & Food Writing` and `Grammar & Lexicography` were added this way).
- **Substance groups (Fats & Oils).** In a commodity family whose point is *substitution* — one fat displacing another across time —
  the `group` of an **Economy**, **Technology** or **Exchange** entry names the substance, so that a reader scanning a lane sees
  the shift: `Olive Oil` · `Butter & Ghee` · `Lard & Tallow` · `Oilseeds` (sesame, flax, rapeseed, cottonseed, soy, sunflower,
  groundnut) · `Palm & Coconut` · `Whale & Marine Oils` · `Margarine & Shortening` · `Soap, Candles & Lubricants` (the non-food
  uses, kept visible on purpose), and `Tree Butters` for the fats of trees that are neither palm nor seed crops (shea
  of the Sahel, later cocoa butter) — added when the Africa gap in the first draft showed the list was Mediterranean-shaped.
  Every other category keeps the ordinary groups above; folio-specific named conflicts
  (`The Tropical Oils War`, `Anglo-Dutch Whaling Rivalry`) are fine.
- **Category rules carry over unchanged.** Taxation, tariffs and price edicts are **Order**, not Economy;
  health stories go under **Lives** as stories of groups of people (history, not biology); pandemic-scale
  disease is **World**.
- **Power** appears only when a ruler's reign matters to the thing; it keeps the reign-span rule (dated to the
  reign, `SUCCESSION` tag, `dynasty` using the *same* string the existing folios use for that person).
- **Dating.** Date a source by what it **describes**, not by when it was compiled (the *Sui shu* on late-6th-century
  Persia is a late-6th-century entry); the compilation date goes in `note`. A report preserved in a later
  author belongs to the period of the report (Strabo preserving Nearchus's 325 BC report belongs to the
  Ancient folio).
- **Evidence tiers.** Begin every `note` with its tier — `ANCHOR` (a scholarly book, paper, translation or
  thesis *was read*), `SECONDARY` (the claim reached the author through another work, an abstract or a review),
  `CONTEXT`, `CONTESTED`, `UNVERIFIED` (thin lead), `LEGEND` — then a parenthetical saying what was read, then
  the exact pages or chapter. Academic secondary sources are the standard for subject folios; a primary text
  not having been read is not a defect. Popular, journalistic, advocacy, Wikipedia and web-only sources are
  weak tiers and are upgraded from the library. Thin leads are welcome in a young research field, but only
  labelled as such. Full rules: SUBJECT_FOLIO_GUIDE.md §1.
- **Regions of the Overview.** Subject folios are read through seven region labels (Europe, Near East, Far
  East, Africa, Americas, Oceania, Worldwide; Egypt under the Near East). The labels are a fixed mnemonic;
  content is weighed by real size and Worldwide is covered in every period. See SUBJECT_FOLIO_GUIDE.md §3.
- **Dating checks.** The date must lie in the folio's period, the BC/AD sign must be re-read against the note,
  and a calibrated date keeps its `cal BC` marker; where a paper's text and table disagree, say so in the note.
- **Contested identity.** Where the thing itself is in doubt (ancient *saccharon*: cane sugar or bamboo
  tabasheer), use the tag `IDENTITY CONTESTED` and state the dispute in `note`.
- **Absence.** An absence may be an entry only when it is a *document*: a price edict or tariff list that omits
  the commodity is an Order entry. Do not add placeholder lines to categories that have no evidence — leave
  `entries: []`; new research may fill them.

---

## STRUCTURAL INVARIANTS — apply to every folio without exception

### 1. Canonical category order (11 categories, always in this sequence)
Every folio MUST contain all 11 categories in this exact order:
1. ⚜️  power
2. ⚔️  conflict
3. ⚖️  order
4. 🙏  belief
5. ✨  expression
6. 💡  thought
7. 💰  economy
8. ⚙️  technology
9. 🌐  exchange
10. 🌍  world
11. 🪞  lives

Technology was historically generated as a late addition and ends up appended at the end — always explicitly insert it at position 8. If a folio genuinely has no technology content, add an empty stub with the correct id/label/icon so the category bar renders.

### 2. Timeline lane order
Timeline lanes must mirror the category order above. The power category generates TWO lanes — a span lane for dynasties/rulers (e.g. "bourbon-kings") followed immediately by a span lane for prime ministers or equivalent executives (e.g. "prime-ministers"). This gives:
- [dynasty spans]
- [executive spans]  
- conflict
- order
- belief
- expression
- thought
- economy
- technology
- exchange
- world
- lives

Belief and Thought lanes are frequently omitted — they must always be present with events if the category has entries.

### 3. Chronological order within categories
All entries within every category must be sorted by date ascending (oldest first). The ONE exception is the power category: entries are sorted by GROUP first (groups appear in historical sequence), then by date within each group. The sort key for all entries is the first 4-digit year found in the `date` field.

### 4. Subsistence → Economy
The category id is `economy` (icon 💰). The old id `subsistence` must never be used. If any folio still has `subsistence`, rename it globally before committing.

### 5. Span bars: rulers and PMs only
`y2` values should only be set on events in the **dynasty/ruler lane** and the **prime-ministers lane** (or equivalent executive span lanes). Every other lane uses dots — including Economy, Technology, Exchange, Expression, and Lives — even when the entry is ongoing.

The reason: bars encode *duration as meaningful information*. For a PM, how long they governed is genuinely significant data (14 years of González vs 7 of Aznar). For a trend, a movement, or a structural condition, a bar reaching 2026 adds false precision — it implies a defined endpoint. A dot at the start year says "this begins here" clearly enough.

The current convention for open-ended rulers/PMs: set `y2: 2026` on their timeline event so the bar reaches the right edge of the visible timeline. All other events: no y2, dots only.

### 6. Validation checklist before finalising any folio
Run this check mentally before saving:
- [ ] All 11 categories present in canonical order?
- [ ] Technology category populated (even if stub)?
- [ ] All entries sorted chronologically within categories?
- [ ] All timeline lanes present and ordered?
- [ ] Belief and Thought lanes present with events?
- [ ] No `subsistence` category ids?
- [ ] Open-ended events have y2=2026?
- [ ] No duplicate entry ids?
- [ ] No broken timeline entryId references?

