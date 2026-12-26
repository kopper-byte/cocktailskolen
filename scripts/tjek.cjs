// Prøver den byggede app i Chromium: bredder, trykflader, offline, opdatering og gemte data.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const UD = process.argv[2];
const typer = { html: 'text/html', js: 'text/javascript', css: 'text/css', png: 'image/png', webmanifest: 'application/manifest+json', woff2: 'font/woff2', txt: 'text/plain; charset=utf-8' };
const hoveder = Object.fromEntries(fs.readFileSync('dist/_headers', 'utf8').split('\n').filter((l) => /^\s+\S/.test(l)).map((l) => { const [k, ...v] = l.trim().split(': '); return [k, v.join(': ')]; }));
let nySw = false;
const server = http.createServer((q, s) => {
  const f = 'dist' + (q.url.split('?')[0] === '/' ? '/index.html' : q.url.split('?')[0]);
  if (!fs.existsSync(f)) return s.writeHead(404).end();
  let d = fs.readFileSync(f);
  if (nySw && f.endsWith('sw.js')) d = d.toString().replace(/'cocktailskolen-' \+ "/, `'cocktailskolen-' + "ny`);
  s.writeHead(200, { ...hoveder, 'Content-Type': typer[f.split('.').pop()] }).end(d);
});
let fejl = 0;
const ok = (b, t) => { if (!b) fejl++; console.log(b ? 'ok  ' : 'FEJL', t); };
(async () => {
  await new Promise((r) => server.listen(4180, r));
  const U = 'http://localhost:4180/';
  const b = await chromium.launch();
  const ruter = ['skole', 'opskrifter', 'barskab', 'vaerktoej', 'vaerktoej/ordbog', 'logbog', 'barskab/indkoeb', 'barskab/start', 'barskab/plan', 'barskab/mette', 'smag', 'shots', 'kander', 'claude/spoerg?oenske=skab&stil=mild', 'claude/spoerg', 'claude/spoerg?o=daiquiri', 'claude/hent', 'egen/ny', 'egen/ny?af=whiskey-sour', 'vaerktoej/ret', 'vaerktoej/beregner', 'logbog/ny', 'opskrifter/hvidvinsspritz', 'opskrifter/hvidvinsspritz/lav', ...['hugo-spritz', 'limoncello-spritz', 'mild-mojito'].flatMap((d) => [`opskrifter/${d}`, `opskrifter/${d}?v=alkoholfri`, `opskrifter/${d}/lav`]), ...[1,2,3,4,5,6,7,8].flatMap((m) => [`skole/proeve/${m}`, ...[1,2,3].map((l) => `skole/${m}.${l}`)])];
  for (const o of ['daiquiri','whiskey-sour','margarita','sidecar','espresso-martini','old-fashioned','manhattan','dry-martini','negroni','john-collins','mojito','aperol-spritz','gin-tonic'])
    for (const v of ['iba', 'skole', 'alkoholfri']) ruter.push(`opskrifter/${o}?v=${v}&n=12`);
  await Promise.all([360, 412].map(async (w) => {
    const c = await b.newContext({ viewport: { width: w, height: 780 }, serviceWorkers: 'block' });
    const p = await c.newPage();
    const log = []; p.on('console', (m) => m.type() === 'error' && !m.text().includes('Offline-delen') && log.push(m.text())); p.on('pageerror', (e) => log.push(String(e)));
    await p.goto(U);
    const maal = async (navn) => {
      const r = await p.evaluate(() => ({
        bred: document.documentElement.scrollWidth > innerWidth,
        smaa: [...document.querySelectorAll('button:not(.ord),a,input:not([type=checkbox]):not(.kun-laeser),select')].map((e) => [e.textContent || e.ariaLabel, e.getBoundingClientRect()]).filter(([, q]) => q.width && (q.height < 47.5 || q.width < 47.5)).map(([t]) => t),
        klip: [...document.querySelectorAll('.bund span,.kontakt button')].filter((e) => e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map((e) => e.textContent),
      }));
      if (r.bred || r.smaa.length || r.klip.length) ok(false, `${w} ${navn} ${JSON.stringify(r)}`);
    };
    let trin = 0;
    for (const r of ruter) {
      await p.evaluate((h) => { location.hash = '#/' + h; }, r); await p.waitForTimeout(25); await maal(r);
      if (r.includes('?v=')) {
        await p.evaluate((h) => { location.hash = '#/' + h; }, r.replace('?', '/lav?')); await p.waitForTimeout(25);
        for (;;) { await maal(r + ' lav'); trin++; const n = p.locator('footer button.knap:not(.sekundaer)'); if (!(await n.count())) break; await n.click(); }
      }
    }
    ok(log.length === 0, `${w} px: ${ruter.length} sider og ${trin} trin uden konsolfejl ${log.slice(0, 3)}`);
    await c.close();
  }));

  const timer = (async () => {
    const c = await b.newContext({ serviceWorkers: 'block' }); const p = await c.newPage();
    await c.grantPermissions(['screen-wake-lock']).catch(() => {});
    await p.goto(U + '#/opskrifter/negroni/lav?v=iba&n=1'); await p.waitForTimeout(200);
    console.log('info skærmlås:', await p.locator('.trin p').last().textContent());
    for (let i = 0; i < 3; i++) await p.locator('footer .knap').last().click();
    const t0 = Date.now(); await p.getByRole('button', { name: /sekunder/ }).click();
    await p.locator('.ur', { hasText: 'Færdig' }).waitFor({ timeout: 25000 }); const s = (Date.now() - t0) / 1000;
    ok(Math.abs(s - 20) < 1, `timeren tog ${s.toFixed(1)} s af 20`);
  })();
  await new Promise((r) => setTimeout(r, 1000));
  const c = await b.newContext({ viewport: { width: 412, height: 860 } });
  const p = await c.newPage();
  await p.goto(U + '#/vaerktoej');
  await p.evaluate(() => navigator.serviceWorker.ready.then(() => true)); await p.waitForTimeout(300); await p.emulateMedia({ colorScheme: 'dark' });
  await p.goto(U + '#/opskrifter'); await p.getByRole('button', { name: 'Vælg Negroni til indkøb' }).click(); await p.waitForTimeout(200);
  await c.setOffline(true); server.closeAllConnections();
  await new Promise((r) => server.close(r));
  await p.goto(U + '#/opskrifter/mojito'); await p.reload();
  ok(await p.getByRole('heading', { name: 'Mojito' }).isVisible(), 'åbner uden net og med serveren slukket');
  ok((await p.evaluate(() => document.documentElement.dataset.tema)) === 'moerkt', 'temaet følger telefonen');
  await c.setOffline(false); nySw = true; await new Promise((r) => server.listen(4180, r));
  await p.goto(U + '#/opskrifter'); await p.reload();
  await p.getByRole('button', { name: 'Opdatér' }).waitFor({ timeout: 10000 });
  await p.waitForTimeout(200); const ny = p.waitForEvent('load'); await p.getByRole('button', { name: 'Opdatér' }).click(); await ny; await p.waitForTimeout(400);
  ok((await p.evaluate(async () => (await caches.keys()).join())).includes('ny') && (await p.evaluate(async () => (await caches.keys()).length)) === 1, 'ny version tager over, og den gamle ryddes');
  ok(await p.getByRole('link', { name: /1 drink valgt/ }).isVisible(), 'data overlever opdateringen');
  // Skolen: ordbog, quiz, prøve og gemt fremskridt
  await p.goto(U + '#/skole/2.1'); await p.locator('.ord').first().click();
  ok(await p.locator('dialog[open]').waitFor({ timeout: 3000 }).then(() => true, () => false), 'ordbogen åbner fra lektionen'); await p.locator('dialog .knap').click();
  const quiz = async (n) => { for (let i = 0; i < n; i++) { await p.locator('button.svar').first().click(); if (i === 0) await p.locator('.quiz').screenshot({ path: `${UD}/quiz.png` }); await p.locator('.quiz .knap').click(); } };
  await quiz(3); await p.goto(U + '#/skole/proeve/2'); await p.locator('.tjekliste input').nth(1).check(); await quiz(5); await p.waitForTimeout(200);
  await p.goto(U + '#/skole'); await p.reload();
  await p.getByRole('heading', { name: 'Skole', exact: true }).waitFor(); const tekst = await p.locator('main').textContent();
  ok(/Quiz: 1 af 3/.test(tekst) && /Tjekliste: 1 af 5/.test(tekst), 'fremskridt overlever genstart');
  const cdp = await c.newCDPSession(p);
  const { errors } = await cdp.send('Page.getAppManifest'); const inst = await cdp.send('Page.getInstallabilityErrors');
  ok(!errors.length && !inst.installabilityErrors.filter((e) => e.errorId !== 'in-incognito').length, 'manifest og installation: ' + JSON.stringify(inst.installabilityErrors));

  for (const [tema, liste] of [['light', ['skole', 'skole/5.2', 'skole/8.3']], ['dark', ['skole/4.2', 'skole/proeve/8']]]) {
    const c2 = await b.newContext({ viewport: { width: 360, height: 780 }, colorScheme: tema, serviceWorkers: 'block' }); const q = await c2.newPage(); await q.goto(U);
    for (const [i, r] of liste.entries()) {
      await q.evaluate((h) => { location.hash = '#/' + h; }, r); await q.waitForTimeout(100);
      if (r.includes('lav')) for (let k = 0; k < 3; k++) await q.locator('footer .knap').last().click();
      await q.screenshot({ path: `${UD}/${tema}${i}.png`, fullPage: true });
    }
  }
  await timer;
  await b.close(); server.close(); console.log(fejl ? `${fejl} fejl` : 'alt ok'); process.exit(fejl ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
