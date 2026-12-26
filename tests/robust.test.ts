import 'fake-indexeddb/auto';
import { expect, it } from 'vitest';
import { importer } from '../src/data/kopi';
import { laesSvar } from '../src/logik/claude';

// Fast frø, så en fejl kan gentages.
let froe = 7;
const r = (n: number) => (froe = (froe * 48271) % 2147483647) % n;
const vrøvl = (dybde: number): unknown => {
  const v = [null, true, -1, 1e308, '', '<script>alert(1)</script>', 'javascript:alert(1)', 'gin', 'x'.repeat(5000), [], {}][r(11)];
  if (dybde === 0 || r(3) === 0) return v;
  if (r(2)) return Array.from({ length: r(4) }, () => vrøvl(dybde - 1));
  const noegler = ['navn', 'ingredienser', 'trin', 'kilde', 'maengde', 'enhed', 'metode', 'glas', 'type', '__proto__', 'constructor'];
  return Object.fromEntries(Array.from({ length: 6 }, () => [noegler[r(noegler.length)], vrøvl(dybde - 1)]));
};

it('import fra Claude kaster aldrig, uanset hvad der sættes ind', () => {
  for (let i = 0; i < 3000; i++) {
    const t = JSON.stringify({ format: 'cocktailskolen-opskrift', version: 1, opskrifter: [vrøvl(3), vrøvl(2)] });
    for (const x of [t, t.slice(0, r(t.length)), 'tekst ' + t + ' }{ ```']) expect(laesSvar(x)).toHaveProperty('ok');
  }
  expect(({} as Record<string, unknown>).navn).toBeUndefined();
});

it('en ødelagt sikkerhedskopi kaster aldrig', async () => {
  for (let i = 0; i < 300; i++) {
    const t = JSON.stringify({ format: 'cocktailskolen-data', version: 1, data: { skab: vrøvl(2), logbog: { a: vrøvl(3) }, opskrifter: { b: vrøvl(3) }, indstillinger: vrøvl(2), fotos: vrøvl(1) } });
    expect(await importer(t)).toHaveProperty('ok');
    expect(await importer(t.slice(0, r(t.length)))).toHaveProperty('ok');
  }
});
