import { expect, it } from 'vitest';
import type { EgenOpskrift } from '../src/indhold/egne';
import { mettesDrinks } from '../src/indhold/mette';
import { findOpskrift, opskrifter, standard, udenCitrussaft } from '../src/indhold/opskrifter';
import { findSkabsvare } from '../src/indhold/skab';
import { kraever } from '../src/logik/barskab';
import { planlaeg, type Planlagt } from '../src/logik/plan';

const d = (id: string): Planlagt => ({ id, navn: findOpskrift(id)!.navn, opskrift: findOpskrift(id)! });
const varer = (ids: string[], har: string[] = []) => planlaeg(ids.map(d), new Set(har)).map((k) => k.vare).sort();

it('samler det, der mangler, uden gentagelser', () => {
  expect(varer(['daiquiri', 'mojito'], ['is'])).toEqual(['danskvand', 'lime', 'lys-rom', 'mynte', 'sukker']);
  expect(planlaeg([d('daiquiri'), d('mojito')], new Set()).find((k) => k.vare === 'lime')!.til).toEqual(['Daiquiri', 'Mojito']);
});
it('tom, når intet er valgt, eller alt er i huset', () => {
  expect(planlaeg([], new Set())).toEqual([]);
  expect(varer(['gin-tonic'], ['gin', 'tonic', 'is'])).toEqual([]);
});
it('køber ikke rye, når bourbon alligevel skal købes', () => {
  expect(varer(['manhattan'], ['is'])).toContain('rye');
  const begge = varer(['manhattan', 'whiskey-sour'], ['is']);
  expect(begge).toContain('bourbon');
  expect(begge).not.toContain('rye');
});
it('tager egne opskrifter og ukendte varer med', () => {
  const egen = { id: 'x', navn: 'Havens', ingredienser: [{ navn: 'gin', vare: 'gin', maengde: 50, enhed: 'ml', valgfri: false }, { navn: 'Agurk', maengde: 3, enhed: 'stk', valgfri: false }, { navn: 'salt', vare: 'salt', maengde: 1, enhed: 'stk', valgfri: true }] } as unknown as EgenOpskrift;
  expect(planlaeg([{ id: 'x', navn: 'Havens', egen }], new Set(['is'])).map((k) => [k.vare, k.navn, k.gruppe])).toEqual([['gin', 'Gin', 'flaske'], [undefined, 'Agurk', 'andet']]);
});
it('alle drinks kan planlægges med varer fra barskabet', () => {
  for (const o of opskrifter) for (const v of kraever(o)) expect(findSkabsvare(v), `${o.id}: ${v}`).toBeDefined();
});
it('Mettes forslag findes, og kun Mojito har citrussaft', () => {
  const med = mettesDrinks.filter((m) => { const o = findOpskrift(m.id)!; return !udenCitrussaft(standard(o)); });
  expect(med.map((m) => m.id)).toEqual(['mojito']);
});
