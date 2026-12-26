// Prøver barskab, Claude-import, delt tekst, logbog og sikkerhedskopi i den byggede app.
const http = require('http'), fs = require('fs');
const lager = require('./lager.cjs');
const { chromium } = require('playwright');
const UD = process.argv[2];
const typer = { html: 'text/html', js: 'text/javascript', css: 'text/css', png: 'image/png', webmanifest: 'application/manifest+json', woff2: 'font/woff2', txt: 'text/plain; charset=utf-8' };
const hoveder = Object.fromEntries(fs.readFileSync('dist/_headers', 'utf8').split('\n').filter((l) => /^\s+\S/.test(l)).map((l) => { const [k, ...v] = l.trim().split(': '); return [k, v.join(': ')]; }));
let fejl = 0; const ok = (b, t) => { if (!b) fejl++; console.log(b ? 'ok  ' : 'FEJL', t); };
const server = http.createServer((q, s) => { const f = 'dist' + (q.url.split('?')[0] === '/' ? '/index.html' : q.url.split('?')[0]); if (!fs.existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { ...hoveder, 'Content-Type': typer[f.split('.').pop()] }).end(fs.readFileSync(f)); });
const o = (m) => ({ navn: 'Havens gin', type: 'eget-forslag', kilde: 'https://example.com/a', metode: 'ryst', glas: 'coupe', ingredienser: [{ navn: 'gin', maengde: 50, enhed: 'ml', valgfri: false }, { navn: 'blomme', maengde: 3, enhed: 'stk', valgfri: false }], trin: ['Ryst med is i 12 sekunder.', 'Si op.'], garniture: 'mynte', allergener: [], hvorfor: 'Frisk.', ...m });
const svar = (...x) => 'Her er et bud:\n```json\n' + JSON.stringify({ format: 'cocktailskolen-opskrift', version: 1, opskrifter: x }) + '\n```';
server.listen(4181, async () => {
  const U = 'http://localhost:4181/';
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 360, height: 780 }, acceptDownloads: true, permissions: ['clipboard-read', 'clipboard-write'] });
  const p = await c.newPage(); p.setDefaultTimeout(6000);
  const log = []; p.on('console', (m) => m.type() === 'error' && log.push(m.text())); p.on('pageerror', (e) => log.push(String(e)));
  await p.addInitScript(() => { window.open = (u) => ((window.aabnet = u), null); });
  const gaa = async (h) => { await p.goto(U + '#/' + h); await p.waitForTimeout(120); };
  const main = () => p.locator('main').innerText();
  const klip = (t) => p.evaluate((x) => navigator.clipboard.writeText(x), t);
  const skud = (n) => p.screenshot({ path: `${UD}/${n}.png`, fullPage: true });

  await gaa('barskab');
  for (const n of ['Lys rom', 'Bourbon', 'Gin', 'Angostura bitters', 'Lime', 'Citron', 'Appelsin', 'Mynte', 'Espresso eller stærk kaffe', 'Sukker', 'Danskvand', 'Tonic', 'Salt', 'Isterninger']) await p.getByRole('button', { name: n, exact: true }).click();
  await skud('start'); await p.getByRole('button', { name: 'Gem barskabet' }).click(); await p.waitForTimeout(150);
  ok((await main()).includes('Du kan lave 6 af 13') && (await main()).includes('Køb sød vermouth'), 'hurtig liste giver 6 af 13 og et råd'); await skud('skab');
  const gin = async (v) => { await p.getByRole('button', { name: /^Gin( ·.*)?$/ }).click(); await p.locator('dialog').getByRole('button', { name: v, exact: true }).click(); await p.locator('dialog .knap').click(); await p.waitForTimeout(100); };
  await gin('Næsten tom'); ok((await main()).includes('6 af 13') && (await main()).includes('næsten tom'), 'næsten tom tæller som har');
  await p.getByRole('button', { name: /^Gin( ·.*)?$/ }).click(); await p.locator('dialog').getByRole('button', { name: 'Har ikke' }).click(); ok((await main()).includes('4 af 13'), 'uden gin er der 4');
  await p.locator('dialog').getByRole('button', { name: 'Har', exact: true }).click(); await p.locator('dialog .knap').click(); await gaa('barskab/start'); ok(await p.getByRole('button', { name: 'Gin', exact: true }).getAttribute('aria-pressed') === 'true', 'den hurtige liste kender skabet'); await gaa('barskab');
  await p.getByRole('button', { name: 'Mangler', exact: true }).first().click(); await skud('mangler');
  await p.getByRole('button', { name: 'Læg på liste: Sød vermouth' }).click(); await p.locator('summary', { hasText: 'Flasker' }).click(); await p.getByRole('button', { name: 'Læg på liste: Campari' }).click();
  await gaa('barskab/indkoeb'); await p.getByLabel('Tilføj egen vare').fill('Servietter'); await p.getByRole('button', { name: 'Tilføj' }).click();
  await p.locator('.tjekliste label', { hasText: 'Sød vermouth' }).locator('input').click(); await p.waitForTimeout(100); await skud('indkoeb');
  await gaa('barskab'); await p.getByRole('button', { name: 'Kan laves', exact: true }).click(); const kl = await main();
  ok(kl.includes('7 af 13') && kl.includes('Kan laves med bourbon i stedet for rye whiskey') && kl.includes('Du mangler en flaske: Campari'), 'købt vare er i skabet, og Manhattan kan laves med bourbon'); await skud('kan');

  // Planlæg drinks og Mettes knap
  await gaa('opskrifter'); for (const d of ['Hugo Spritz', 'Negroni', 'Mojito']) await p.getByRole('button', { name: `Vælg ${d} til indkøb` }).click();
  await skud('vaelg'); await p.reload(); await p.getByRole('link', { name: /3 drinks valgt/ }).click(); await p.waitForTimeout(100);
  for (let n = 0; n < 5; n++) await p.getByRole('button', { name: 'Flere Hugo Spritz' }).click();
  let pl = await main(); ok(pl.includes('Du mangler 3 ting') && /Prosecco\s+ca\. 540 ml, 1 flaske på 75 cl/.test(pl) && /Hyldeblomstsaft\s+ca\. 180 ml/.test(pl) && /Lys rom\s+ca\. 45 ml/.test(pl), 'valgte drinks giver en samlet liste med mængder'); await skud('plan');
  await p.getByRole('button', { name: 'Læg det hele på indkøbslisten' }).click(); await gaa('barskab/indkoeb'); pl = await main(); ok(pl.includes('ca. 540 ml') && pl.split('Campari').length === 2, 'mængderne følger med på indkøbslisten uden dubletter'); await skud('indkoeb2');
  await p.goto(U); await p.waitForTimeout(100); ok((await p.locator('nav a').allInnerTexts()).at(-1).trim() === 'Skole' && /opskrifter/i.test((await main()).slice(0, 40)), 'Skole ligger bagerst, og appen åbner på Opskrifter');
  await gaa('barskab/mette'); pl = await main(); ok(pl.includes('Lav en Mild Mojito') && pl.includes('Mangler prosecco og limoncello') || pl.includes('Mangler limoncello og prosecco'), 'Mettes knap følger barskabet'); await skud('mette');
  await gaa('opskrifter'); await p.getByRole('link', { name: 'Mettes knap' }).click(); await p.waitForTimeout(100); ok(/til mette/i.test(await main()), 'Mettes knap ligger også på Opskrifter'); await p.getByRole('link', { name: 'Opskrifter' }).first().click(); await p.waitForTimeout(100); ok(p.url().endsWith('#/opskrifter'), 'og fører tilbage dertil');
  await gaa('opskrifter'); await p.getByRole('link', { name: 'Find en drink efter smag' }).click(); for (const n of ['Frisk', 'Bobler', 'Let', 'Kun det, jeg har']) await p.getByRole('button', { name: n, exact: true }).click();
  let sm = await main(); ok(/det passer/i.test(sm) && /gin & tonic/i.test(sm) && !/du mangler/i.test(sm.replace(/se, hvad du mangler/i, '')), 'smagsvælgeren følger smag, styrke og barskab'); await skud('smag');
  await p.getByRole('link', { name: /Gin & Tonic/i }).click(); await p.waitForTimeout(100); await p.goBack(); await p.waitForTimeout(150); ok(await p.getByRole('button', { name: 'Bobler', exact: true }).getAttribute('aria-pressed') === 'true', 'valget huskes ved tilbage');
  await p.getByRole('button', { name: 'Uden alkohol', exact: true }).click(); await p.getByRole('button', { name: 'Kun det, jeg har', exact: true }).click(); await p.locator('.snor a[href*="v=alkoholfri"]').first().click(); await p.waitForTimeout(100); ok(p.url().includes('v=alkoholfri') && !(await main()).includes('Bekræftet: IBA'), 'uden alkohol åbner den alkoholfri udgave');
  await gaa('opskrifter'); ok(!/B-52|Rød Sangria/i.test(await main()), 'shots og kander fylder ikke i drinklisten'); await p.getByRole('link', { name: 'Kander', exact: true }).click(); await p.getByRole('link', { name: /Hugo-kande/i }).click(); await p.getByRole('link', { name: 'Lav kanden' }).waitFor();
  ok(/1 kande/.test(await main()) && /pr\. glas/i.test(await main()), 'kanden regnes pr. glas'); await p.getByRole('button', { name: 'Flere kander' }).click(); await p.getByText('2 kander').first().waitFor(); ok(/1500 ml/.test(await main()), 'to kander giver dobbelt mål');
  await p.getByRole('link', { name: 'Lav kanden' }).click(); await p.getByRole('button', { name: 'Begynd' }).click(); ok(/I hver af de 2 kander/.test(await main()), 'trinnene gælder hver kande'); await p.getByRole('link', { name: 'Luk' }).click();
  await gaa('opskrifter'); await p.getByRole('link', { name: 'Shots', exact: true }).click(); await p.getByRole('heading', { name: 'Shots' }).waitFor(); ok(/B-52/i.test(await main()), 'shots har deres egen side'); await gaa('opskrifter'); await p.getByLabel('Søg efter en drink').fill('sangria'); ok(/Rød Sangria/i.test(await main()), 'kander kan søges frem'); await p.getByLabel('Søg efter en drink').fill('');
  await gaa('claude/spoerg?oenske=skab&stil=mild'); const mb = await p.getByLabel('Beskeden til Claude').inputValue(); ok(mb.includes('ikke smage syrligt') && !/mette/i.test(mb), 'beskeden har ønsket, men ikke navnet');

  await gaa('claude/spoerg?o=daiquiri'); await p.getByLabel('Må ikke være i').fill('nødder'); await skud('spoerg');
  const claudeLink = p.getByRole('link', { name: 'Kopiér og åbn Claude' }); const adresse = await claudeLink.getAttribute('href'); await claudeLink.click(); await p.waitForTimeout(200);
  const besked = await p.evaluate(() => navigator.clipboard.readText());
  ok(besked.length < 4000 && besked.includes('nødder') && besked.includes('lys rom') && !besked.includes('Fra min logbog'), `beskeden er kopieret (${besked.length} tegn) uden logbog`);
  ok(new URL(adresse).searchParams.get('q') === besked, 'Claude åbnes med samme besked');
  await c.setOffline(true); await p.waitForTimeout(100); ok(await p.getByRole('button', { name: 'Kopiér og åbn Claude' }).isDisabled(), 'knappen er inaktiv uden net'); await c.setOffline(false);
  await p.waitForTimeout(3000); await gaa('opskrifter'); await p.getByText('Har du en opskrift med?').waitFor(); await p.getByRole('button', { name: 'Sæt ind' }).click(); await p.waitForTimeout(200);
  ok((await main()).includes('din egen besked til Claude'), 'kortet vises, og egen besked bliver ikke importeret');
  await klip(svar(o({ navn: '<img src=x onerror=alert(1)>' }), o({ navn: 'Daiquiri' }))); await p.getByRole('button', { name: 'Sæt ind fra udklipsholderen' }).click(); await p.waitForTimeout(200);
  ok((await p.locator('main img').count()) === 0 && (await main()).includes('<img src=x'), 'HTML vises kun som tekst'); await skud('hent');
  const to = p.locator('.forhaand').nth(1);
  ok((await to.getByRole('button', { name: 'Gem som variant' }).count()) === 1 && (await to.getByRole('button', { name: 'Erstat' }).count()) === 0, 'Daiquiri kan ikke overskrives');
  await to.getByRole('button', { name: 'Gem som variant' }).click(); await p.waitForTimeout(100); await p.locator('.forhaand').first().getByRole('button', { name: 'Kassér' }).click();
  await gaa('opskrifter'); await p.reload(); await p.getByText('Daiquiri (variant)').click(); await p.waitForTimeout(100);
  ok((await main()).includes('Fra Claude - ikke bekræftet') && !(await main()).includes('Bekræftet: IBA'), 'importen er mærket og overlever genstart'); await skud('egen');
  await p.getByRole('link', { name: 'Lav drinken' }).click(); await p.getByRole('button', { name: 'Begynd' }).click(); ok(await p.getByRole('button', { name: 'Start 12 sekunder' }).isVisible(), 'lav-tilstand virker for hentede opskrifter');

  // Ret et udkast og gem
  await klip(svar(o())); await gaa('claude/hent'); await p.getByRole('button', { name: 'Sæt ind fra' }).click(); await p.getByRole('button', { name: 'Ret', exact: true }).click(); await p.waitForTimeout(100);
  await p.getByLabel('Mængde').first().fill('42,5'); await skud('ret'); await p.getByRole('button', { name: 'Gem opskriften' }).click(); await p.waitForTimeout(200); ok((await main()).includes('42,5 ml'), 'et udkast kan rettes og gemmes med komma');
  // Afvist udklipsholder
  await c.clearPermissions(); await p.evaluate(() => { navigator.clipboard.readText = () => Promise.reject(new DOMException('nej', 'NotAllowedError')); }); await p.evaluate(() => { location.hash = '#/claude/hent'; }); await p.waitForTimeout(100);
  await p.getByRole('button', { name: 'Sæt ind fra' }).click(); ok(await p.getByLabel('Eller sæt teksten ind her').isVisible(), 'afvist udklipsholder giver et tekstfelt');
  // Delt tekst via service worker
  await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForTimeout(200);
  await p.evaluate((t) => { const f = document.createElement('form'); f.method = 'post'; f.action = '/del'; f.enctype = 'multipart/form-data'; const x = document.createElement('textarea'); x.name = 'text'; x.value = t; f.append(x); document.body.append(f); f.submit(); }, svar(o({ navn: 'Delt drink' })));
  ok(await p.getByRole('heading', { name: 'Delt drink' }).waitFor().then(() => true, () => false), 'delt tekst lander i "Hent fra Claude"');

  // Logbog med foto
  await gaa('logbog/ny?o=daiquiri'); await p.getByRole('button', { name: '4 af 5' }).click(); await p.getByLabel('Smagsnoter').fill('Lidt for sur'); await p.getByLabel(/Næste gang/).fill('bruge 5 ml mere sirup');
  await p.locator('input[type=file]').setInputFiles('dist/ikon2-512.png'); await p.locator('.foto img').waitFor(); await skud('log'); await p.getByRole('button', { name: 'Gem notatet' }).click(); await p.waitForTimeout(200);
  await gaa('opskrifter/daiquiri'); await p.reload(); await p.waitForTimeout(200); ok((await main()).includes('Næste gang vil jeg bruge 5 ml mere sirup'), '"Næste gang" vises på opskriften efter genstart'); await skud('naeste');
  // Samme data i en tom app
  await gaa('vaerktoej'); await skud('vaerktoej'); const t0 = await main(); ok(!/tema|dine data|på telefonen/i.test(t0), 'værktøj har kun værktøjer'); const kopi = await lager.laes(p); fs.writeFileSync(`${UD}/kopi.json`, JSON.stringify(kopi));
  const c2 = await b.newContext({ viewport: { width: 360, height: 780 } }); const q = await c2.newPage(); await q.goto(U); await q.waitForTimeout(200); await lager.skriv(q, kopi);

  await q.goto(U + '#/logbog'); await q.getByText('Lidt for sur').click(); ok(await q.locator('.foto img').waitFor().then(() => true, () => false), 'notat og foto læses rigtigt fra databasen');
  await q.goto(U + '#/barskab'); await q.waitForTimeout(150); ok((await q.locator('main').innerText()).includes('7 af 13'), 'barskabet følger med');
  await gaa('vaerktoej/beregner'); await skud('beregner'); const br = await main(); ok(/cirka 1,6/.test(br) && /cirka 134 ml/.test(br), 'beregneren: 105 ml + 27,5 % = 134 ml og 1,6 genstande');
  await gaa('vaerktoej/ret'); await p.getByRole('button', { name: 'For sur' }).click(); ok((await main()).includes('5 ml sirup'), 'ret min drink giver mål'); await skud('retdrink');
  ok(!log.length, 'ingen konsolfejl ' + log.slice(0, 3));
  await b.close(); console.log(fejl ? `${fejl} fejl` : 'alt ok'); process.exit(fejl ? 1 : 0);
}).on('error', console.error);
process.on('unhandledRejection', (e) => { console.error(String(e).slice(0, 600)); process.exit(1); });
