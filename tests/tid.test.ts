import { expect, it } from 'vitest';
import { findOpskrift, opskrifter } from '../src/indhold/opskrifter';
import { UDEN, efterTid, periode, tidMaerke, tider } from '../src/indhold/tid';

it.each(Object.entries(tider))('%s har en drink, et rimeligt år og en kilde', (id, t) => {
  expect(findOpskrift(id)).toBeDefined();
  if (t.aar !== null) {
    expect(t.aar).toBeGreaterThanOrEqual(1800);
    expect(t.aar).toBeLessThan(2026);
  }
  for (const k of [t.kilde, t.ogsaa]) if (k) expect(k).toMatch(/^https:\/\/(www\.diffordsguide\.com\/(cocktails\/recipe|encyclopedia|g)\/\d+\/|en\.wikipedia\.org\/wiki\/|madensverden\.dk\/)/);
  expect(t.enige === undefined).toBe(t.ogsaa === undefined);
  expect(t.tekst.length).toBeLessThan(150);
});
it('grupperne er i rækkefølge, og ingen drinks bliver væk', () => {
  const g = efterTid(opskrifter);
  expect(g.flatMap((x) => x.drinks).map((o) => o.id).sort()).toEqual(opskrifter.map((o) => o.id).sort());
  expect(g[0]!.navn).toBe('1800-tallet');
  expect(g.at(-1)!.navn).toBe(UDEN);
  const aar = g.slice(0, -1).flatMap((x) => x.drinks.map((o) => tider[o.id]!.aar!));
  expect(aar).toEqual([...aar].sort((a, b) => a - b));
});
it('siger, hvor sikkert årstallet er', () => {
  expect(tidMaerke('bellini')).toBe('Opfundet mellem 1934 og 1948');
  expect(tidMaerke('manhattan')).toBe('Først kendt fra 1882');
  expect(tidMaerke('negroni')).toBe('Siges at være fra 1919');
  expect(tidMaerke('mojito')).toBeNull();
  expect(tidMaerke('havtorn')).toBeNull();
  expect(periode(1904)).toBe('1900-1909');
  expect(periode(1899)).toBe('1800-tallet');
});
it('står der et år i mærket, ligger drinken i det rigtige årti', () => {
  for (const [id, t] of Object.entries(tider)) {
    expect(t.aar === null, id).toBe(t.maerke === null);
    const aar = t.maerke?.match(/\d{4}/g)?.map((x) => periode(Number(x)));
    if (aar) expect(aar, id).toContain(periode(t.aar!));
  }
});
