// ── ATLAS BRANDING ────────────────────────────────────────────────────────────
const ATLAS_NAME = "Area Studies Atlas";

// ── NEW TIMELINE / NEXUS STYLE (opt-in per regional folio) ─────────────────────
// A folio listed here draws its Timeline and Nexus in the new style (rings, labels, duration bars, curved
// links; the folio keeps its own Timeline lanes), with a "Classic view" button back to the original views.
// Folios not listed are untouched. Special-topic folios (Fats & Oils, Sugar) always use the new style.
// Roll out in batches, running `node modules/check-views.js` on each batch first (see its header).
const NEW_VIEW_FOLIOS = [
  "spain-1900-1975", "egypt-3000bc-2100bc", "arabia-paleolithic-500000bc-8000bc", "hispania-300bc-27bc",
  "hispania-27bc-409ad", "visigoths-589-711", "al-andalus-711-1031", "spain-718-1230", "al-andalus-1031-1492",
  "spain-1230-1492", "rome-200-300", "rome-300-400", "rome-400-500", "france-1494-1610", "france-1610-1715",
  "france-1715-1789", "france-1789-1815", "france-1815-1900", "spain-1516-1700", "spain-1700-1808",
  "spain-1808-1900", "spain-1975-today", "egypt-6000bc-3000bc", "egypt-2100bc-1550bc", "egypt-1550bc-1200bc",
  "egypt-1200bc-664bc", "egypt-664bc-332bc", "egypt-332bc-30bc", "egypt-30bc-300ad", "egypt-300-641",
  "nabataean-312bc-106ce", "nw-arabia-106-632", "levant-neolithic-10000bc-2000bc", "canaan-2000bc-1200bc",
  "phoenicia-1200bc-539bc", "israel-judah-1200bc-586bc", "aram-damascus-1200bc-732bc", "philistia-1200bc-604bc",
  "north-syria-1200bc-717bc", "levant-539bc-332bc", "hasmonean-332bc-63bc", "herod-judea-63bc-135ce",
  "decapolis-63bc-106ce", "roman-byzantine-levant-135-638", "levant-634-750", "levant-750-1099",
  "crusader-states-1099-1291", "mamluk-syria-1260-1516", "ottoman-syria-1516-1800", "ottoman-syria-1800-1908",
  "levant-1908-1920", "mandate-syria-lebanon-1920-1946", "mandate-palestine-transjordan-1920-1948",
  "syria-1946-today", "lebanon-1943-today", "jordan-1946-today", "israel-1948-today", "palestine-1948-today",
  "palmyrene-100bc-273ce", "ghassanid-420-638", "lakhmid-268-602", "zagros-elam-8000bc-3200bc", "elam-3200bc-1500bc",
  "elam-1500bc-1100bc", "elam-1100bc-539bc", "media-728bc-550bc", "iran-821-1055", "iran-1055-1219",
  "ilkhanate-1219-1335", "iran-1335-1501", "safavid-1501-1722", "iran-1722-1789", "qajar-1789-1925",
  "pahlavi-1925-1979", "iran-1979-today", "achaemenid-550bc-330bc", "seleucid-iran-330bc-148bc", "parthia-148bc-224",
  "sassanid-224-484", "sassanid-484-651", "iran-651-821", "caliphate-632-750", "caliphate-750-945",
  "caliphate-945-1258", "egypt-641-969", "fatimids-909-1171", "ayyubids-1171-1250", "mamluks-1250-1517",
  "egypt-1517-1798", "egypt-1798-1900", "egypt-1900-1952", "egypt-1952-today", "mesopotamia-6500bc-3800bc",
  "uruk-3800bc-2900bc", "sumer-2900bc-2334bc", "mesopotamia-2334bc-2004bc", "babylon-2004bc-1595bc",
  "babylon-1595bc-1155bc", "assyria-1400bc-1050bc", "assyria-911bc-609bc", "babylon-1155bc-539bc",
  "mesopotamia-539bc-331bc", "mesopotamia-331bc-141bc", "mesopotamia-141bc-224", "mesopotamia-224-637",
  "iraq-632-945", "iraq-945-1258", "iraq-1258-1534", "iraq-1534-1831", "iraq-1831-1914", "iraq-1914-1958",
  "iraq-1958-1979", "iraq-1979-2003", "iraq-2003-today", "hejaz-prehistory-8000bc-1200bc", "hejaz-300bc-632",
  "hejaz-632-1517", "hejaz-1517-1900", "hejaz-1900-1925", "dedan-tayma-1200bc-300bc", "qedar-853bc-330bc",
  "nw-arabia-632-1517", "south-arabia-prehistory-8000bc-1200bc", "south-arabia-1200bc-300bc",
  "south-arabia-300bc-628", "yemen-628-1517", "yemen-1517-1900", "yemen-1900-today", "najd-300bc-632",
  "najd-632-1517", "najd-1517-1744", "najd-1744-1900", "saudi-1902-today", "gulf-prehistory-8000bc-3000bc",
  "magan-3000bc-1200bc", "magan-1200bc-300bc", "dilmun-3000bc-1200bc", "dilmun-1200bc-600bc",
  "tylos-mleiha-300bc-240ad", "beth-qatraye-240-632", "beth-qatraye-632-750", "eastern-arabia-750-1200",
  "hormuz-1200-1507", "portuguese-gulf-1507-1650", "oman-gulf-1650-1820", "trucial-gulf-1820-1900",
  "trucial-gulf-1900-1971", "uae-1971-today", "oman-1970-today", "kuwait-1961-today", "bahrain-1971-today",
  "qatar-1971-today", "anatolia-10000bc-3000bc", "anatolia-3000bc-2000bc", "kanesh-2000bc-1650bc",
  "hittite-1650bc-1180bc", "phrygia-1200bc-675bc", "ionia-1050bc-494bc", "lydia-685bc-546bc",
  "persian-anatolia-546bc-334bc", "hellenistic-anatolia-334bc-133bc", "roman-anatolia-133bc-330",
  "late-roman-anatolia-330-632", "byzantine-anatolia-632-867", "byzantine-anatolia-867-1071",
  "seljuks-of-rum-1071-1308", "cilician-armenia-1080-1375", "trebizond-1204-1461", "anatolian-beyliks-1308-1500",
  "ottoman-anatolia-1500-1800", "ottoman-anatolia-1800-1908", "anatolia-1908-1923", "turkey-1923-1980",
  "turkey-1980-today", "caucasus-1850000bc-3500bc", "caucasus-3500bc-1200bc", "urartu-colchis-1200bc-585bc",
  "achaemenid-caucasus-585bc-330bc", "hellenistic-caucasus-330bc-1bc", "caucasus-1-428", "caucasus-428-645",
  "caucasus-645-884", "caucasus-884-1064", "caucasus-1064-1243", "caucasus-1243-1501", "caucasus-1501-1747",
  "caucasus-1747-1828", "caucasus-1828-1878", "caucasus-1878-1917", "caucasus-1917-1921", "caucasus-1921-1953",
  "caucasus-1953-1991", "armenia-1991-today", "georgia-1991-today", "azerbaijan-1991-today",
  "hellenistic-age-323bc-30bc", "ottoman-empire-1299-1517", "ottoman-empire-1517-1683", "ottoman-empire-1683-1839",
  "ottoman-empire-1839-1908", "ottoman-empire-1908-1922", "byzantine-empire-632-867", "byzantine-empire-867-1204",
  "byzantine-empire-1204-1453", "great-seljuk-empire-1037-1194", "late-bronze-age-system-1550bc-1200bc",
  "roman-parthian-world-63bc-224ad", "roman-sasanian-world-224-632", "near-east-mongols-to-gunpowder-1335-1517",
  "eastern-question-1774-1900", "modern-near-east-1900-1945", "modern-near-east-1945-1990",
  "modern-near-east-1990-today",
];

// ── MODULE REGISTRY ───────────────────────────────────────────────────────────
const MODULES = [
  // ── EUROPE ─────────────────────────────────────────────────────────────────
  { id:"hispania-300bc-27bc",    file:"modules/hispania-300bc-27bc.json",    label:"Hispania 300–27 BC",           sub:"Punic Wars, Conquest & Resistance",              region:"Iberia",  period:"Late Antique"  },
  { id:"hispania-27bc-409ad",   file:"modules/hispania-27bc-409ad.json",   label:"Roman Hispania 27 BC–409 AD",  sub:"Emperors, Philosophers & Christianisation",      region:"Iberia",  period:"Late Antique"  },
  { id:"visigoths-589-711",     file:"modules/visigoths-589-711.json",     label:"Visigothic Spain 589–711",     sub:"The Kingdom of Toledo",                          region:"Iberia",  period:"Medieval"      },
  { id:"al-andalus-711-1031",   file:"modules/al-andalus-711-1031.json",   label:"Al-Andalus 711–1031",          sub:"Emirate to Caliphate of Córdoba",                region:"Iberia",  period:"Medieval"      },
  { id:"spain-718-1230",        file:"modules/spain-718-1230.json",        label:"Christian Kingdoms 718–1230",  sub:"Asturias to Las Navas de Tolosa",                region:"Iberia",  period:"Medieval"      },
  { id:"al-andalus-1031-1492",  file:"modules/al-andalus-1031-1492.json",  label:"Al-Andalus 1031–1492",         sub:"Taifas, Berber Dynasties and Granada",           region:"Iberia",  period:"Medieval"      },
  { id:"spain-1230-1492",       file:"modules/spain-1230-1492.json",       label:"Castile & Aragon 1230–1492",   sub:"Union, Reconquest and the Catholic Monarchs",    region:"Iberia",  period:"Medieval"      },
  { id:"rome-200-300",          file:"modules/rome-200-300.json",          label:"Roman Empire 200–300",        sub:"Third Century Crisis",                        region:"Europe",  period:"Late Antique"  },
  { id:"rome-300-400",          file:"modules/rome-300-400.json",          label:"Roman Empire 300–400",        sub:"Constantine to Theodosius",                   region:"Europe",  period:"Late Antique"  },
  { id:"rome-400-500",          file:"modules/rome-400-500.json",          label:"Roman Empire 400–500",        sub:"Fall of the West",                            region:"Europe",  period:"Late Antique"  },
  { id:"france-1494-1610",      file:"modules/france-1494-1610.json",      label:"Kingdom of France 1494–1610", sub:"Renaissance, Reformation & Wars of Religion",   region:"France",  period:"Early Modern"  },
  { id:"france-1610-1715",      file:"modules/france-1610-1715.json",      label:"Bourbon France 1610–1715",    sub:"Richelieu, Louis XIV & Versailles",              region:"France",  period:"Early Modern"  },
  { id:"france-1715-1789",      file:"modules/france-1715-1789.json",      label:"France 1715–1789",            sub:"Enlightenment & Ancien Régime",                  region:"France",  period:"Early Modern"  },
  { id:"france-1789-1815",      file:"modules/france-1789-1815.json",      label:"France 1789–1815",            sub:"Revolution & Empire",                            region:"France",  period:"Early Modern"  },
  { id:"france-1815-1900",      file:"modules/france-1815-1900.json",      label:"France 1815–1900",            sub:"Restoration to the Third Republic",              region:"France",  period:"Early Modern"  },
  { id:"spain-1516-1700",       file:"modules/spain-1516-1700.json",       label:"Habsburg Spain 1516–1700",    sub:"The First Global Empire",                     region:"Iberia",  period:"Early Modern"  },
  { id:"spain-1700-1808",       file:"modules/spain-1700-1808.json",       label:"Bourbon Spain 1700–1808",     sub:"Enlightenment & Reform",                      region:"Iberia",  period:"Early Modern"  },
  { id:"spain-1808-1900",       file:"modules/spain-1808-1900.json",       label:"Spain 1808–1900",             sub:"Peninsular War & the Long Crisis",             region:"Iberia",  period:"Early Modern"  },
  { id:"spain-1900-1975",       file:"modules/spain-1900-1975.json",       label:"Spain 1900–1975",             sub:"Republic, Civil War & Dictatorship",           region:"Iberia",  period:"Modern"        },
  { id:"spain-1975-today",      file:"modules/spain-1975-today.json",      label:"Spain 1975–today",            sub:"Transition & Democracy",                      region:"Iberia",  period:"Modern"        },
  // ── NEAR EAST ──────────────────────────────────────────────────────────────
  { id:"egypt-6000bc-3000bc",   file:"modules/egypt-6000bc-3000bc.json",   label:"Predynastic Egypt 6000–3000 BC", sub:"Neolithic Nile, Naqada Cultures and the Rise of Kingship", region:"Egypt", period:"Prehistoric" },
  { id:"egypt-3000bc-2100bc",   file:"modules/egypt-3000bc-2100bc.json",   label:"Ancient Egypt 3000–2100 BC",  sub:"Unification, Pyramids and the First Collapse",region:"Egypt",   period:"Prehistoric"   },
  { id:"egypt-2100bc-1550bc",   file:"modules/egypt-2100bc-1550bc.json",   label:"Middle Kingdom and the Hyksos 2100–1550 BC", sub:"Reunification, the Classic State, and the Foreign Kings of the Delta", region:"Egypt", period:"Prehistoric" },
  { id:"egypt-1550bc-1200bc",   file:"modules/egypt-1550bc-1200bc.json",   label:"The New Kingdom 1550–1200 BC", sub:"Empire, the Amarna Rupture and the Ramesside Recovery", region:"Egypt", period:"Prehistoric" },
  { id:"egypt-1200bc-664bc",    file:"modules/egypt-1200bc-664bc.json",    label:"The Third Intermediate Period 1200–664 BC", sub:"The End of the New Kingdom, the Libyan and Theban Divided Kingdom, and the Kushite 25th Dynasty", region:"Egypt", period:"Ancient" },
  { id:"egypt-664bc-332bc",     file:"modules/egypt-664bc-332bc.json",     label:"The Late Period 664–332 BC", sub:"The Saite Renaissance, the Persian Conquests and the Last Pharaohs", region:"Egypt", period:"Ancient" },
  { id:"egypt-332bc-30bc",      file:"modules/egypt-332bc-30bc.json",      label:"Ptolemaic Egypt 332–30 BC", sub:"Alexander, the Greek Kingdom on the Nile, and the End with Cleopatra", region:"Egypt", period:"Late Antique" },
  { id:"egypt-30bc-300ad",      file:"modules/egypt-30bc-300ad.json",      label:"Roman Egypt 30 BC–300 AD", sub:"The Emperor's Province, the Grain of Rome, and the Making of Christian Alexandria", region:"Egypt", period:"Late Antique" },
  { id:"egypt-300-641",         file:"modules/egypt-300-641.json",         label:"Byzantine and Christian Egypt 300–641", sub:"The End of the Temples, the Coptic Church, and the Coming of Islam", region:"Egypt", period:"Late Antique" },
  { id:"nabataean-312bc-106ce", file:"modules/nabataean-312bc-106ce.json", label:"Nabataean Kingdom 312BC–106", sub:"The Incense Kingdom of Petra",                region:"NW Arabia",  period:"Late Antique"  },
  // placed here — after Nabataea — because it is the Roman-province aftermath of it;
  //   its Medieval sibling nw-arabia-632-1517 sits in the Northwest-oases block below.
  { id:"nw-arabia-106-632", file:"modules/nw-arabia-106-632.json", label:"Rome and the Oases 106–632", sub:"The Roman Frontier, the Tribal and Jewish Oases, and the Conquest of the North", region:"NW Arabia", period:"Late Antique" },
  // ── THE LEVANT (region:"Levant" — Syria, Lebanon, Palestine, Jordan, Israel). See memory
  //   levant-program.md for the full planned arc, prehistory to today. Israel/Judah run as one
  //   folio (not split like Iraq's Assyria/Babylonia); the Iron Age runs FOUR parallel threads
  //   (Phoenicia / Israel-Judah / Aram-Damascus / Philistia), not two.
  { id:"levant-neolithic-10000bc-2000bc", file:"modules/levant-neolithic-10000bc-2000bc.json", label:"Neolithic and Chalcolithic Levant", sub:"Jericho, 'Ain Ghazal, and the Nahal Mishmar Hoard", region:"Levant", period:"Prehistoric" },
  { id:"canaan-2000bc-1200bc", file:"modules/canaan-2000bc-1200bc.json", label:"Bronze Age Canaan 2,000–1,200 BC", sub:"City-States, Egyptian Vassalage, and Ugarit", region:"Levant", period:"Prehistoric" },
  // parallel folios — the Iron Age Levant, FOUR threads not two: Phoenicia / Israel-Judah / Aram-Damascus / Philistia
  { id:"phoenicia-1200bc-539bc", file:"modules/phoenicia-1200bc-539bc.json", label:"Phoenicia 1,200–539 BC", sub:"Tyre, Sidon, and the Alphabet's Voyage", region:"Levant", period:"Ancient" },
  { id:"israel-judah-1200bc-586bc", file:"modules/israel-judah-1200bc-586bc.json", label:"Israel and Judah 1,200–586 BC", sub:"From Merneptah's Stele to the Babylonian Exile", region:"Levant", period:"Ancient" },
  { id:"aram-damascus-1200bc-732bc", file:"modules/aram-damascus-1200bc-732bc.json", label:"Aram-Damascus 1,200–732 BC", sub:"An Aramaean Kingdom between Israel and Assyria", region:"Levant", period:"Ancient" },
  { id:"philistia-1200bc-604bc", file:"modules/philistia-1200bc-604bc.json", label:"Philistia 1,200–604 BC", sub:"The Pentapolis of Ashkelon, Ashdod, Ekron, Gath and Gaza", region:"Levant", period:"Ancient" },
  { id:"north-syria-1200bc-717bc", file:"modules/north-syria-1200bc-717bc.json", label:"Northern Syria's City-States 1,200–717 BC", sub:"Carchemish, Hamath, Sam'al and the Neo-Hittite-Aramaean Successor Kingdoms", region:"Levant", period:"Ancient" },
  // Phase 3 — Persian/Hellenistic
  { id:"levant-539bc-332bc", file:"modules/levant-539bc-332bc.json", label:"The Levant under Persia 604–332 BC", sub:"Babylonian Conquest, Eber-Nari, the Return from Exile, and Second Temple Judaism's Formation", region:"Levant", period:"Ancient" },
  { id:"hasmonean-332bc-63bc", file:"modules/hasmonean-332bc-63bc.json", label:"Hasmonean Judea 332–63 BC", sub:"Alexander's Conquest, the Maccabean Revolt, and an Independent Kingdom", region:"Levant", period:"Late Antique" },
  // Phase 4 — Roman/Byzantine
  { id:"herod-judea-63bc-135ce", file:"modules/herod-judea-63bc-135ce.json", label:"Herodian and Roman Judea 63 BC–135 AD", sub:"From Pompey's Conquest to the Bar Kokhba Revolt", region:"Levant", period:"Late Antique" },
  { id:"decapolis-63bc-106ce", file:"modules/decapolis-63bc-106ce.json", label:"The Decapolis 63 BC–106 AD", sub:"Hellenized Cities between Nabataea and Judea", region:"Levant", period:"Late Antique" },
  { id:"roman-byzantine-levant-135-638", file:"modules/roman-byzantine-levant-135-638.json", label:"Roman and Byzantine Palestine 135–638 AD", sub:"From Aelia Capitolina to the Muslim Conquest", region:"Levant", period:"Late Antique" },
  // Phase 5 — Caliphate era
  { id:"levant-634-750", file:"modules/levant-634-750.json", label:"Umayyad Syria 634–750 AD", sub:"Damascus as the Capital of a World Empire", region:"Levant", period:"Medieval" },
  { id:"levant-750-1099", file:"modules/levant-750-1099.json", label:"The Levant between Empires 750–1099 AD", sub:"From Abbasid Periphery to the First Crusade", region:"Levant", period:"Medieval" },
  // Phase 6 — Crusades/Mamluks
  { id:"crusader-states-1099-1291", file:"modules/crusader-states-1099-1291.json", label:"The Crusader States 1099–1291 AD", sub:"Jerusalem, Antioch, Tripoli and Edessa", region:"Levant", period:"Medieval" },
  { id:"mamluk-syria-1260-1516", file:"modules/mamluk-syria-1260-1516.json", label:"Mamluk Syria 1260–1516 AD", sub:"From Ain Jalut to the Ottoman Conquest", region:"Levant", period:"Medieval" },
  // Phase 7 — Ottoman
  { id:"ottoman-syria-1516-1800", file:"modules/ottoman-syria-1516-1800.json", label:"Ottoman Syria 1516–1800 AD", sub:"Provinces, a Mountain Emirate, and Local Strongmen", region:"Levant", period:"Early Modern" },
  { id:"ottoman-syria-1800-1908", file:"modules/ottoman-syria-1800-1908.json", label:"Late Ottoman Syria 1800–1908 AD", sub:"Egyptian Occupation, Reform, and a Sectarian Crisis", region:"Levant", period:"Early Modern" },
  { id:"levant-1908-1920", file:"modules/levant-1908-1920.json", label:"The Levant's Ottoman Collapse 1908–1920 AD", sub:"The Young Turk Era, the Arab Revolt, and Contradictory Wartime Promises", region:"Levant", period:"Modern" },
  // Phase 8 — Mandate
  { id:"mandate-syria-lebanon-1920-1946", file:"modules/mandate-syria-lebanon-1920-1946.json", label:"The French Mandate 1920–1946 AD", sub:"Syria and Lebanon under French Rule", region:"Levant", period:"Modern" },
  { id:"mandate-palestine-transjordan-1920-1948", file:"modules/mandate-palestine-transjordan-1920-1948.json", label:"The British Mandate 1920–1948 AD", sub:"Palestine and Transjordan under British Rule", region:"Levant", period:"Modern" },
  // Phase 9 — Modern nation-states
  { id:"syria-1946-today", file:"modules/syria-1946-today.json", label:"Independent Syria 1946–Today", sub:"Coups, Ba'thist Rule, Civil War, and the Fall of the Assads", region:"Levant", period:"Modern" },
  { id:"lebanon-1943-today", file:"modules/lebanon-1943-today.json", label:"Independent Lebanon 1943–Today", sub:"Confessional Power-Sharing, Civil War, and Recurring Crisis", region:"Levant", period:"Modern" },
  { id:"jordan-1946-today", file:"modules/jordan-1946-today.json", label:"Independent Jordan 1946–Today", sub:"Monarchy, Black September, Peace with Israel, and Refugee Hosting", region:"Levant", period:"Modern" },
  // parallel folios — cross-linked at shared events rather than one side narrating the other's history
  { id:"israel-1948-today", file:"modules/israel-1948-today.json", label:"Israel 1948–Today", sub:"Independence, War, and a Society Built through Mass Immigration", region:"Levant", period:"Modern" },
  { id:"palestine-1948-today", file:"modules/palestine-1948-today.json", label:"Palestine 1948–Today", sub:"The Nakba, Statelessness, and a Divided National Movement", region:"Levant", period:"Modern" },
  { id:"palmyrene-100bc-273ce", file:"modules/palmyrene-100bc-273ce.json", label:"Palmyrene Empire 100BC–273",  sub:"Caravan City to Queen of the East",           region:"Levant",  period:"Late Antique"  },
  { id:"ghassanid-420-638",     file:"modules/ghassanid-420-638.json",     label:"Ghassanid Kingdom 420–638",   sub:"The Jafnid Kings of the Syrian Steppe",       region:"Levant",  period:"Late Antique"  },
  { id:"lakhmid-268-602",       file:"modules/lakhmid-268-602.json",       label:"Lakhmid Kingdom 268–638",     sub:"The Nasrid Kings of al-Hira",                 region:"Iraq",    period:"Late Antique"  },
  // ── IRAN / PERSIA (region:"Iran" — the Iran-core imperial view, alongside the
  //   Iraq-as-satrapy folios of the same eras, e.g. mesopotamia-539bc-331bc). See
  //   memory iran-persia-program.md for the full planned arc, prehistory to today.
  //   Elam runs as its own prehistoric/ancient chain, separate from the Achaemenid/Media arc.
  { id:"zagros-elam-8000bc-3200bc", file:"modules/zagros-elam-8000bc-3200bc.json", label:"Neolithic Zagros and Proto-Elamite Susa", sub:"From the First Farmers to the Dawn of Writing", region:"Iran", period:"Prehistoric" },
  { id:"elam-3200bc-1500bc", file:"modules/elam-3200bc-1500bc.json", label:"Old Elam 3,200–1,500 BC", sub:"Awan, Shimashki and the Sukkalmah", region:"Iran", period:"Prehistoric" },
  { id:"elam-1500bc-1100bc", file:"modules/elam-1500bc-1100bc.json", label:"Middle Elamite Kingdom 1,500–1,100 BC", sub:"Chogha Zanbil, the Sack of Babylon, and the Elamite Zenith", region:"Iran", period:"Prehistoric" },
  // parallel folios — the Ancient bucket: Neo-Elamite Elam (south/lowland) ∥ the Median Kingdom (north/highland), both falling to Cyrus in the same window
  { id:"elam-1100bc-539bc", file:"modules/elam-1100bc-539bc.json", label:"Neo-Elamite Elam 1,100–539 BC", sub:"Revival, the Assyrian Wars, and the Destruction of Susa", region:"Iran", period:"Ancient" },
  { id:"media-728bc-550bc", file:"modules/media-728bc-550bc.json", label:"Median Kingdom 728–550 BC", sub:"Deioces to the Fall of Astyages", region:"Iran", period:"Ancient" },
  { id:"iran-821-1055", file:"modules/iran-821-1055.json", label:"Iranian Intermezzo 821–1055", sub:"Samanids, Saffarids and the Persian Renaissance", region:"Iran", period:"Medieval" },
  { id:"iran-1055-1219", file:"modules/iran-1055-1219.json", label:"Great Seljuk Persia 1055–1219", sub:"Tughril Beg to the Khwarazmian Twilight", region:"Iran", period:"Medieval" },
  { id:"ilkhanate-1219-1335", file:"modules/ilkhanate-1219-1335.json", label:"Mongol Ilkhanate 1219–1335", sub:"Maragheh, Tabriz and the Mongol Peace", region:"Iran", period:"Medieval" },
  { id:"iran-1335-1501", file:"modules/iran-1335-1501.json", label:"Timurid Age 1335–1501", sub:"Jalayirids, Timur, and the Turkmen Confederations", region:"Iran", period:"Medieval" },
  { id:"safavid-1501-1722", file:"modules/safavid-1501-1722.json", label:"Safavid Empire 1501–1722", sub:"Ismail I to the Fall of Isfahan", region:"Iran", period:"Early Modern" },
  { id:"iran-1722-1789", file:"modules/iran-1722-1789.json", label:"Afsharid and Zand Iran 1722–1789", sub:"Nader Shah's Conquests to Karim Khan's Shiraz", region:"Iran", period:"Early Modern" },
  { id:"qajar-1789-1925", file:"modules/qajar-1789-1925.json", label:"Qajar Iran 1789–1925", sub:"The Great Game, the Constitutional Revolution and the Coming of Oil", region:"Iran", period:"Early Modern" },
  { id:"pahlavi-1925-1979", file:"modules/pahlavi-1925-1979.json", label:"Pahlavi Iran 1925–1979", sub:"Modernization, Oil, and the Islamic Revolution", region:"Iran", period:"Modern" },
  { id:"iran-1979-today", file:"modules/iran-1979-today.json", label:"Islamic Republic 1979–today", sub:"Revolution, the Iran-Iraq War, and Decades of Confrontation", region:"Iran", period:"Modern" },
  { id:"achaemenid-550bc-330bc", file:"modules/achaemenid-550bc-330bc.json", label:"Achaemenid Empire 550–330 BC", sub:"Cyrus's Conquests to the Fall of Darius III", region:"Iran", period:"Ancient" },
  { id:"seleucid-iran-330bc-148bc", file:"modules/seleucid-iran-330bc-148bc.json", label:"Seleucid Iran 330–148 BC", sub:"Alexander's Successors and the Loss of the Upper Satrapies", region:"Iran", period:"Late Antique" },
  { id:"parthia-148bc-224",     file:"modules/parthia-148bc-224.json",     label:"Parthian Iran 148 BC – 224 AD", sub:"Nisa, Ecbatana and the Feudal Empire",        region:"Iran",    period:"Late Antique"  },
  { id:"sassanid-224-484",      file:"modules/sassanid-224-484.json",      label:"Sassanid Empire 224–484",     sub:"Foundation to Hephthalite Crisis",            region:"Iran",    period:"Late Antique"  },
  { id:"sassanid-484-651",      file:"modules/sassanid-484-651.json",      label:"Sassanid Empire 484–651",     sub:"Renewal, Apogee & Collapse",                  region:"Iran",    period:"Late Antique"  },
  { id:"iran-651-821",          file:"modules/iran-651-821.json",          label:"Arab Conquest and Abbasid Iran 651–821", sub:"Nihavand to the Rise of the Tahirids", region:"Iran", period:"Medieval" },
  // ── THE CALIPHATE (imperial backbone — Near East, cross-regional) ───────────
  { id:"caliphate-632-750",     file:"modules/caliphate-632-750.json",     label:"The Caliphate 632–750",       sub:"Conquest, the Fitnas and the Umayyad State",  region:"Near East", period:"Medieval" },
  { id:"caliphate-750-945",     file:"modules/caliphate-750-945.json",     label:"The Abbasid Caliphate 750–945", sub:"Baghdad, the Translation Movement and the House of Islam", region:"Near East", period:"Medieval" },
  { id:"caliphate-945-1258",    file:"modules/caliphate-945-1258.json",    label:"The Abbasid Caliphate 945–1258", sub:"The Age of Sultans, the Sunni Revival and the Mongol Sack", region:"Near East", period:"Medieval" },
  { id:"egypt-641-969",         file:"modules/egypt-641-969.json",         label:"Early Islamic Egypt 641–969", sub:"Fustat, the Caliphal Province, and the Dynasties of Ibn Tulun and the Ikhshid", region:"Egypt", period:"Medieval" },
  { id:"fatimids-909-1171",     file:"modules/fatimids-909-1171.json",     label:"The Fatimid Caliphate 909–1171", sub:"The Ismaili Counter-Caliphate, Cairo and the Red Sea World", region:"Egypt", period:"Medieval" },
  { id:"ayyubids-1171-1250",    file:"modules/ayyubids-1171-1250.json",    label:"The Ayyubid Sultanate 1171–1250", sub:"Saladin's Confederation, the Sunnisation of Egypt and the Crusades", region:"Egypt", period:"Medieval" },
  { id:"mamluks-1250-1517",     file:"modules/mamluks-1250-1517.json",     label:"The Mamluk Sultanate 1250–1517", sub:"The Slave-Soldier Empire, the Mongol Wall and the Cairo of the Sultans", region:"Egypt", period:"Medieval" },
  { id:"egypt-1517-1798",       file:"modules/egypt-1517-1798.json",       label:"Ottoman Egypt 1517–1798", sub:"The Eyalet, the Return of the Mamluks, and the Eve of the Modern", region:"Egypt", period:"Early Modern" },
  { id:"egypt-1798-1900",       file:"modules/egypt-1798-1900.json",       label:"Muhammad Ali and the Khedivate 1798–1900", sub:"The Founding of a Modern State, the Suez Canal, the Debt, and the British Occupation", region:"Egypt", period:"Early Modern" },
  { id:"egypt-1900-1952",       file:"modules/egypt-1900-1952.json",       label:"Colonial Egypt and the Monarchy 1900–1952", sub:"The Protectorate, the 1919 Revolution, the Liberal Experiment, and the Fall of the Monarchy", region:"Egypt", period:"Modern" },
  { id:"egypt-1952-today",      file:"modules/egypt-1952-today.json",       label:"Egypt 1952–today", sub:"The Free Officers, Nasser's Arab Socialism, Sadat's Realignment, Mubarak's Thirty Years, and the 2011 Revolution and the Sisi Era", region:"Egypt", period:"Modern" },
  // PLANNED — successor territorial empires: ottomans-* (region:"Near East"), and safavid-iran /
  //   mughals under their zones.
  // ── MESOPOTAMIA / IRAQ (region:"Iraq" — the Tigris–Euphrates basin, north and south).
  //   The Assyria/Babylonia divide runs as parallel folios only where they were rival
  //   states (the 1595–539 BC stretch); before and after, one basin, one folio per era.
  //   The 632–1258 Islamic centuries are carried by the caliphate-* backbone folios below;
  //   the iraq-632-945 / iraq-945-1258 folios add the Iraq-as-place view alongside them.
  { id:"mesopotamia-6500bc-3800bc", file:"modules/mesopotamia-6500bc-3800bc.json", label:"Ubaid Mesopotamia 6500–3800 BC", sub:"The Pottery Neolithic of the North and the Rise of the Ubaid Culture in the Southern Marshes", region:"Iraq", period:"Prehistoric" },
  { id:"uruk-3800bc-2900bc", file:"modules/uruk-3800bc-2900bc.json", label:"Uruk and the First Cities 3800–2900 BC", sub:"The Birth of the City, of Writing and of the Administered State on the Southern Alluvium", region:"Iraq", period:"Prehistoric" },
  { id:"sumer-2900bc-2334bc", file:"modules/sumer-2900bc-2334bc.json", label:"The Sumerian City-States 2900–2334 BC", sub:"Rival Cities on the King List, the Lagash–Umma War, the Tombs of Ur, and the First Unification", region:"Iraq", period:"Prehistoric" },
  { id:"mesopotamia-2334bc-2004bc", file:"modules/mesopotamia-2334bc-2004bc.json", label:"Akkad and the Third Dynasty of Ur 2334–2004 BC", sub:"The First Empire, the God-King Naram-Sin, the Gutian Interlude, and the Bureaucratic Renaissance of Ur", region:"Iraq", period:"Prehistoric" },
  { id:"babylon-2004bc-1595bc", file:"modules/babylon-2004bc-1595bc.json", label:"Hammurabi and the Amorite Kingdoms 2004–1595 BC", sub:"Isin and Larsa, Shamshi-Adad and Mari, the Law Stele, and the Fall of the First Dynasty of Babylon", region:"Iraq", period:"Prehistoric" },
  // parallel folios — the north/south divide opens: Kassite Babylonia (south) ∥ the Middle Assyrian Kingdom (north)
  { id:"babylon-1595bc-1155bc", file:"modules/babylon-1595bc-1155bc.json", label:"Kassite Babylonia 1595–1155 BC", sub:"The Mountain Dynasty, the Reunification of the South, the Amarna Age, and the Elamite Sack", region:"Iraq", period:"Prehistoric" },
  { id:"assyria-1400bc-1050bc", file:"modules/assyria-1400bc-1050bc.json", label:"The Middle Assyrian Kingdom 1400–1050 BC", sub:"Assur Throws Off Mitanni, the Empire and Murder of Tukulti-Ninurta, the Revival of Tiglath-Pileser I, and the Aramaean Flood", region:"Iraq", period:"Prehistoric" },
  // parallel folios — the Ancient bucket: the Neo-Assyrian Empire (north) ∥ Babylon between Assyria and Persia (south)
  { id:"assyria-911bc-609bc", file:"modules/assyria-911bc-609bc.json", label:"The Neo-Assyrian Empire 911–609 BC", sub:"The First World Empire — the Recovery, the Sargonid Century, the Library of Nineveh, and the Twenty-Year Collapse", region:"Iraq", period:"Ancient" },
  { id:"babylon-1155bc-539bc", file:"modules/babylon-1155bc-539bc.json", label:"Babylon between Assyria and Persia 1155–539 BC", sub:"The Revival under Nebuchadnezzar I, the Chaldean Centuries, the Assyrian Domination, and the Neo-Babylonian Empire", region:"Iraq", period:"Ancient" },
  // after 539 BC the basin is one folio per era again (the north/south divide ends with the Persian conquest)
  { id:"mesopotamia-539bc-331bc", file:"modules/mesopotamia-539bc-331bc.json", label:"Achaemenid Mesopotamia 539–331 BC", sub:"The Wealthiest Satrapy of Persia — the Light Hand of Cyrus, the Revolts, the Golden Age of Astronomy, and the Coming of Alexander", region:"Iraq", period:"Ancient" },
  // the Late Antique unified-basin folios — the Greek, Parthian and Persian centuries, one folio per era
  { id:"mesopotamia-331bc-141bc", file:"modules/mesopotamia-331bc-141bc.json", label:"Seleucid Mesopotamia 331–141 BC", sub:"The Greek Kings on the Tigris — the Wars of the Successors, Seleucia the New Royal City, the Cuneiform Twilight and the Coming of the Parthians", region:"Iraq", period:"Late Antique" },
  { id:"mesopotamia-141bc-224", file:"modules/mesopotamia-141bc-224.json", label:"Parthian Mesopotamia 141 BC – 224 AD", sub:"The Land Between the Empires — Ctesiphon the Arsacid Capital, the Wars with Rome, the End of Cuneiform, and the First Rabbis and the First Churches", region:"Iraq", period:"Late Antique" },
  { id:"mesopotamia-224-637", file:"modules/mesopotamia-224-637.json", label:"Sasanian Mesopotamia 224–637 AD", sub:"The Heart of Ērānšahr — Ctesiphon the Imperial Capital, the Nahrawan and the Richest Land on Earth, the Church of the East and the Talmud, and the Arab Conquest", region:"Iraq", period:"Late Antique" },
  // the Islamic centuries — the iraq-* folios are the Iraq-as-place view alongside the caliphate-* backbone above
  { id:"iraq-632-945", file:"modules/iraq-632-945.json", label:"Early Islamic Iraq 632–945", sub:"Kufa, Basra and the New City of Baghdad — the Garrison Towns, the Sawad at Its Height, the Making of Sunni and Shia Iraq, and the World Capital of the Abbasids", region:"Iraq", period:"Medieval" },
  { id:"iraq-945-1258", file:"modules/iraq-945-1258.json", label:"Iraq from the Buyids to the Mongols 945–1258", sub:"The Shia Century, the Seljuk Sultanate over a Powerless Caliph, the Sunni Revival and the Madrasa, the Ruin of the Sawad, and the Sack of Baghdad", region:"Iraq", period:"Medieval" },
  { id:"iraq-1258-1534", file:"modules/iraq-1258-1534.json", label:"Iraq under the Ilkhans and the Turkmen 1258–1534", sub:"A Ruined Province Ruled from Tabriz — the Mongol Peace, the Jalayirid Flicker, Timur's Skulls, the Black and White Sheep, and the Ottoman–Safavid Frontier Fixed on Iraq", region:"Iraq", period:"Medieval" },
  { id:"iraq-1534-1831", file:"modules/iraq-1534-1831.json", label:"Ottoman Iraq: the Three Provinces 1534–1831", sub:"Baghdad, Basra and Mosul on the Persian Frontier — the Wars over Baghdad, the Mamluk Pashas, the Conversion of the Tribes to Shiism, and the Shrine Cities as a State Within a State", region:"Iraq", period:"Early Modern" },
  { id:"iraq-1831-1914", file:"modules/iraq-1831-1914.json", label:"Late Ottoman Iraq 1831–1914", sub:"Direct Rule, the Tanzimat and Midhat Pasha — the 1858 Land Code and the Making of the Landlord Class, the World Market by Steamer, the Marjaiyya, and the Race for the Railway and the Oil", region:"Iraq", period:"Early Modern" },
  { id:"iraq-1914-1958", file:"modules/iraq-1914-1958.json", label:"Mandate and the Hashemite Kingdom 1914–1958", sub:"The British Conquest, the 1920 Revolt, an Imported King and an Invented State — Kirkuk Oil, the Farhud and the End of Jewish Iraq, the Failed Liberal Experiment, and the 14 July Revolution", region:"Iraq", period:"Modern" },
  { id:"iraq-1958-1979", file:"modules/iraq-1958-1979.json", label:"The Iraqi Republic 1958–1979", sub:"From Qasim to Saddam — the Land Reform and the Coups, the Ba'th and the Security State, the Oil Nationalised and the Welfare Decade, the Betrayal of the Kurds at Algiers, and the Road to Total Power", region:"Iraq", period:"Modern" },
  { id:"iraq-1979-2003", file:"modules/iraq-1979-2003.json", label:"Saddam's Iraq 1979–2003", sub:"Three Wars and a Genocide — the Iran War and the Chemical Weapons, the Anfal and Halabja, Kuwait and the Gulf War, the Crushed Uprisings and the Drained Marshes, the Sanctions Decade, and the Fall", region:"Iraq", period:"Modern" },
  { id:"iraq-2003-today", file:"modules/iraq-2003-today.json", label:"Iraq after Saddam 2003–today", sub:"The Occupation and the Dissolved State, the Sectarian Civil War, ISIS and the Ruin of Mosul, the Muhasasa Order and the Iranian Ascendancy, the Tishreen Uprising, and the Unfinished Country", region:"Iraq", period:"Modern" },
  // ── ARABIA is split into two zones (config/regions.js): "NW Arabia" (the Hejaz,
  //   Najd and the northwest oases — the overland caravan / Islamic-heartland
  //   bloc) and "SE Arabia" (the Gulf, Oman, Yemen and South Arabia — the
  //   maritime Indian-Ocean bloc). arabia-paleolithic (peninsula-wide) → NW.
  // ── PREHISTORIC INTERIOR ARABIA (Hejaz & Najd) ────────────────────────────────
  { id:"arabia-paleolithic-500000bc-8000bc", file:"modules/arabia-paleolithic-500000bc-8000bc.json", label:"Palaeolithic Arabia 500,000–8,000 BC", sub:"Green Corridors, Archaic Hominins and Homo Sapiens Out of Africa", region:"NW Arabia", period:"Prehistoric" },
  { id:"hejaz-prehistory-8000bc-1200bc", file:"modules/hejaz-prehistory-8000bc-1200bc.json", label:"Prehistoric Northwest Arabia 8,000–1,200 BC", sub:"Mustatils, the Funerary Avenues and the Walled Oases of Tayma and Khaybar", region:"NW Arabia", period:"Prehistoric" },
  // ── THE HEJAZ (Mecca, Medina, Ṭāʾif, the western coast — a distinct thread from
  //   the NW-Arabian oasis towns and from the central plateau) ────────────────────
  { id:"hejaz-300bc-632", file:"modules/hejaz-300bc-632.json", label:"Mecca, Yathrib and the Rise of Islam 300 BC–632 AD", sub:"Mecca, Yathrib, the Pre-Islamic Sanctuary and the Life of Muḥammad", region:"NW Arabia", period:"Late Antique" },
  { id:"hejaz-632-1517", file:"modules/hejaz-632-1517.json", label:"Medieval Hejaz 632–1517", sub:"The Caliphal Holy Cities, the Rise of the Sharifs and the Guardianship of the Ḥaramayn", region:"NW Arabia", period:"Medieval" },
  { id:"hejaz-1517-1900", file:"modules/hejaz-1517-1900.json", label:"Ottoman Hejaz 1517–1900", sub:"The Guardianship of the Ḥaramayn, the Wahhābī Interlude, the Steamship Hajj and the Northwest Oases", region:"NW Arabia", period:"Early Modern" },
  { id:"hejaz-1900-1925", file:"modules/hejaz-1900-1925.json", label:"Kingdom of the Hejaz 1900–1925", sub:"The Railway, the Arab Revolt, the Hashemite Kingdom and the Saudi Conquest", region:"NW Arabia", period:"Modern" },
  // ── THE NORTHWEST OASES (Taymāʾ, Dadān/al-ʿUlā, Khaybar, Dūmah — the western
  //   corridor; feeds into nabataean-312bc-106ce for the Nabataean period) ─────────
  { id:"dedan-tayma-1200bc-300bc", file:"modules/dedan-tayma-1200bc-300bc.json", label:"Taymāʾ, Dadān and Lihyān 1,200–300 BC", sub:"Taymāʾ, Nabonidus in Arabia, and the Kingdoms of Dadān and Lihyān", region:"NW Arabia", period:"Ancient" },
  // The north-Arabian desert kingdom (Wādī Sirḥān, Dūmat al-Jandal) — dated to its
  //   own span, not the period bucket, since the record is firm from Gindibu (853 BC).
  { id:"qedar-853bc-330bc", file:"modules/qedar-853bc-330bc.json", label:"Kingdom of Qedar 853–330 BC", sub:"Gindibu, the Five Arab Queens, Adummatu and the North Arabian Kingdom", region:"NW Arabia", period:"Ancient" },
  { id:"nw-arabia-632-1517", file:"modules/nw-arabia-632-1517.json", label:"Medieval Oasis Corridor 632–1517", sub:"A Corridor of the Hajj Roads — the Oases, the Tribes, and the Cities of Thamūd", region:"NW Arabia", period:"Medieval" },
  // ── SOUTH ARABIA (Yemen — the highland & Tihama thread; grouped with SE Arabia
  //   for its Indian-Ocean orientation) ──────────────────────────────────────────
  { id:"south-arabia-prehistory-8000bc-1200bc", file:"modules/south-arabia-prehistory-8000bc-1200bc.json", label:"Prehistoric South Arabia 8,000–1,200 BC", sub:"The Highland Neolithic, the Cattle Cult and the Roots of the Incense Kingdoms", region:"SE Arabia", period:"Prehistoric" },
  { id:"south-arabia-1200bc-300bc", file:"modules/south-arabia-1200bc-300bc.json", label:"Sabaʾ, Maʿīn and Qatabān 1,200–300 BC", sub:"The Mukarribs of Sabaʾ, Awsān and Ḥaḍramawt, and the Rise of the Incense Trade", region:"SE Arabia", period:"Ancient" },
  { id:"south-arabia-300bc-628", file:"modules/south-arabia-300bc-628.json", label:"Himyar 300 BC–628", sub:"The Unification of Yemen, the Sabaean Wars, the Turn to Monotheism, and the Coming of Aksum and Persia", region:"SE Arabia", period:"Late Antique" },
  { id:"yemen-628-1517", file:"modules/yemen-628-1517.json", label:"Medieval Yemen 628–1517", sub:"Islamisation, the Zaydi Imamate, Queen Arwa, the Rasulid Sultanate and the Coming of the Ottomans", region:"SE Arabia", period:"Medieval" },
  { id:"yemen-1517-1900", file:"modules/yemen-1517-1900.json", label:"Early Modern Yemen 1517–1900", sub:"The Ottoman Century, the Qasimid Imams, the Coffee Boom of Mocha and the British at Aden", region:"SE Arabia", period:"Early Modern" },
  { id:"yemen-1900-today", file:"modules/yemen-1900-today.json", label:"Yemen 1900–today", sub:"The Imamate, Two Republics, Unification and the War", region:"SE Arabia", period:"Modern" },
  // ── NAJD (the central plateau — the Yamama, the caravan cross-routes, the
  //   Wahhabi movement and the Saudi states). Its Ancient record is thin and belongs
  //   to the north (see qedar-853bc-330bc); the Najd thread proper begins at 300 BC.
  { id:"najd-300bc-632", file:"modules/najd-300bc-632.json", label:"Kindah, the Poets and the Ridda 300 BC–632 AD", sub:"Qaryat al-Faw, the Kindah Kingdoms, the Pre-Islamic Poets and the Ridda Wars", region:"NW Arabia", period:"Late Antique" },
  { id:"najd-632-1517", file:"modules/najd-632-1517.json", label:"Medieval Najd 632–1517", sub:"The Yamāma Province, the Ukhaydirid Emirate, the Bedouin Centuries and the Founding of the Oasis Towns", region:"NW Arabia", period:"Medieval" },
  { id:"najd-1517-1744", file:"modules/najd-1517-1744.json", label:"Najd on the Eve of the Reform 1517–1744", sub:"The Oasis-Town Emirates, Banū Khālid Overlordship and the Road to the Pact of Dirʿiyya", region:"NW Arabia", period:"Early Modern" },
  { id:"najd-1744-1900", file:"modules/najd-1744-1900.json", label:"Two Saudi Emirates 1744–1900", sub:"The First Saudi State, the Egyptian Destruction, the Second State and the Rise of the Āl Rashīd", region:"NW Arabia", period:"Early Modern" },
  { id:"saudi-1902-today", file:"modules/saudi-1902-today.json", label:"Saudi Arabia 1902–today", sub:"Ibn Saud's Conquest, the Oil State, the Turn of 1979 and the MBS Transformation", region:"NW Arabia", period:"Modern" },
  // ── THE GULF & OMAN (SE Arabia — the Gulf littoral folios + modern states) ──
  { id:"gulf-prehistory-8000bc-3000bc", file:"modules/gulf-prehistory-8000bc-3000bc.json", label:"Prehistoric Eastern Arabia 8000–3000 BC", sub:"Green Arabia, the Arabian Neolithic and the First Pearl Fishers", region:"SE Arabia", period:"Prehistoric" },
  { id:"magan-3000bc-1200bc",    file:"modules/magan-3000bc-1200bc.json",    label:"Magan 3000–1200 BC", sub:"Copper Land of the Bronze Age — Hafit, Umm an-Nar and Wadi Suq", region:"SE Arabia", period:"Prehistoric" },
  { id:"magan-1200bc-300bc",     file:"modules/magan-1200bc-300bc.json",     label:"Iron Age Magan & Maka 1200–300 BC", sub:"The Falaj Revolution, the Camel and the Persian Edge", region:"SE Arabia", period:"Ancient" },
  { id:"dilmun-3000bc-1200bc",   file:"modules/dilmun-3000bc-1200bc.json",   label:"Dilmun 3000–1200 BC",           sub:"The Bronze Age Entrepôt of the Gulf",             region:"SE Arabia", period:"Prehistoric" },
  { id:"dilmun-1200bc-600bc",    file:"modules/dilmun-1200bc-600bc.json",    label:"Late Dilmun 1200–600 BC",       sub:"The Tributary Kingdom in the Shadow of Assyria",  region:"SE Arabia", period:"Ancient" },
  { id:"tylos-mleiha-300bc-240ad", file:"modules/tylos-mleiha-300bc-240ad.json", label:"Hellenistic & Parthian Gulf 300 BC–240 AD", sub:"Tylos, Mleiha and Gerrha — Greek Coins and the India Route", region:"SE Arabia", period:"Late Antique" },
  { id:"beth-qatraye-240-632",   file:"modules/beth-qatraye-240-632.json",   label:"Sasanian Gulf 240–632", sub:"Sasanian Mazun and the Rise of the Church of Beth Qatraye", region:"SE Arabia", period:"Late Antique" },
  { id:"beth-qatraye-632-750",   file:"modules/beth-qatraye-632-750.json",   label:"Beth Qatraye and Islam 632–750", sub:"The Ridda, the Synod of Dayrin, the Syriac Writers and the Coming of Islam", region:"SE Arabia", period:"Medieval" },
  { id:"eastern-arabia-750-1200", file:"modules/eastern-arabia-750-1200.json", label:"Qarmatians 750–1200", sub:"The Ibadi Imamate, the Qarmatian State and the China Trade", region:"SE Arabia", period:"Medieval" },
  { id:"hormuz-1200-1507",       file:"modules/hormuz-1200-1507.json",       label:"Hormuz and the Jabrids 1200–1507", sub:"The Jewel of the Gulf, the Jabrid State and the Horse Trade", region:"SE Arabia", period:"Medieval" },
  { id:"portuguese-gulf-1507-1650", file:"modules/portuguese-gulf-1507-1650.json", label:"Portuguese Gulf 1507–1650", sub:"Albuquerque's Choke-Point, the Ottoman Challenge and the Ya'ruba Liberation", region:"SE Arabia", period:"Early Modern" },
  { id:"oman-gulf-1650-1820",    file:"modules/oman-gulf-1650-1820.json",    label:"Oman & the Gulf 1650–1820", sub:"The Omani Sea Empire and the Founding of the Gulf Dynasties", region:"SE Arabia", period:"Early Modern" },
  { id:"trucial-gulf-1820-1900", file:"modules/trucial-gulf-1820-1900.json", label:"Trucial States 1820–1900", sub:"The General Treaty, the Maritime Truce, the Making of the Shaykhdoms and the Age of Pearl", region:"SE Arabia", period:"Early Modern" },
  { id:"trucial-gulf-1900-1971", file:"modules/trucial-gulf-1900-1971.json", label:"Trucial States 1900–1971", sub:"The Pearl Crash, the Coming of Oil and the Retreat from East of Suez", region:"SE Arabia", period:"Modern" },
  { id:"uae-1971-today",         file:"modules/uae-1971-today.json",         label:"United Arab Emirates 1971–today", sub:"Federation, Oil Wealth and an Assertive Foreign Policy", region:"SE Arabia", period:"Modern" },
  { id:"oman-1970-today",        file:"modules/oman-1970-today.json",        label:"Oman 1970–today",              sub:"The Qaboos Renaissance, the Dhofar War and Armed Neutrality", region:"SE Arabia", period:"Modern" },
  { id:"kuwait-1961-today",      file:"modules/kuwait-1961-today.json",      label:"Kuwait 1961–today", sub:"Independence, the Gulf's Parliament, the Iraqi Invasion, and the Frozen Rentier State", region:"SE Arabia", period:"Modern" },
  { id:"bahrain-1971-today",     file:"modules/bahrain-1971-today.json",     label:"Bahrain 1971–today", sub:"A Shiʿi-Majority Island under the Āl Khalīfa, the 2011 Uprising, and a Repression Stabilised", region:"SE Arabia", period:"Modern" },
  { id:"qatar-1971-today",       file:"modules/qatar-1971-today.json",       label:"Qatar 1971–today", sub:"Gas, Al Jazeera, the Blockade, the World Cup and the Mediator's Chair", region:"SE Arabia", period:"Modern" },
  // ── ANATOLIA (Turkey zone — Anatolia · Thrace) ──
  { id:"anatolia-10000bc-3000bc", file:"modules/anatolia-10000bc-3000bc.json", label:"Neolithic and Chalcolithic Anatolia 10,000–3,000 BC", sub:"Göbekli Tepe, Çatalhöyük and the First Palace at Arslantepe", region:"Turkey", period:"Prehistoric" },
  { id:"anatolia-3000bc-2000bc", file:"modules/anatolia-3000bc-2000bc.json", label:"Early Bronze Age Anatolia 3000–2000 BC", sub:"Troy, the Alaca Höyük Tombs and the Tin of the Taurus", region:"Turkey", period:"Prehistoric" },
  { id:"kanesh-2000bc-1650bc", file:"modules/kanesh-2000bc-1650bc.json", label:"Kanesh and the Assyrian Colonies 2000–1650 BC", sub:"Merchants from Assur, the Princes of the Plateau and the First Archives of Anatolia", region:"Turkey", period:"Prehistoric" },
  { id:"hittite-1650bc-1180bc", file:"modules/hittite-1650bc-1180bc.json", label:"The Hittite Empire 1650–1180 BC", sub:"Hattusa, the Great Kings, Kadesh and the Fall of the Land of Hatti", region:"Turkey", period:"Prehistoric" },
  { id:"phrygia-1200bc-675bc", file:"modules/phrygia-1200bc-675bc.json", label:"Phrygia and Iron Age Anatolia 1200–675 BC", sub:"Gordion, Midas and the Kingdoms between the Hittites and Lydia", region:"Turkey", period:"Ancient" },
  { id:"ionia-1050bc-494bc", file:"modules/ionia-1050bc-494bc.json", label:"Greek Ionia 1050–494 BC", sub:"Miletus, Ephesus and the First Philosophers, from the Ionian Migration to the Revolt", region:"Turkey", period:"Ancient" },
  { id:"lydia-685bc-546bc", file:"modules/lydia-685bc-546bc.json", label:"Lydia 685–546 BC", sub:"Sardis, the Mermnad Kings, the First Coins and the Fall of Croesus", region:"Turkey", period:"Ancient" },
  { id:"persian-anatolia-546bc-334bc", file:"modules/persian-anatolia-546bc-334bc.json", label:"Persian Anatolia 546–334 BC", sub:"Satrapies, the Greek Cities, the Hecatomnids and the Lycian Dynasts", region:"Turkey", period:"Ancient" },
  { id:"hellenistic-anatolia-334bc-133bc", file:"modules/hellenistic-anatolia-334bc-133bc.json", label:"Hellenistic Anatolia 334–133 BC", sub:"Alexander, the Successors, Galatians, Pergamon, Pontus and the Attalid Bequest", region:"Turkey", period:"Late Antique" },
  { id:"roman-anatolia-133bc-330", file:"modules/roman-anatolia-133bc-330.json", label:"Roman Anatolia 133 BC–330 AD", sub:"The Province of Asia, Mithridates, Paul's Churches and the Cities of the Empire", region:"Turkey", period:"Late Antique" },
  { id:"late-roman-anatolia-330-632", file:"modules/late-roman-anatolia-330-632.json", label:"Late Roman Anatolia 330–632 AD", sub:"Constantinople's Hinterland, the Cappadocian Fathers, Justinian and the Persian War", region:"Turkey", period:"Late Antique" },
  { id:"byzantine-anatolia-632-867", file:"modules/byzantine-anatolia-632-867.json", label:"Byzantine Anatolia 632–867", sub:"The Arab Frontier, the Themes, Iconoclasm and the Paulicians", region:"Turkey", period:"Medieval" },
  { id:"byzantine-anatolia-867-1071", file:"modules/byzantine-anatolia-867-1071.json", label:"Byzantine Anatolia 867–1071", sub:"The Macedonian Recovery, the Great Estates, the Cappadocian Churches and Manzikert", region:"Turkey", period:"Medieval" },
  { id:"seljuks-of-rum-1071-1308", file:"modules/seljuks-of-rum-1071-1308.json", label:"Sultanate of Rum 1071–1308", sub:"Konya, the Caravanserais, Myriokephalon and the Mongol Protectorate", region:"Turkey", period:"Medieval" },
  { id:"cilician-armenia-1080-1375", file:"modules/cilician-armenia-1080-1375.json", label:"Cilician Armenia 1080–1375", sub:"The Rubenids, the Hethumids and the Lusignans between Crusaders, Mongols and Mamluks", region:"Turkey", period:"Medieval" },
  { id:"trebizond-1204-1461", file:"modules/trebizond-1204-1461.json", label:"Empire of Trebizond 1204–1461", sub:"The Grand Komnenoi, the Black Sea Trade and the Last Greek Empire", region:"Turkey", period:"Medieval" },
  { id:"anatolian-beyliks-1308-1500", file:"modules/anatolian-beyliks-1308-1500.json", label:"Anatolian Beyliks 1308–1500", sub:"Karamanids, Germiyan, Aydın and the Rise of the Ottomans", region:"Turkey", period:"Medieval" },
  { id:"ottoman-anatolia-1500-1800", file:"modules/ottoman-anatolia-1500-1800.json", label:"Ottoman Anatolia 1500–1800", sub:"The Kızılbaş, the Celali Revolts, the Provincial Notables and the Ports of the Levant", region:"Turkey", period:"Early Modern" },
  { id:"ottoman-anatolia-1800-1908", file:"modules/ottoman-anatolia-1800-1908.json", label:"Late Ottoman Anatolia 1800–1908", sub:"The End of the Notables, the Tanzimat, the Hamidian Age and the Railway", region:"Turkey", period:"Early Modern" },
  { id:"anatolia-1908-1923", file:"modules/anatolia-1908-1923.json", label:"Anatolia 1908–1923", sub:"Revolution, the Great War, the Destruction of the Christian Communities and the National Struggle", region:"Turkey", period:"Modern" },
  { id:"turkey-1923-1980", file:"modules/turkey-1923-1980.json", label:"Turkey 1923–1980", sub:"The Single-Party Republic, the Democrat Decade, Coups and Coalitions, and the Years of Violence", region:"Turkey", period:"Modern" },
  { id:"turkey-1980-today", file:"modules/turkey-1980-today.json", label:"Turkey 1980–today", sub:"The Generals, Özal's Opening, the Kurdish War, the Justice and Development Decades, and the Presidential System", region:"Turkey", period:"Modern" },
  // ── CAUCASUS (South Caucasus — Armenia · Georgia · Azerbaijan) ──
  { id:"caucasus-1850000bc-3500bc", file:"modules/caucasus-1850000bc-3500bc.json", label:"Prehistoric Caucasus 1,850,000–3,500 BC", sub:"Dmanisi, the Caucasus Hunter-Gatherers and the First Winemakers", region:"Caucasus", period:"Prehistoric" },
  { id:"caucasus-3500bc-1200bc", file:"modules/caucasus-3500bc-1200bc.json", label:"Kura–Araxes and the Bronze Age Caucasus 3,500–1,200 BC", sub:"Shengavit, the Trialeti Kurgans and the Wagons of Lchashen", region:"Caucasus", period:"Prehistoric" },
  { id:"urartu-colchis-1200bc-585bc", file:"modules/urartu-colchis-1200bc-585bc.json", label:"Urartu and Colchis 1,200–585 BC", sub:"Biainili, the Fortress Kings of Lake Van, Diauehi and the Land of the Golden Fleece", region:"Caucasus", period:"Ancient" },
  { id:"achaemenid-caucasus-585bc-330bc", file:"modules/achaemenid-caucasus-585bc-330bc.json", label:"Achaemenid and Orontid Caucasus 585–330 BC", sub:"Armina and Behistun, the Satraps of Armenia, Xenophon's March and the Colchian Coast", region:"Caucasus", period:"Ancient" },
  { id:"hellenistic-caucasus-330bc-1bc", file:"modules/hellenistic-caucasus-330bc-1bc.json", label:"Hellenistic Caucasus 330–1 BC", sub:"Orontids and Artaxiads, Tigranes the Great, Pharnavazid Iberia and the Roman Arrival", region:"Caucasus", period:"Late Antique" },
  { id:"caucasus-1-428", file:"modules/caucasus-1-428.json", label:"Arsacid Armenia, Iberia and Albania AD 1–428", sub:"The Contested Throne of Armenia, the Conversions, Mesrop's Alphabet and the Partition of 387", region:"Caucasus", period:"Late Antique" },
  { id:"caucasus-428-645", file:"modules/caucasus-428-645.json", label:"The Caucasus between Byzantium and Persia AD 428–645", sub:"The Marzbans, Avarayr, the Lazic War, the Georgian Alphabet and the First Arab Raids", region:"Caucasus", period:"Late Antique" },
  { id:"caucasus-645-884", file:"modules/caucasus-645-884.json", label:"Arab Caucasus AD 645–884", sub:"Arminiya, the Princes of Armenia, the Emirate of Tbilisi, Abkhazia and the Return of the Bagratids", region:"Caucasus", period:"Medieval" },
  { id:"caucasus-884-1064", file:"modules/caucasus-884-1064.json", label:"Bagratid Armenia and Georgia AD 884–1064", sub:"Ani and the Kingdom of Armenia, Aghtamar, the Unification of Georgia and the Fall to Byzantium and the Seljuks", region:"Caucasus", period:"Medieval" },
  { id:"caucasus-1064-1243", file:"modules/caucasus-1064-1243.json", label:"Seljuks and the Georgian Golden Age AD 1064–1243", sub:"The Great Turkish Invasion, David the Builder, Queen Tamar, Zakarid Armenia, Nizami and the Mongol Arrival", region:"Caucasus", period:"Medieval" },
  { id:"caucasus-1243-1501", file:"modules/caucasus-1243-1501.json", label:"Mongol, Turkmen and Timurid Caucasus AD 1243–1501", sub:"Tumens and Census, Timur's Campaigns, the Break-up of Georgia and the Eve of the Safavids", region:"Caucasus", period:"Medieval" },
  { id:"caucasus-1501-1747", file:"modules/caucasus-1501-1747.json", label:"Safavid–Ottoman Caucasus 1501–1747", sub:"Amasya and Zuhab, Shah Abbas's Deportations, Kartli and Kakheti, the Meliks of Karabakh and the Armenian Merchants", region:"Caucasus", period:"Early Modern" },
  { id:"caucasus-1747-1828", file:"modules/caucasus-1747-1828.json", label:"Khanates and the Russian Conquest 1747–1828", sub:"Erekle II and Georgievsk, the Khanates of the Kura and Araxes, Gulistan and Turkmenchay", region:"Caucasus", period:"Early Modern" },
  { id:"caucasus-1828-1878", file:"modules/caucasus-1828-1878.json", label:"Russian Caucasus 1828–1878", sub:"The Viceroyalty, the Conspiracy of 1832, the National Awakenings, the First Oil and the War of 1877–1878", region:"Caucasus", period:"Early Modern" },
  { id:"caucasus-1878-1917", file:"modules/caucasus-1878-1917.json", label:"Russian Caucasus 1878–1917", sub:"Baku's Oil and the Working Class, Three National Movements, 1905 and the Great War on the Caucasus Front", region:"Caucasus", period:"Early Modern" },
  { id:"caucasus-1917-1921", file:"modules/caucasus-1917-1921.json", label:"The Three Republics 1917–1921", sub:"The Transcaucasian Federation, Three Independences, the Wars between Neighbours and Sovietisation", region:"Caucasus", period:"Modern" },
  { id:"caucasus-1921-1953", file:"modules/caucasus-1921-1953.json", label:"Soviet Caucasus 1921–1953", sub:"The Transcaucasian Federation, Autonomies and Borders, the Terror, the War and the Deportations", region:"Caucasus", period:"Modern" },
  { id:"caucasus-1953-1991", file:"modules/caucasus-1953-1991.json", label:"Soviet Caucasus 1953–1991", sub:"The Thaw, Stagnation and the Republics' National Movements, Karabakh, the Earthquake and Independence", region:"Caucasus", period:"Modern" },
  { id:"armenia-1991-today", file:"modules/armenia-1991-today.json", label:"Armenia 1991–today", sub:"Independence, the Karabakh War, the Blockade Years, the Velvet Revolution, the Wars of 2020 and 2023, and the Peace Process", region:"Caucasus", period:"Modern" },
  { id:"georgia-1991-today", file:"modules/georgia-1991-today.json", label:"Georgia 1991–today", sub:"Gamsakhurdia and the Civil War, Shevardnadze, the Rose Revolution, the War of 2008, the Georgian Dream and the European Question", region:"Caucasus", period:"Modern" },
  { id:"azerbaijan-1991-today", file:"modules/azerbaijan-1991-today.json", label:"Azerbaijan 1991–today", sub:"Independence and the First War, the Aliyev Presidencies, the Oil and Gas State, the Victory of 2020 and the Peace Process", region:"Caucasus", period:"Modern" },
  // ── NEAR EAST SYSTEM FOLIOS (region-wide, cross-regional; `also` cross-lists a second region) ──
  { id:"hellenistic-age-323bc-30bc", file:"modules/hellenistic-age-323bc-30bc.json", label:"The Hellenistic Age 323–30 BC", sub:"The Successors, the Five-Power System, Greek Cities from the Nile to the Oxus, and the Roman Absorption", region:"Near East", also:["Europe"], period:"Late Antique" },
  { id:"ottoman-empire-1299-1517", file:"modules/ottoman-empire-1299-1517.json", label:"The Ottoman Empire 1299–1517", sub:"From Frontier Principality to Imperial Capital: Bursa, Edirne, Constantinople and the Conquest of the Arab Lands", region:"Near East", also:["Europe"], period:"Medieval" },
  { id:"ottoman-empire-1517-1683", file:"modules/ottoman-empire-1517-1683.json", label:"The Ottoman Empire 1517–1683", sub:"Süleyman and the Classical Age, the Sultanate of Women, the Jelali Years and the Köprülü Restoration, from Cairo to the Gates of Vienna", region:"Near East", also:["Europe"], period:"Early Modern" },
  { id:"ottoman-empire-1683-1839", file:"modules/ottoman-empire-1683-1839.json", label:"The Ottoman Empire 1683–1839", sub:"Retreat from Central Europe, the Tulip Age, the Notables, the Russian Wars, the Nizam-ı Cedid and the Reforms of Mahmud II", region:"Near East", also:["Europe"], period:"Early Modern" },
  { id:"ottoman-empire-1839-1908", file:"modules/ottoman-empire-1839-1908.json", label:"The Ottoman Empire 1839–1908", sub:"The Tanzimat, the Crimean War and the Debt, the Constitution of 1876, the War of 1877–1878 and the Hamidian Regime", region:"Near East", also:["Europe"], period:"Early Modern" },
  { id:"ottoman-empire-1908-1922", file:"modules/ottoman-empire-1908-1922.json", label:"The Ottoman Empire 1908–1922", sub:"The Young Turk Revolution, the Lost Wars, the Great War on Seven Fronts, the Destruction of the Armenians and the End of the Sultanate", region:"Near East", also:["Europe"], period:"Modern" },
  // ── THE BYZANTINE EMPIRE (system-level; home Europe, also Near East) ──
  { id:"byzantine-empire-632-867", file:"modules/byzantine-empire-632-867.json", label:"The Byzantine Empire 632–867", sub:"The Loss of the East, the Siege Emperors, Iconoclasm and the Recovery under the Amorians", region:"Europe", also:["Near East"], period:"Medieval" },
  { id:"byzantine-empire-867-1204", file:"modules/byzantine-empire-867-1204.json", label:"The Byzantine Empire 867–1204", sub:"The Macedonian Recovery, Basil the Bulgar-Slayer, Manzikert and the Komnenian Restoration, to the Fourth Crusade", region:"Europe", also:["Near East"], period:"Medieval" },
  { id:"byzantine-empire-1204-1453", file:"modules/byzantine-empire-1204-1453.json", label:"The Byzantine Empire 1204–1453", sub:"The Latin Conquest and the Successor States, the Palaiologan Restoration, Hesychasm and the Last Civil Wars, to the Fall of Constantinople", region:"Europe", also:["Near East"], period:"Medieval" },
  { id:"great-seljuk-empire-1037-1194", file:"modules/great-seljuk-empire-1037-1194.json", label:"The Great Seljuk Empire 1037–1194", sub:"Tughril to Sanjar: Turkmen Conquest, the Sunni Sultanate at Baghdad, the Nizamiyya, the Assassins and the Collapse after Qatwan", region:"Near East", period:"Medieval" },
  { id:"late-bronze-age-system-1550bc-1200bc", file:"modules/late-bronze-age-system-1550bc-1200bc.json", label:"The Late Bronze Age Great Powers 1550–1200 BC", sub:"Egypt, Mitanni, Hatti, Babylon and Assyria: the Club of the Great Kings, the Amarna Letters and the Peace of Qadesh", region:"Near East", also:["Europe"], period:"Prehistoric" },
  { id:"roman-parthian-world-63bc-224ad", file:"modules/roman-parthian-world-63bc-224ad.json", label:"The Roman–Parthian World 63 BC–224 AD", sub:"Rome and the Arsacids on the Euphrates: Carrhae, the Buffer Kingdoms, the Caravan Cities and the Fall of the Parthian House", region:"Near East", also:["Europe"], period:"Late Antique" },
  { id:"roman-sasanian-world-224-632", file:"modules/roman-sasanian-world-224-632.json", label:"The Roman–Sasanian World 224–632", sub:"Two Empires and Their Frontier: Shapur and Valerian, the Peace of Nisibis, Justinian and Khusrau, the Last Great War and the Arab Conquests' Threshold", region:"Near East", also:["Europe"], period:"Late Antique" },
  { id:"near-east-mongols-to-gunpowder-1335-1517", file:"modules/near-east-mongols-to-gunpowder-1335-1517.json", label:"Between the Mongols and the Gunpowder Empires 1335–1517", sub:"After the Ilkhans: Timur and the Timurids, Turkmen Confederations, the Mamluk Sultanate, the Rising Ottomans and the Safavid Order", region:"Near East", period:"Medieval" },
  { id:"eastern-question-1774-1900", file:"modules/eastern-question-1774-1900.json", label:"The Eastern Question 1774–1900", sub:"Russia, Britain and France on the Straits, the Nile and the Gulf: Capitulations, Protectorates, the Suez Canal, the Debt and the Great Game", region:"Near East", also:["Europe"], period:"Early Modern" },
  { id:"modern-near-east-1900-1945", file:"modules/modern-near-east-1900-1945.json", label:"The Modern Near East 1900–1945", sub:"Revolutions and the Great War, the Mandate Order, Nationalism and Reform, Oil, and the Second World War", region:"Near East", period:"Modern" },
  { id:"modern-near-east-1945-1990", file:"modules/modern-near-east-1945-1990.json", label:"The Modern Near East 1945–1990", sub:"Decolonisation and the Cold War, the Arab–Israeli Wars, Revolutionary Republics, Oil and the Revolution in Iran", region:"Near East", period:"Modern" },
  { id:"modern-near-east-1990-today", file:"modules/modern-near-east-1990-today.json", label:"The Modern Near East 1990–today", sub:"The Gulf War and the Peace Process, the Iraq War, the Arab Uprisings and the Syrian Catastrophe, Gaza, and the Iran Wars (as of October 2026)", region:"Near East", period:"Modern" },
  // ── HISTORY OF FOOD (subject folios — one commodity across the world; region = the commodity's zone id) ──
  { id:"sugar-8000bc-1200bc", file:"modules/sugar-8000bc-1200bc.json", label:"Sugar 8000–1200 BC", sub:"Sweetness Before Sugar: Honey and Dates, and the Reed Domesticated in New Guinea", region:"Sugar", period:"Prehistoric" },
  { id:"sugar-1200bc-300bc", file:"modules/sugar-1200bc-300bc.json", label:"Sugar 1200–300 BC", sub:"The Reed Reaches the Mainland: Hybrid Canes, the Vedic Cane, the Buddha’s Syrup and Honey Without Bees", region:"Sugar", period:"Ancient" },
  { id:"sugar-300bc-600ad", file:"modules/sugar-300bc-600ad.json", label:"Sugar 300 BC–600 AD", sub:"Reed Honey, the Boiling Ladder and the First Roads from India to Rome, Persia and China", region:"Sugar", period:"Late Antique" },
  { id:"sugar-600-1000", file:"modules/sugar-600-1000.json", label:"Sugar 600–1000", sub:"From Persian Cane to the Caliphate’s Sugar: Khuzestan, the Nile Delta and the Tang Mission to Magadha", region:"Sugar", period:"Medieval" },
  { id:"sugar-1000-1500", file:"modules/sugar-1000-1500.json", label:"Sugar 1000–1500", sub:"From the Nile Refineries to Madeira: Egypt, Cyprus, Sicily, Granada and Song–Yuan China", region:"Sugar", period:"Medieval" },
  { id:"sugar-1500-1650", file:"modules/sugar-1500-1650.json", label:"Sugar 1500–1650", sub:"From the Atlantic Islands to the Engenhos: Madeira, São Tomé, Santo Domingo, Brazil, Antwerp, Amsterdam and Ming China", region:"Sugar", period:"Early Modern" },
  { id:"sugar-1650-1800", file:"modules/sugar-1650-1800.json", label:"Sugar 1650–1800", sub:"The Sugar Revolution: Barbados, Jamaica, Saint-Domingue, the Atlantic Slave Trade, Rum and Tea", region:"Sugar", period:"Early Modern" },
  { id:"sugar-1800-1900", file:"modules/sugar-1800-1900.json", label:"Sugar 1800–1900", sub:"Beet, Steam, Emancipation and Contract Labour: From Napoleon’s Beet to the Sugar Trust", region:"Sugar", period:"Early Modern" },
  { id:"sugar-1900-1970", file:"modules/sugar-1900-1970.json", label:"Sugar 1900–1970", sub:"Glut, War and Quota: The Sugar Trust, Colonial Taiwan, Rationing, Cuba and the First Doubts", region:"Sugar", period:"Modern" },
  { id:"sugar-1970-today", file:"modules/sugar-1970-today.json", label:"Sugar 1970–today", sub:"Corn Syrup, Obesity and the Sugar Tax: From Yudkin’s Warning to the Soft Drinks Levy", region:"Sugar", period:"Modern" },
  // ── Fats & Oils (subject folios) ──
  { id:"fats-130000bc-8000bc", file:"modules/fats-130000bc-8000bc.json", label:"Fats & Oils before 8000 BC", sub:"Bone Grease, Fat Lamps, the First Pots and the Hunter’s Fat", region:"Fats & Oils", period:"Prehistoric" },
  { id:"fats-8000bc-1200bc", file:"modules/fats-8000bc-1200bc.json", label:"Fats & Oils 8000–1200 BC", sub:"Fat Before Oil: Rendered Fat, the First Butter, the Olive of the Levant and the Sesame of the Indus", region:"Fats & Oils", period:"Prehistoric" },
  { id:"fats-1200bc-300bc", file:"modules/fats-1200bc-300bc.json", label:"Fats & Oils 1200–300 BC", sub:"Oil, Ghee and Tallow: The Olive in Greece and Palestine, the Vedic Ghee, Sesame from the Indus to Urartu and the Fats of the Zhou", region:"Fats & Oils", period:"Ancient" },
  { id:"fats-300bc-600ad", file:"modules/fats-300bc-600ad.json", label:"Fats & Oils 300 BC–600 AD", sub:"Oil Empire and Butter Frontier: Rome’s Oil Jars, the Tripolitanian Boom, Ghee and Sesame in India and the First Pressed Oils of China", region:"Fats & Oils", period:"Late Antique" },
  { id:"fats-600-1000", file:"modules/fats-600-1000.json", label:"Fats & Oils 600–1000", sub:"Oil Retreats North, Tail Fat in Baghdad, the Tamil Chekku, the Tang Lamp and the First Northern Whalers", region:"Fats & Oils", period:"Medieval" },
  { id:"fats-1000-1500", file:"modules/fats-1000-1500.json", label:"Fats & Oils 1000–1500", sub:"Lent, Butter and the Oil Line: Basque Whalers, Tunisian Oil in the Geniza, the Song Oil Press and the Butter Tower of Rouen", region:"Fats & Oils", period:"Medieval" },
  { id:"fats-1500-1750", file:"modules/fats-1500-1750.json", label:"Fats & Oils 1500–1750", sub:"Whale Oil Goes Industrial: Basques at Red Bay, the Dutch at Spitsbergen, Luther’s Butter, Palm Oil in the Slave Ship and the Ming Oil Press", region:"Fats & Oils", period:"Early Modern" },
  { id:"fats-1750-1850", file:"modules/fats-1750-1850.json", label:"Fats & Oils 1750–1850", sub:"Candles, Lamps and Soap: Spermaceti and the Golden Age of American Whaling, Argand and Gas, Chevreul’s Chemistry and the Palm Oil of “Legitimate Commerce”", region:"Fats & Oils", period:"Early Modern" },
  { id:"fats-1850-1900", file:"modules/fats-1850-1900.json", label:"Fats & Oils 1850–1900", sub:"Light Goes to Oil Wells, Butter Goes to the Factory: Kerosene, Margarine, Cottonseed, Lever’s Soap and the Palm Kernel", region:"Fats & Oils", period:"Early Modern" },
  { id:"fats-1900-1960", file:"modules/fats-1900-1960.json", label:"Fats & Oils 1900–1960", sub:"Hardened Oil: Normann’s Hydrogenation, Crisco and Unilever, Factory-Ship Whaling, the Palm Plantation, Manchurian Soy and Keys’s Hypothesis", region:"Fats & Oils", period:"Modern" },
  { id:"fats-1960-today", file:"modules/fats-1960-today.json", label:"Fats & Oils 1960–today", sub:"Soy, Palm and the Fat Wars: The Tropical Oils War, Trans Fats, Olestra, the Whaling Moratorium, Olive-Oil Fraud and the Palm Frontier", region:"Fats & Oils", period:"Modern" },
  // To add a folio: { id, file, label:"[Name] [years]", sub:"[short description — no years]", region:"[zone id]", period:"[period id]" }
];
