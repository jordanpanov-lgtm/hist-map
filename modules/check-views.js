'use strict';
/*
 * Regression check for the Timeline and Nexus views — nothing may be lost when a folio moves to the new style.
 *
 *   node modules/check-views.js                      checks the folios listed in NEW_VIEW_FOLIOS (config/registry.js)
 *   node modules/check-views.js id1 id2 ...          checks the named folios
 *   node modules/check-views.js --all                checks every folio (about 15 minutes)
 *   --snapshot FILE    write each folio's classic-view signature to FILE   (run this on the code BEFORE a change)
 *   --compare FILE     compare each folio's signature with a snapshot       (run on the code AFTER the change)
 *   --report FILE      write the full findings as JSON (default modules/_views_report.json is NOT written unless given)
 *
 * Needs Playwright with Chromium (`npm i -g playwright && npx playwright install chromium`); not a dependency of the
 * site itself. It serves the repo on a free local port and blocks every outside request.
 *
 * What it proves, per folio:
 *  1. Classic Timeline draws one mark per Timeline event; classic Nexus draws every node and link; every node's popup
 *     text is recorded (hash). This is the baseline (a "signature").
 *  2. For a folio drawn in the new style (opted in, or special-topic): the new Nexus has the same nodes, the same
 *     number of links and identical popup text for every node; the new Timeline has exactly one ring/bar for every
 *     (lane, entry) pair of the folio's own Timeline data (an entry repeated in one lane is drawn once, one listed
 *     in two lanes stays in both); every ring/bar opens the right entry; the page logs no errors.
 *  3. Entries that have NO Timeline event (a gap in the folio's data, so they are not on the classic Timeline either)
 *     are listed, so none can disappear unnoticed. Fixing them is a separate step.
 *  4. With --compare: a folio that is not opted in must give exactly the same signature as before the change.
 * Exit code 1 if any check fails.
 */
const fs = require('fs'), path = require('path'), http = require('http'), crypto = require('crypto'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { try { ({ chromium } = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright')); }
  catch (e2) { console.error('Playwright is not installed: npm i -g playwright && npx playwright install chromium'); process.exit(2); } }

const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf(k); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
const snapshotFile = opt('--snapshot'), compareFile = opt('--compare'), reportFile = opt('--report');
const all = args.includes('--all'); const named = args.filter(a => !a.startsWith('--'));

const reg = vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'config/registry.js'), 'utf8') + '\n({ MODULES, NEW_VIEW_FOLIOS: typeof NEW_VIEW_FOLIOS === "undefined" ? [] : NEW_VIEW_FOLIOS });', {});
const optedIn = new Set(reg.NEW_VIEW_FOLIOS);
const ids = named.length ? named : all ? reg.MODULES.map(m => m.id) : reg.NEW_VIEW_FOLIOS;
const hash = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
const load = f => JSON.parse(fs.readFileSync(path.join(ROOT, 'modules', f), 'utf8'));

function serve() {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };
  const srv = http.createServer((req, res) => {
    const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0].split('#')[0]));
    if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res);
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}

// everything below runs inside the page
const PAGE = {
  nexus: () => {
    const sel = document.querySelector('#nx-svg .nx-node') ? '#nx-svg .nx-node' : '#nx-svg .rl-item';
    const nodes = [...document.querySelectorAll(sel)].map(g => g.dataset.id);
    const edges = document.querySelectorAll('#nx-svg path.nx-edge-strong, #nx-svg path.nx-edge-loose, #nx-svg path.rl-edge').length;
    const popups = {};
    document.querySelectorAll(sel).forEach(g => {
      g.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      popups[g.dataset.id] = document.getElementById('nx-popup-body').textContent;
    });
    closeNexusPopup();
    return { nodes, edges, popups };
  },
  timelineClassic: () => ({
    marks: document.querySelectorAll('#tl-svg circle').length + document.querySelectorAll('#tl-svg rect[stroke-width="0.8"]').length }),
  timelineNew: async () => {
    const items = [...document.querySelectorAll('#tl-svg .rl-item')];
    const bad = [];
    for (const g of items) {
      g.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      const open = document.getElementById('modal-overlay').classList.contains('open');
      const title = document.getElementById('modal-title').textContent;
      const e = allEntries().find(x => x.id === g.dataset.id);
      if (!e || !open || title.trim() !== e.label.trim()) bad.push(g.dataset.id);
      closeModal();
    }
    return { ids: items.map(g => g.dataset.id), badClicks: bad };
  },
};

(async () => {
  const srv = await serve(), port = srv.address().port;
  const browser = await chromium.launch();
  const snap = compareFile ? JSON.parse(fs.readFileSync(compareFile, 'utf8')) : null;
  const out = {}, fails = [];
  const fail = (id, msg) => { fails.push(`${id}: ${msg}`); };
  for (const id of ids) {
    const m = reg.MODULES.find(x => x.id === id);
    if (!m) { fail(id, 'not in the registry'); continue; }
    const folio = load(path.basename(m.file)), nexus = load(path.basename(m.file).replace(/\.json$/, '.nexus.json'));
    const entries = folio.categories.flatMap(c => c.entries.map(e => ({ ...e, cat: c.id })));
    const pairs = new Set(); let events = 0;
    folio.timeline.forEach(l => l.events.forEach(ev => { events++; pairs.add(l.id + '|' + ev.entryId); }));
    const inTl = new Set(folio.timeline.flatMap(l => l.events.map(ev => ev.entryId)));
    const missing = entries.filter(e => !inTl.has(e.id)).map(e => e.id);
    const page = await browser.newPage({ viewport: { width: 1500, height: 900 } });
    const errs = [];
    page.on('pageerror', e => errs.push(e.message));
    await page.route('**/*', r => new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort());
    await page.goto(`http://127.0.0.1:${port}/index.html#${id}/timeline`);
    await page.waitForFunction(i => typeof MOD !== 'undefined' && MOD && MOD.id === i && NEXUS_DATA, id, { timeout: 20000 });
    await page.waitForTimeout(250);
    const r = { optedIn: optedIn.has(id), entries: entries.length, events, pairs: pairs.size, entriesWithoutTimelineEvent: missing };
    const special = await page.evaluate(() => RL.available());
    r.special = special;
    const sig = {};
    try {
      // the folio's DEFAULT drawing (new style if opted in or special-topic, else the original)
      await page.evaluate(() => setView('nexus')); await page.waitForTimeout(200);
      const defNx = await page.evaluate(PAGE.nexus);
      await page.evaluate(() => setView('timeline')); await page.waitForTimeout(300);
      let defTl;
      if (r.optedIn || special) defTl = await page.evaluate(PAGE.timelineNew);
      else defTl = await page.evaluate(PAGE.timelineClassic);
      r.default = { nodes: defNx.nodes.length, edges: defNx.edges, timeline: defTl.ids ? defTl.ids.length : defTl.marks };
      if (r.optedIn) {
        // 1. classic baseline for the same folio
        await page.evaluate(() => RL.setClassic(true)); await page.waitForTimeout(300);
        await page.evaluate(() => setView('timeline')); await page.waitForTimeout(300);
        const clTl = await page.evaluate(PAGE.timelineClassic);
        await page.evaluate(() => setView('nexus')); await page.waitForTimeout(300);
        const clNx = await page.evaluate(PAGE.nexus);
        sig.timeline = clTl.marks; sig.nodes = clNx.nodes.slice().sort(); sig.edges = clNx.edges;
        sig.popups = Object.fromEntries(Object.entries(clNx.popups).map(([k, v]) => [k, hash(v)]));
        if (clTl.marks !== events) fail(id, `classic Timeline draws ${clTl.marks} marks for ${events} events`);
        // 2. new style must carry everything the classic one has
        const a = defNx.nodes.slice().sort().join(), b = sig.nodes.join();
        if (a !== b) fail(id, 'Nexus nodes differ between classic and new style');
        if (defNx.edges !== clNx.edges) fail(id, `Nexus links: classic ${clNx.edges}, new ${defNx.edges}`);
        const pdiff = Object.keys(clNx.popups).filter(k => defNx.popups[k] !== clNx.popups[k]);
        if (pdiff.length) fail(id, `popup text differs for ${pdiff.length} node(s): ${pdiff.slice(0, 5).join(', ')}`);
        const nodeIds = new Set(nexus.nodes.map(n => n.id));
        if (defNx.nodes.length !== nexus.nodes.length || defNx.edges !== nexus.edges.length) fail(id, 'Nexus does not show every node and link of its data file');
        r.nexusNodes = nexus.nodes.length;
      } else {
        const nx = defNx;
        sig.nodes = nx.nodes.slice().sort(); sig.edges = nx.edges;
        sig.popups = Object.fromEntries(Object.entries(nx.popups).map(([k, v]) => [k, hash(v)]));
        if (special) sig.timelineIds = defTl.ids.slice().sort(); else sig.timeline = defTl.marks;
      }
      if (r.optedIn || special) {
        const got = new Set(defTl.ids);
        const wantIds = new Set(folio.timeline.flatMap(l => l.events.map(ev => ev.entryId)));
        if (r.optedIn) {
          if (defTl.ids.length !== pairs.size) fail(id, `new Timeline draws ${defTl.ids.length} items for ${pairs.size} (lane, entry) pairs`);
          for (const w of wantIds) if (!got.has(w)) fail(id, `entry ${w} is on the classic Timeline but not the new one`);
        }
        if (defTl.badClicks.length) fail(id, `${defTl.badClicks.length} Timeline item(s) do not open their own entry: ${defTl.badClicks.slice(0, 5).join(', ')}`);
      }
      // the original code path must still work and be unchanged when classic is on or the folio is not opted in
      if (errs.length) fail(id, 'page errors: ' + errs.slice(0, 3).join(' | '));
    } catch (e) { fail(id, 'check crashed: ' + e.message); }
    r.signature = sig;
    // compare with snapshot (not opted-in and special-topic folios must be unchanged; opted-in folios: classic signature must match)
    if (snap) {
      const before = snap[id] && snap[id].signature;
      if (!before) fail(id, 'no snapshot entry to compare with');
      else {
        for (const k of Object.keys(before)) if (JSON.stringify(before[k]) !== JSON.stringify(sig[k])) fail(id, `signature field "${k}" changed since the snapshot`);
      }
    }
    out[id] = r; await page.close();
    process.stdout.write(`${fails.some(f => f.startsWith(id + ':')) ? '✗' : '✓'} ${id}${r.optedIn ? ' (new style)' : r.special ? ' (special-topic)' : ''}  no-timeline-event entries: ${missing.length}\n`);
  }
  await browser.close(); srv.close();
  if (snapshotFile) { fs.writeFileSync(snapshotFile, JSON.stringify(out)); console.log('snapshot written: ' + snapshotFile); }
  if (reportFile) fs.writeFileSync(reportFile, JSON.stringify(out, null, 1));
  const miss = Object.entries(out).filter(([, r]) => r.entriesWithoutTimelineEvent.length);
  console.log(`\n${ids.length} folio(s) checked. Entries with no Timeline event (listed, not lost — not on the classic Timeline either): ` +
    miss.reduce((n, [, r]) => n + r.entriesWithoutTimelineEvent.length, 0) + ' in ' + miss.length + ' folio(s).');
  miss.forEach(([id, r]) => console.log(`  ${id}: ${r.entriesWithoutTimelineEvent.join(', ')}`));
  if (fails.length) { console.log('\nFAILED:\n' + fails.map(f => '  ✗ ' + f).join('\n')); process.exit(1); }
  console.log('\nAll checks passed.');
})();
