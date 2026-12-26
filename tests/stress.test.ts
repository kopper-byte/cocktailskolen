import { expect, it } from 'vitest';
import { rensIndstillinger } from '../src/data/db';
import { tilVersion, type OpskriftUdkast } from '../src/indhold/egne';
import { bygBesked, claudeAdresse, findDublet, laesSvar } from '../src/logik/claude';

const o = (d: object = {}) => ({
  navn: 'Prøve', type: 'eget-forslag', kilde: null, metode: 'ryst', glas: 'coupe',
  ingredienser: [{ navn: 'gin', maengde: 50, enhed: 'ml', valgfri: false }], trin: ['Ryst.'], garniture: '', allergener: [], hvorfor: '', ...d,
});
const blok = (...x: object[]) => JSON.stringify({ format: 'cocktailskolen-opskrift', version: 1, opskrifter: x });
const laes = (t: string) => {
  const l = laesSvar(t);
  if (!l.ok) throw new Error(l.fejl);
  return l.opskrifter;
};

it.each(['__proto__', 'constructor', 'toString'])('ukendt glas %s giver et rigtigt glas', (glas) => {
  expect(laes(blok(o({ glas })))[0]!.udkast.glas).toBe('coupe');
  expect(laesSvar(blok(o({ metode: glas }))).ok).toBe(false);
});
it('en styrke udefra slår ikke advarslen fra', () => {
  const f = laes(blok(o({ ingredienser: [{ navn: 'gin', maengde: 200, enhed: 'ml', valgfri: false, procent: 0 }] })))[0]!;
  expect(f.udkast.ingredienser[0]!.procent).toBeUndefined();
  expect(f.advarsler.join()).toContain('200 ml spiritus');
  expect(laes(blok(o({ ingredienser: [{ navn: 'vodka', maengde: 500, enhed: 'top op', valgfri: false }] })))[0]!.advarsler.join()).toContain('500 ml spiritus');
  expect(laes(blok(o({ ingredienser: [{ navn: 'vodka', maengde: 10, enhed: 'stk', valgfri: false }] })))[0]!.advarsler.join()).toContain('kan ikke regnes om');
});
it('en halv emoji vælter ikke adressen til Claude', () => {
  for (let n = 190; n < 205; n++) expect(() => claudeAdresse(bygBesked({ oensker: 'x', noter: ['a'.repeat(n) + '🍋🍋'], undgaa: 'b'.repeat(n + 49) + '🍋' }))).not.toThrow();
});
it('tager alle kodeblokke med', () => {
  expect(laes([blok(o({ navn: 'A' })), blok(o({ navn: 'B' })), blok(o({ navn: 'C' }))].join('\n')).map((f) => f.udkast.navn)).toEqual(['A', 'B', 'C']);
  expect(laes(`${blok(o({ navn: 'A' }))} ${blok(o({ metode: 'blend' }))}`)[0]!.advarsler.join()).toContain('sprunget over');
});
it.each(['Daiquiri\u200b', 'Dai\u00adquiri', ' daiquiri\u00a0'])('ser igennem usynlige tegn i navnet', (n) => {
  expect(findDublet(n, ['Daiquiri'], [])).toEqual({ slags: 'fast' });
  expect(laesSvar(blok(o({ navn: '\u200b' }))).ok).toBe(false);
});
it('småting fra stresstesten', () => {
  expect(rensIndstillinger({ smag: Array(500).fill('syrligt') }).smag).toEqual(['syrligt']);
  expect(laesSvar(blok(o({ ingredienser: [{ navn: 'gin', maengde: 1, enhed: { toString: null } }] }))).ok).toBe(false);
  expect(tilVersion(o({ trin: ['Vent 1200 sekunder'] }) as unknown as OpskriftUdkast).trin[0]!.timer).toBeUndefined();
});
