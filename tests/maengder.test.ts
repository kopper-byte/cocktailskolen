import { expect, it } from 'vitest';
import type { EgenOpskrift } from '../src/indhold/egne';
import { rensIndstillinger } from '../src/data/db';
import { findOpskrift, opskrifter } from '../src/indhold/opskrifter';
import { kraever } from '../src/logik/barskab';
import { maengder } from '../src/logik/maengder';

const v = (id: string, antal: number) => ({ drink: { id, navn: id, opskrift: findOpskrift(id)! }, antal });
const alt = new Set(opskrifter.flatMap(kraever));

it('lægger mængder sammen på tværs af drinks', () => {
  const m = maengder([v('mojito', 4), v('daiquiri', 2)], alt);
  expect(m.get('lys-rom')).toBe('ca. 300 ml'); // 4 × 45 + 2 × 60
  expect(m.get('lime')).toBe('ca. 5 stk.'); // 120 ml saft, 25 ml pr. lime
  expect(m.get('mynte')).toBe('ca. 192 blade (cirka 24 kviste)'); // 4 × 6 kviste × 8
  expect(m.get('danskvand')).toBe('ca. 240 ml');
  expect(m.get('sukker')).toBe('ca. 50 g'); // 4 × 2 tsk + 2 × 2 barskeer à 4 g = 48
});
it('runder flasker op', () => {
  expect(maengder([v('hugo-spritz', 9)], alt).get('prosecco')).toBe('ca. 810 ml, 2 flasker på 75 cl');
  expect(maengder([v('gin-tonic', 2)], alt).get('gin')).toBe('ca. 100 ml');
});
it('regner erstatningen med, når den bruges', () => {
  const m = maengder([v('manhattan', 2)], new Set(['bourbon', 'soed-vermouth', 'angostura', 'is']));
  expect(m.get('bourbon')).toBe('ca. 100 ml');
  expect(m.has('rye')).toBe(false);
});
it('giver en mængde til alt undtagen is', () => {
  for (const o of opskrifter) {
    const m = maengder([v(o.id, 1)], alt);
    for (const k of kraever(o)) if (k !== 'is') expect(m.get(k), `${o.id}: ${k}`).toMatch(/\d|stænk|et nip/);
    expect([...m.values()].join()).not.toMatch(/NaN|undefined|Infinity/);
  }
});
it('tager egne opskrifter med', () => {
  const egen = { metode: 'ryst', trin: [], ingredienser: [{ navn: 'Blomme', maengde: 3, enhed: 'stk', valgfri: false }, { navn: 'gin', vare: 'gin', maengde: 50, enhed: 'ml', valgfri: false }] } as unknown as EgenOpskrift;
  const m = maengder([{ drink: { id: 'x', navn: 'x', egen }, antal: 2 }], alt);
  expect(m.get('blomme')).toBe('6 stk');
  expect(m.get('gin')).toBe('ca. 100 ml');
});
it('afviser en ødelagt plan', () => {
  expect(rensIndstillinger({ plan: { a: 2, b: -1, c: 'x', d: 99 } }).plan).toEqual({ a: 2 });
  expect(rensIndstillinger({ plan: [1] }).plan).toEqual({});
});

const egenDrink = (ingredienser: object[], antal: number) => ({
  drink: { id: 'x', navn: 'x', egen: { metode: 'ryst', trin: [], ingredienser: ingredienser.map((i) => ({ valgfri: false, ...i })) } as unknown as EgenOpskrift }, antal,
});
const en = (i: object, antal = 4) => [...maengder([egenDrink([i], antal)], alt).values()][0];

it('omregner skeer og stænk i egne opskrifter', () => {
  expect(en({ navn: 'espresso', vare: 'espresso', maengde: 2, enhed: 'tsk' })).toBe('2 kopper'); // 40 ml
  expect(en({ navn: 'lime', vare: 'lime', maengde: 2, enhed: 'tsk' })).toBe('ca. 2 stk.'); // 40 ml
  expect(maengder([egenDrink([{ navn: 'lime', vare: 'lime', maengde: 20, enhed: 'ml' }], 4), egenDrink([{ navn: 'lime', vare: 'lime', maengde: 2, enhed: 'barske' }], 4)], alt).get('lime')).toBe('ca. 5 stk.');
  expect(en({ navn: 'sirup', vare: 'sirup', maengde: 4, enhed: 'tsk' })).toBe('ca. 50 g'); // 80 ml × 0,6
});
it('bruger den mængde, der er skrevet ved top op', () => {
  expect(en({ navn: 'tonic', vare: 'tonic', maengde: 150, enhed: 'top op' })).toBe('ca. 600 ml');
  expect(en({ navn: 'tonic', vare: 'tonic', maengde: null, enhed: 'top op' })).toBe('ca. 240 ml');
});
it('mister ikke den ene af to enheder', () => {
  const m = maengder([egenDrink([{ navn: 'Blomme', maengde: 2, enhed: 'stk' }], 4), egenDrink([{ navn: 'Blomme', maengde: 20, enhed: 'ml' }], 4)], alt);
  expect(m.get('blomme')).toBe('8 stk + ca. 80 ml');
  expect(maengder([egenDrink([{ navn: 'triple sec', vare: 'triple-sec', maengde: 1, enhed: 'tsk' }, { navn: 'triple sec', vare: 'triple-sec', maengde: 1, enhed: 'barske' }], 4)], alt).get('triple-sec')).toBe('ca. 40 ml');
});
