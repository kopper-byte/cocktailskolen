import { expect, it } from 'vitest';
import { findOpskrift, opskrifter } from '../src/indhold/opskrifter';
import { UDEN, efterTid, periode, tidMaerke, tider } from '../src/indhold/tid';

it.each(Object.entries(tider))('%s har en drink, et rimeligt år og en kilde', (id, t) => {
  expect(findOpskrift(id)).toBeDefined();
  expect(t.aar).toBeGreaterThanOrEqual(1800);
  expect(t.aar).toBeLessThan(2026);
  expect(t.kilde).toMatch(/^https:\/\/www\.diffordsguide\.com\/(cocktails\/recipe|encyclopedia|g)\/\d+\//);
  expect(t.tekst.length).toBeLessThan(150);
});
it('grupperne er i rækkefølge, og ingen drinks bliver væk', () => {
  const g = efterTid(opskrifter);
  expect(g.flatMap((x) => x.drinks).map((o) => o.id).sort()).toEqual(opskrifter.map((o) => o.id).sort());
  expect(g[0]!.navn).toBe('1800-tallet');
  expect(g.at(-1)!.navn).toBe(UDEN);
  const aar = g.slice(0, -1).flatMap((x) => x.drinks.map((o) => tider[o.id]!.aar));
  expect(aar).toEqual([...aar].sort((a, b) => a - b));
});
it('siger kun "på mode", når kilden gør', () => {
  expect(tidMaerke('cosmopolitan')).toBe("På mode i 1990'erne");
  expect(tidMaerke('bellini')).toBe("Fra 1940'erne");
  expect(tidMaerke('havtorn')).toBeNull();
  expect(periode(1904)).toBe('1900-1909');
  expect(periode(1899)).toBe('1800-tallet');
});
