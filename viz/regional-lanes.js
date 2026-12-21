/* Lane-style Timeline + Nexus (rings, labels, duration bars, curved links).
 *
 * Two modes share one renderer:
 *  - 'region' (special-topic folios: Fats & Oils, Sugar, i.e. an Overview with a `regions` block):
 *    lanes are the regions, as described below. Unchanged.
 *  - 'lanes' (regional folios listed in NEW_VIEW_FOLIOS in config/registry.js): the Timeline keeps the
 *    folio's OWN lanes (the `timeline` array: Wars, Governments, The Sultans, ...), the Nexus keeps the
 *    category lanes it always had. A "Classic view" button switches back to the original views; a folio
 *    not in the list never reaches this file's code paths.
 *
 * (original header, region mode)
 *
 * For the special-topic folios (Fats & Oils, Sugar — the folios whose Overview carries a `regions`
 * block) the Timeline and Nexus tabs lay their lanes out by REGION (Europe, Near East, Far East,
 * Africa, Americas, Oceania, Worldwide). Category stays as the colour of each dot.
 *
 * Nothing here changes data. An entry's region is read from the folio's own overview.json
 * (`regions[].entries`), the same assignment the Overview tab already shows; the labels are used
 * exactly as written there. Every other folio falls straight through to the original category-lane
 * views in index.html, unchanged.
 *
 * Hooks in index.html: buildTimeline() and buildNexus() call RL.renderBar()/RL.active() first, and
 * showNexusNode()/closeNexusPopup() toggle the `focus` class on #nx-svg. Everything else lives here.
 * Globals read from index.html: MOD, OVERVIEW_DATA, NEXUS_DATA, NX, allEntries, catAccent, CAT_ICONS,
 * nxYear, showTip, hideTip, openModal, showNexusNode, currentView.
 */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const REGCOL = {'Europe':'#2E6F8E','Near East':'#B7770D','Far East':'#A0200A','Africa':'#1E8449',
    'Americas':'#7B4FA6','Oceania':'#148080','Worldwide':'#8a8060','External forces':'#8a8060','Unplaced':'#b0a890'};
  const HUBCOL = {1:'#b8860b', 2:'#8a94a6', 3:'#a3672b'};
  let LANECOL = {};                         // lane name -> colour, set by each build (falls back to REGCOL)
  const laneCol = name => LANECOL[name] || REGCOL[name] || '#8a8060';
  const RL = window.RL = { hidden: new Set() };

  const $ = id => document.getElementById(id);
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in (attrs || {})) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const clip = (s, n) => s.length > n ? s.slice(0, n - 1).replace(/[\s,;:(–-]+$/, '') + '…' : s;

  let _ctx;
  function tw(text, font) {
    _ctx = _ctx || document.createElement('canvas').getContext('2d');
    _ctx.font = font;
    return _ctx.measureText(text).width;
  }
  const LBL_FONT = '12px Georgia, serif', DATE_FONT = '10.5px "Courier New", monospace', IN_FONT = '11px Georgia, serif';

  // ── data helpers ───────────────────────────────────────────────────────────
  RL.available = () => !!(typeof OVERVIEW_DATA !== 'undefined' && OVERVIEW_DATA && (OVERVIEW_DATA.regions || []).some(r => (r.entries || []).length));
  // a regional folio opted in through NEW_VIEW_FOLIOS (config/registry.js); never true for a folio with regions
  RL.optedIn = () => !RL.available() && !!(typeof NEW_VIEW_FOLIOS !== 'undefined' && MOD && NEW_VIEW_FOLIOS.indexOf(MOD.id) >= 0);
  RL.classic = false;                       // the "Classic view" switch (opted-in folios only)
  RL.mode = () => RL.available() ? 'region' : 'lanes';
  RL.active = () => RL.available() || (RL.optedIn() && !RL.classic);
  RL.report = {};                           // last build's findings, read by modules/check-views.js
  RL.setClassic = function (on) {
    RL.classic = !!on;
    NEXUS_BUILT_FOR = null;                 // the Nexus is drawn again by whichever style is now on
    $('btn-nexus').style.display = (RL.active() || !NEXUS_DATA) ? 'none' : '';
    setView(currentView);
  };

  function regionMap() {
    const m = {};
    ((OVERVIEW_DATA && OVERVIEW_DATA.regions) || []).forEach(r => (r.entries || []).forEach(id => { m[id] = r.region; }));
    return m;
  }
  function regionOrder() {
    return ((OVERVIEW_DATA && OVERVIEW_DATA.regions) || []).map(r => r.region);
  }
  // "1613–1654", "c.6500–6000 BC", "c.2875–2482 cal BC" -> [start, end]; anything else -> null.
  // Display only: it lets a ranged entry draw as a duration bar. The entry's own date text is untouched.
  function parseSpan(date) {
    const m = (date || '').match(/^\s*(?:c\.|AD\s)?\s*([\d,]{1,7})\s*(cal\s+BC|BCE|BC|AD|CE)?\s*[–-]\s*(?:c\.)?\s*([\d,]{1,7})\s*(cal\s+BC|BCE|BC|AD|CE)?/i);
    if (!m) return null;
    // "17–18 Jul 1936" is a day range inside one year, not the years AD 17 to 18
    if (!m[2] && !m[4] && /^\s*(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/i.test(date.slice(m[0].length))) return null;
    const era = s => !s ? null : /bc/i.test(s) ? 'BC' : 'AD';
    let a = +m[1].replace(/,/g, ''), b = +m[3].replace(/,/g, ''), ea = era(m[2]), eb = era(m[4]);
    if (!ea && eb === 'BC') ea = 'BC';
    if (!eb) eb = ea || 'AD';
    if (!ea) ea = 'AD';
    if (ea === 'BC') a = -a;
    if (eb === 'BC') b = -b;
    return b > a ? [a, b] : null;
  }
  function shortDate(d) {
    if (!d) return '';
    let s = d.split(/\s\(|;/)[0].trim();
    if (s.length > 22) s = s.split(/,\s/)[0];
    return clip(s, 22);
  }
  // first-fit row packing; items need x0 <= x1, and are placed in x0 order
  function pack(items, gap) {
    const ends = [];
    items.slice().sort((a, b) => a.x0 - b.x0).forEach(it => {
      let r = 0;
      while (ends[r] !== undefined && ends[r] + gap > it.x0) r++;
      ends[r] = it.x1; it.row = r;
    });
    return Math.max(1, ends.length);
  }
  function ticks(lo, hi) {
    // about a dozen labelled gridlines whatever the span (a 130,000-year folio and a 90-year one alike)
    const raw = (hi - lo) / 12, mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 5, 10].map(m => m * mag).find(v => v >= raw);
    const out = [];
    for (let y = Math.ceil(lo / step) * step; y <= hi; y += step) out.push(y);
    return out;
  }

  // ── toolbar (view switch, category key, nexus connection filter) ─────────────
  RL.renderBar = function (kind) {
    const host = $(kind === 'tl' ? 'timeline-scroll' : 'nexus-area');
    if (!host) return;
    let bar = $('rl-bar-' + kind);
    if (!bar) {
      bar = document.createElement('div'); bar.id = 'rl-bar-' + kind; bar.className = 'rl-bar';
      host.insertBefore(bar, $(kind === 'tl' ? 'tl-svg' : 'nx-legend'));
    }
    const oldToggle = $('nx-toggle-all');
    if (!RL.active()) {
      ['tl-svg', 'nx-svg'].forEach(i => { const v = $(i); if (v) { v.classList.remove('rl-svg', 'rl-lanes', 'focus', 'rl-hover'); } });
      if (oldToggle) oldToggle.style.display = '';
      if (RL.optedIn()) {   // classic view of an opted-in folio: just the way back
        bar.style.display = '';
        bar.innerHTML = '<div class="rl-grp"><span class="rl-grp-k">Classic view</span><button class="rl-switch">Try the new style</button></div>';
        bar.querySelector('.rl-switch').onclick = () => RL.setClassic(false);
      } else bar.style.display = 'none';
      return;
    }
    bar.style.display = '';
    if (oldToggle) oldToggle.style.display = 'none';
    const seg = (key, opts, cur) => `<span class="rl-seg" data-key="${key}">${opts.map(([v, t]) => `<button data-v="${v}" class="${cur === v ? 'on' : ''}">${t}</button>`).join('')}</span>`;
    let h = '';
    // Timeline | Nexus: the Nexus lives inside the Timeline tab for these folios
    if (NEXUS_DATA) h += `<div class="rl-grp">${seg('view', [['timeline', '◫ Timeline'], ['nexus', '🕸 Nexus']], currentView === 'nexus' ? 'nexus' : 'timeline')}</div>`;
    const cats = MOD.categories.filter(c => c.entries.length);
    h += `<div class="rl-grp"><span class="rl-grp-k">Colour = category</span>${cats.map(c => `<span class="rl-chip${RL.hidden.has(c.id) ? ' off' : ''}" data-cat="${c.id}" style="--c:${catAccent(c)}" title="Click to hide or show"><i></i>${esc(c.label)} <small>${c.entries.length}</small></span>`).join('')}${kind === 'nx' ? '<span class="rl-chip ext" title="Not an entry in this folio"><i></i>External force</span>' : ''}</div>`;
    if (RL.optedIn()) h += '<div class="rl-grp rl-right"><button class="rl-switch" title="Go back to the original Timeline and Nexus">Classic view</button></div>';
    bar.innerHTML = h;
    const sw = bar.querySelector('.rl-switch'); if (sw) sw.onclick = () => RL.setClassic(true);
    bar.querySelectorAll('.rl-seg button').forEach(b => b.onclick = () => setView(b.dataset.v));
    bar.querySelectorAll('.rl-chip[data-cat]').forEach(c => c.onclick = () => {
      const id = c.dataset.cat;
      RL.hidden.has(id) ? RL.hidden.delete(id) : RL.hidden.add(id);
      RL.renderBar('tl'); RL.renderBar('nx'); applyCatFilter();
    });
  };
  function applyCatFilter() {
    ['tl-svg', 'nx-svg'].forEach(sid => {
      const svg = $(sid); if (!svg) return;
      svg.querySelectorAll('.rl-item').forEach(g => g.classList.toggle('off', RL.hidden.has(g.dataset.cat)));
      svg.querySelectorAll('.rl-edge').forEach(p => p.classList.toggle('off', RL.hidden.has(p.dataset.ca) || RL.hidden.has(p.dataset.cb)));
    });
  }
  // ── lane scaffolding shared by both views ──────────────────────────────────
  // lane names are free text (Dynasty 5–6 Kings, The Abbasid Caliphs): wrap to at most 3 lines in the label column
  function wrapName(text, maxW) {
    const words = String(text).split(/\s+/), lines = [];
    let cur = '';
    words.forEach(w => {
      const t = cur ? cur + ' ' + w : w;
      if (cur && tw(t, '600 13px Georgia, serif') > maxW) { lines.push(cur); cur = w; } else cur = t;
    });
    if (cur) lines.push(cur);
    if (lines.length > 3) { lines.length = 3; lines[2] = clip(lines[2] + ' …', 18); }
    return lines;
  }
  const NAME_W = 106;
  const nameH = text => 14 + wrapName(text, NAME_W).length * 15 + 16;   // room a lane needs for its own name + count

  function laneBackdrop(svg, lanes, W, LW, top, bottom, xOf, lo, hi, axisNote) {
    // grid + axis (top and bottom)
    ticks(lo, hi).forEach(y => {
      const x = xOf(y);
      el('line', {x1: x, y1: top - 4, x2: x, y2: bottom, class: 'rl-grid'}, svg);
      [top - 8, bottom + 14].forEach(ty => { const t = el('text', {x, y: ty, 'text-anchor': 'middle', class: 'rl-axis'}, svg); t.textContent = nxYear(y); });
    });
    lanes.forEach((l, i) => {
      el('rect', {x: 0, y: l.top, width: W, height: l.h, fill: laneCol(l.name), 'fill-opacity': i % 2 ? .035 : .07}, svg);
      el('rect', {x: 0, y: l.top, width: 5, height: l.h, fill: laneCol(l.name)}, svg);
      el('line', {x1: 0, y1: l.top + l.h, x2: W, y2: l.top + l.h, class: 'rl-sep'}, svg);
      const lines = wrapName(l.label || l.name, NAME_W);
      lines.forEach((ln, k) => { const nm = el('text', {x: 16, y: l.top + 22 + k * 15, class: 'rl-lane-name', fill: laneCol(l.name)}, svg); nm.textContent = ln; });
      const sub = el('text', {x: 16, y: l.top + 22 + lines.length * 15, class: 'rl-lane-sub'}, svg);
      sub.textContent = l.n ? (l.n + (l.n === 1 ? ' entry' : ' entries')) : 'no entries';
    });
  }

  // ── TIMELINE ───────────────────────────────────────────────────────────────
  RL.buildTimeline = function () {
    const svg = $('tl-svg'), wrap = $('timeline-scroll');
    const lanesMode = RL.mode() === 'lanes';
    const regionOf = lanesMode ? {} : regionMap(), ents = new Map(allEntries().map(e => [e.id, e]));
    const W = Math.max(820, (wrap.clientWidth || 1160) - 40), LW = 128;
    const items = [];
    const fixed = [];
    // lanes mode: the folio's own lanes, a name and a colour each (same fallbacks as the classic Timeline)
    const catLabel = id => ((MOD.categories.find(c => c.id === id) || {}).label);
    const laneName = lane => lane.label || catLabel(lane.id) || lane.id.replace(/-/g, ' ').toUpperCase();
    const lanesSeen = new Set(), repeats = [], inTimeline = new Set();
    const tlo = MOD.period.start - (MOD.period.end - MOD.period.start) * .1, thi = MOD.period.end + (MOD.period.end - MOD.period.start) * .1;
    MOD.timeline.forEach(lane => lane.events.forEach(ev => {
      if (lanesMode) {  // an entry listed twice in one lane is drawn once; in two lanes (Wars + Conflict) it stays in both
        const k = lane.id + '|' + ev.entryId;
        if (lanesSeen.has(k)) { repeats.push(k); return; }
        lanesSeen.add(k);
      }
      const e = ev.entryId ? ents.get(ev.entryId) : null;
      if (e) inTimeline.add(e.id);
      const span = e ? parseSpan(e.date) : null;
      let y = ev.y, y2 = ev.y2 || null;
      if (lanesMode) {  // the event year is often a mid-point; a dated range draws from its own date text
        if (span) { y = span[0]; y2 = span[1]; }
        y = Math.max(tlo, Math.min(thi, y)); if (y2) y2 = Math.max(tlo, Math.min(thi, y2));
      }
      // a handful of BC entries carry a positive year in the timeline sidecar; the entry's own date text
      // says BC, so draw it there (display only — the data is not edited) and report it in the console.
      if (!lanesMode && span && y > 0 && span[0] < 0 && Math.abs(y + span[0]) < 1) { fixed.push(e.id); y = span[0]; }
      if (!lanesMode && span && !y2) y2 = span[1];
      if (y2 && y2 - y < 1) y2 = null;
      const cat = e ? e.catId : lane.id;
      items.push({id: e ? e.id : null, e, label: e ? e.label : ev.l, date: e ? shortDate(e.date) : '', fullDate: e ? e.date : String(ev.y),
        y, y2, cat, color: e ? e.accent : lane.accent, region: lanesMode ? lane.id : ((e && regionOf[e.id]) || 'Unplaced')});
    }));
    if (lanesMode) {
      LANECOL = {}; const laneLabel = {};
      MOD.timeline.forEach(l => { LANECOL[l.id] = l.accent || '#8a8060'; laneLabel[l.id] = laneName(l); });
      RL.laneLabel = laneLabel;
      const missing = allEntries().filter(e => !inTimeline.has(e.id)).map(e => e.id);
      RL.report.timeline = {mode: 'lanes', items: items.length, ids: [...new Set(items.map(i => i.id))], lanes: MOD.timeline.map(l => l.id),
        repeatsDropped: repeats, entriesWithoutTimelineEvent: missing};
    } else { LANECOL = {}; RL.laneLabel = null; }
    if (fixed.length) console.warn('[regional timeline] BC entries stored with a positive year in the timeline data, drawn at their BC date:', fixed.join(', '));
    const unplaced = lanesMode ? [] : items.filter(i => i.region === 'Unplaced');
    if (unplaced.length) console.warn('[regional timeline] entries with no region in the overview:', unplaced.map(i => i.id).join(', '));

    let lo = Math.min(MOD.period.start, ...items.map(i => i.y)), hi = Math.max(MOD.period.end, ...items.map(i => i.y2 || i.y));
    const pad = (hi - lo) * .02; lo -= pad; hi += pad;
    const X0 = LW + 14, X1 = W - 16;
    const xOf = y => X0 + (y - lo) / (hi - lo) * (X1 - X0);

    // measure + pack each lane
    const names = lanesMode ? MOD.timeline.map(l => l.id) : regionOrder(); if (unplaced.length) names.push('Unplaced');
    const ROW = 25, TOP = 26, PADV = 10;
    let cur = TOP;
    const lanes = names.map(name => {
      const its = items.filter(i => i.region === name);
      its.forEach(it => {
        it.label2 = clip(it.label, 44);
        const lw = tw(it.label2, LBL_FONT), dw = it.date ? tw(it.date, DATE_FONT) + 8 : 0;
        it.x = xOf(it.y);
        const x2 = it.y2 ? Math.max(xOf(it.y2), it.x + 16) : it.x;
        const inside = it.y2 && (x2 - it.x) >= lw + 16;
        const tot = lw + (it.y2 ? 0 : dw) + 8;
        it.inside = inside; it.xe = x2; it.lw = lw; it.dw = dw;
        let right = x2 + (it.y2 ? 6 : 10);
        it.flip = !inside && right + tot > W - 8;
        if (inside) { it.x0 = it.x - 8; it.x1 = x2 + 8; }
        else if (it.flip) { it.x0 = it.x - 10 - tot; it.x1 = x2 + 8; }
        else { it.x0 = it.x - 8; it.x1 = right + tot; }
      });
      const rows = its.length ? pack(its, 8) : 0;
      const label = RL.laneLabel ? RL.laneLabel[name] : name;
      const h = Math.max(its.length ? rows * ROW + PADV * 2 + 4 : 44, nameH(label));
      const lane = {name, label, top: cur, h, its, n: its.length};
      cur += h;
      return lane;
    });
    const H = cur + 26;

    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('preserveAspectRatio', 'xMinYMin meet');
    svg.removeAttribute('width'); svg.removeAttribute('height');
    svg.setAttribute('class', 'rl-svg'); svg.innerHTML = '';
    laneBackdrop(svg, lanes, W, LW, TOP, cur, xOf, lo, hi);
    if (MOD.period.start <= 476 && 476 <= MOD.period.end) el('line', {x1: xOf(476), y1: TOP, x2: xOf(476), y2: cur, stroke: '#B22222', 'stroke-opacity': .3}, svg);

    lanes.forEach((lane, li) => {
      if (!lane.its.length) { const t = el('text', {x: X0, y: lane.top + 26, class: 'rl-lane-empty'}, svg); t.textContent = 'No entry placed in this region for this period (a gap in the sources, not in history).'; return; }
      const halo = REGCOL[lane.name] ? '#fbf8f1' : '#fbf8f1';
      lane.its.forEach(it => {
        const cy = lane.top + PADV + it.row * ROW + ROW / 2 + 1;
        const g = el('g', {class: 'rl-item', 'data-cat': it.cat, 'data-id': it.id || ''}, svg);
        g.style.setProperty('--c', it.color);
        el('rect', {x: it.x0, y: cy - ROW / 2 + 1, width: it.x1 - it.x0, height: ROW - 2, fill: 'transparent'}, g);
        let tx, anchor = 'start';
        if (it.y2) {
          el('rect', {x: it.x, y: cy - 8, width: it.xe - it.x, height: 16, rx: 8, class: 'rl-span', fill: it.color, 'fill-opacity': .16, stroke: it.color}, g);
          if (it.inside) {
            const t = el('text', {x: it.x + 9, y: cy + 3.8, class: 'rl-in'}, g); t.textContent = it.label2;
          }
          tx = it.flip ? it.x - 8 : it.xe + 8;
        } else {
          el('circle', {cx: it.x, cy, r: 6, class: 'rl-ring', stroke: it.color}, g);
          tx = it.flip ? it.x - 11 : it.x + 11;
        }
        if (!it.inside) {
          if (it.flip) anchor = 'end';
          const t = el('text', {x: tx, y: cy + 4, class: 'rl-lbl', 'text-anchor': anchor, stroke: halo}, g);
          t.textContent = it.label2;
          if (it.date && !it.y2) {
            const d = el('text', {x: it.flip ? tx - it.lw - 6 : tx + it.lw + 6, y: cy + 4, class: 'rl-date', 'text-anchor': anchor, stroke: halo}, g);
            d.textContent = '· ' + it.date;
          }
        }
        const reg = it.region === 'Unplaced' ? '' : ' · ' + (RL.laneLabel ? RL.laneLabel[it.region] : it.region);
        const catLabel = (MOD.categories.find(c => c.id === it.cat) || {}).label || '';
        g.addEventListener('mouseenter', ev => showTip(`${it.label} — ${it.fullDate}${reg} · ${catLabel}`, ev));
        g.addEventListener('mousemove', ev => showTip(`${it.label} — ${it.fullDate}${reg} · ${catLabel}`, ev));
        g.addEventListener('mouseleave', hideTip);
        if (it.e) g.addEventListener('click', () => { hideTip(); openModal(it.e, it.e.accent); });
      });
    });
    applyCatFilter();
  };

  // ── NEXUS ──────────────────────────────────────────────────────────────────
  RL.buildNexus = function () {
    const stage = $('nx-stage'), svg = $('nx-svg');
    const lanesMode = RL.mode() === 'lanes';
    svg.innerHTML = ''; svg.setAttribute('class', 'rl-svg' + (lanesMode ? ' rl-lanes' : ''));
    const regionOf = lanesMode ? {} : regionMap();
    const catLabelOf = id => ((MOD.categories.find(c => c.id === id) || {}).label || id);
    const nodes = NEXUS_DATA.nodes.map(n => ({...n}));
    const edges = NEXUS_DATA.edges;
    const nodeById = Object.fromEntries(nodes.map(n => [n.id, n]));
    const connected = new Set(); edges.forEach(([a, b]) => { connected.add(a); connected.add(b); });
    const degree = {}; nodes.forEach(n => { degree[n.id] = 0; });
    edges.forEach(([a, b]) => { if (degree[a] != null) degree[a]++; if (degree[b] != null) degree[b]++; });
    const hubRank = {}; nodes.slice().sort((a, b) => degree[b.id] - degree[a.id]).slice(0, 3).forEach((n, i) => { hubRank[n.id] = i + 1; });

    nodes.forEach(n => {
      n.orphan = !connected.has(n.id) && !n.external;
      n.region = n.external ? 'External forces' : lanesMode ? catLabelOf(n.lane) : (regionOf[n.id] || 'Unplaced');
      n.color = n.external ? '#8a8060' : (() => { const c = MOD.categories.find(c => c.id === n.lane); return c ? catAccent(c) : '#888'; })();
    });
    const unplaced = lanesMode ? [] : nodes.filter(n => n.region === 'Unplaced');
    if (unplaced.length) console.warn('[regional nexus] nodes with no region in the overview:', unplaced.map(n => n.id).join(', '));

    const W = Math.max(1000, (stage.clientWidth || 1000) - 2), LW = 128, LABEL_RESERVE = 250;
    const yrs = nodes.map(n => n.year);
    let lo = Math.min(...yrs), hi = Math.max(...yrs); const pad = Math.max(1, (hi - lo) * .02); lo -= pad; hi += pad;
    const X0 = LW + 16, X1 = W - LABEL_RESERVE;
    const xOf = y => X0 + (y - lo) / (hi - lo) * (X1 - X0);

    // lanes mode: the category lanes the Nexus has always had, each in its own category colour
    LANECOL = {};
    if (lanesMode) MOD.categories.forEach(c => { LANECOL[catLabelOf(c.id)] = catAccent(c); });
    const names = ['External forces', ...(lanesMode ? MOD.categories.map(c => catLabelOf(c.id)) : regionOrder()), 'Unplaced'].filter(nm => nodes.some(n => n.region === nm));
    const ROW = 29, TOP = 26, PADV = 10;
    let cur = TOP;
    const lanes = names.map(name => {
      const its = nodes.filter(n => n.region === name).sort((a, b) => a.year - b.year);
      its.forEach(n => {
        n.label2 = clip(n.label, 36);
        n.lw = tw(n.label2, LBL_FONT); n.yrTxt = nxYear(n.year); n.dw = tw(n.yrTxt, DATE_FONT) + 8;
        n.cx = xOf(n.year);
        n.x0 = n.cx - 9; n.x1 = n.cx + 12 + n.lw + n.dw;
      });
      const rows = pack(its, 6);
      const h = Math.max(rows * ROW + PADV * 2 + 4, nameH(name));
      const lane = {name, top: cur, h, its, n: its.filter(n => !n.external).length};
      if (name === 'External forces') lane.n = its.length;
      its.forEach(n => { n.cy = lane.top + PADV + n.row * ROW + ROW / 2 + 1; });
      cur += h; return lane;
    });
    const H = cur + 28;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.classList.remove('focus', 'rl-hover');
    laneBackdrop(svg, lanes, W, LW, TOP, cur, xOf, lo, hi);
    // 'External forces' lane count reads as forces, not entries
    svg.querySelectorAll('.rl-lane-sub').forEach((t, i) => { if (lanes[i].name === 'External forces') t.textContent = lanes[i].n + ' named forces'; });

    // arrowheads, one per category colour + hubs
    const defs = el('defs', {}, svg);
    const marker = (id, color) => { const m = el('marker', {id, markerWidth: 7, markerHeight: 7, refX: 6.5, refY: 3.5, orient: 'auto', markerUnits: 'userSpaceOnUse'}, defs); el('path', {d: 'M0,0.5 L7,3.5 L0,6.5 Z', fill: color}, m); };
    const mcols = new Set(nodes.map(n => n.color)); mcols.forEach(c => marker('rlm-' + c.slice(1), c));
    [1, 2, 3].forEach(r => marker('rlm-hub' + r, HUBCOL[r]));

    const edgeGroup = el('g', {}, svg), edgeEls = [];
    edges.forEach(([a, b, tier, why]) => {
      const na = nodeById[a], nb = nodeById[b]; if (!na || !nb) return;
      const hubs = [hubRank[a], hubRank[b]].filter(Boolean), hub = hubs.length ? Math.min(...hubs) : 0;
      const x1 = na.cx + 8, y1 = na.cy, x2 = nb.cx - 9, y2 = nb.cy;
      const col = hub ? HUBCOL[hub] : na.color;
      const dx = Math.max(26, Math.min(190, Math.max(Math.abs(x2 - x1) * .5, Math.abs(y2 - y1) * .3)));
      const d = `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
      const p = el('path', {d,
        class: 'rl-edge ' + (tier === 'strong' ? 'strong' : 'loose') + (hub ? ' hub' : ''), stroke: col,
        'marker-end': `url(#${hub ? 'rlm-hub' + hub : 'rlm-' + na.color.slice(1)})`,
        'data-x': na.region === nb.region ? 0 : 1, 'data-ca': na.lane, 'data-cb': nb.lane}, edgeGroup);
      const t = el('title', {}, p); t.textContent = `${na.label} → ${nb.label}: ${why}`;
      edgeEls.push({a, b, path: p});
    });

    const nodeGroup = el('g', {}, svg), nodeEls = {};
    lanes.forEach(lane => lane.its.forEach(n => {
      const g = el('g', {class: 'rl-item' + (n.external ? ' ext' : '') + (n.orphan ? ' orphan' : ''), 'data-cat': n.lane, 'data-id': n.id}, nodeGroup);
      el('rect', {x: n.x0, y: n.cy - ROW / 2 + 1, width: n.x1 - n.x0, height: ROW - 2, fill: 'transparent'}, g);
      if (hubRank[n.id]) el('circle', {cx: n.cx, cy: n.cy, r: 10.5, class: 'rl-hubring', stroke: HUBCOL[hubRank[n.id]]}, g);
      el('circle', {cx: n.cx, cy: n.cy, r: 6, class: 'rl-ring', stroke: n.color}, g);
      const t = el('text', {x: n.cx + 13, y: n.cy + 4, class: 'rl-lbl', stroke: '#fbf8f1'}, g); t.textContent = n.label2;
      const d = el('text', {x: n.cx + 13 + n.lw + 6, y: n.cy + 4, class: 'rl-date', stroke: '#fbf8f1'}, g); d.textContent = '· ' + n.yrTxt;
      g.addEventListener('click', ev => { ev.stopPropagation(); hover(null); showNexusNode(n.id); svg.classList.add('focus'); });
      g.addEventListener('mouseenter', () => hover(n.id));
      g.addEventListener('mouseleave', () => hover(null));
      nodeEls[n.id] = g;
    }));

    // hover = a quick look at one node's links without opening the popup
    function hover(id) {
      const popupOpen = $('nx-popup').classList.contains('open');
      if (popupOpen) return;                       // a selected node keeps its own highlight
      Object.values(nodeEls).forEach(g => g.classList.remove('dim', 'hi'));
      edgeEls.forEach(e => e.path.classList.remove('on'));
      svg.classList.remove('rl-hover');
      if (!id) return;
      const touched = new Set([id]);
      edgeEls.forEach(e => { if (e.a === id || e.b === id) { e.path.classList.add('on'); touched.add(e.a); touched.add(e.b); } });
      Object.entries(nodeEls).forEach(([nid, g]) => { if (!touched.has(nid)) g.classList.add('dim'); });
      nodeEls[id].classList.add('hi');
      svg.classList.add('rl-hover');
    }

    // popup compatibility: showNexusNode() reads NX.LANES/laneIndex by *category* lane
    const LANES = [{id: 'external', label: 'External forces', color: '#8a8060'},
      ...MOD.categories.map(c => ({id: c.id, label: c.label, color: catAccent(c)}))];
    if (lanesMode) RL.report.nexus = {mode: 'lanes', nodes: nodes.map(n => n.id), edges: edges.length};
    NX = {LANES, laneIndex: Object.fromEntries(LANES.map((l, i) => [l.id, i])), nodeById, edges, edgeEls, nodeEls, hubRank};

    const area = $('nexus-area');
    area.onclick = e => { if (e.target.closest('.rl-item') || e.target.closest('.rl-bar')) return; closeNexusPopup(); };
    $('nx-popup-close').onclick = closeNexusPopup;
    applyCatFilter();
  };

  let _rz;
  window.addEventListener('resize', () => {
    clearTimeout(_rz);
    _rz = setTimeout(() => {
      if (!MOD || !RL.active()) return;
      if (currentView === 'timeline') buildTimeline();
      else if (currentView === 'nexus') { buildNexus(); NEXUS_BUILT_FOR = MOD.id; }
    }, 200);
  });
})();
