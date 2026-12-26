import { describe, expect, it } from 'vitest';
import { opskrifter as alle } from '../src/indhold/opskrifter';
import { skab } from '../src/indhold/skab';
import { aabner, kraever, mangler, raad, status } from '../src/logik/barskab';

const kerne = alle.filter((o) => !o.ekstra);
const FRISK = ['lime', 'citron', 'appelsin', 'mynte', 'espresso'];
const BASIS = ['sukker', 'danskvand', 'tonic', 'salt', 'is'];
// Facit fra kravenes tabel
const T1 = ['lys-rom', 'bourbon', 'gin', 'angostura'];
const T2 = ['soed-vermouth', 'toer-vermouth', 'campari'];
const T3 = ['tequila', 'triple-sec', 'cognac'];
const T4 = ['vodka', 'kaffelikoer', 'aperol', 'prosecco'];
const har = (...x: string[][]) => new Set([...FRISK, ...BASIS, ...x.flat()]);
const kan = (h: Set<string>) => kerne.filter((o) => !status(o, h).mangler.length).map((o) => o.id).sort();
const o = (id: string) => kerne.find((x) => x.id === id)!;

it('alle varer i opskrifterne findes i barskabet', () => {
  for (const x of kerne) for (const v of [...kraever(x), ...(x.pynt ?? []), ...x.udskiftninger.flatMap((u) => u.skab ?? [])]) expect(skab.map((s) => s.id), `${x.id}: ${v}`).toContain(v);
  expect(new Set(skab.map((s) => s.id)).size).toBe(skab.length);
});

describe('trin 1-4', () => {
  it('tomt barskab giver 0', () => expect(kan(new Set())).toEqual([]));
  it('trin 1 giver de rigtige 6', () =>
    expect(kan(har(T1))).toEqual(['daiquiri', 'gin-tonic', 'john-collins', 'mojito', 'old-fashioned', 'whiskey-sour']));
  it('trin 2 giver 9, med bourbon i Manhattan', () => {
    expect(kan(har(T1, T2))).toHaveLength(9);
    expect(status(o('manhattan'), har(T1, T2))).toMatchObject({ mangler: [], erstattet: [{ fra: 'rye', til: 'bourbon' }] });
  });
  it('trin 3 giver 11', () => expect(kan(har(T1, T2, T3))).toHaveLength(11));
  it('trin 4 giver 13', () => expect(kan(har(T1, T2, T3, T4))).toHaveLength(13));
  it('rye giver Manhattan i original', () => {
    const h = har(T1, T2, T3, T4, ['rye']);
    expect(kan(h)).toHaveLength(13);
    expect(status(o('manhattan'), h).erstattet).toEqual([]);
  });
});

it('uden lime forsvinder tre drinks, men ikke Gin & Tonic', () => {
  const med = har(T1, T2, T3, T4);
  const uden = new Set(med);
  uden.delete('lime');
  expect(kan(med).filter((x) => !kan(uden).includes(x))).toEqual(['daiquiri', 'margarita', 'mojito']);
  expect(status(o('gin-tonic'), uden).undvaeres).toContain('lime');
});

it('pynt, udstyr, glas og valgfrit blokerer aldrig', () => {
  const s = status(o('whiskey-sour'), har(['bourbon']));
  expect(s.mangler).toEqual([]);
  expect(s.undvaeres).toEqual(expect.arrayContaining(['aeg', 'kirsebaer', 'shaker', 'glas-coupe']));
});

describe('råd', () => {
  it('vælger én vare, når en vare er nok', () => {
    const r = raad(kerne, har(T1))!;
    expect(r.varer).toEqual(['soed-vermouth']);
    expect(r.nye.map((x) => x.id)).toEqual(['manhattan']);
  });
  it('foreslår det mindste sæt, når ingen enkelt vare åbner noget', () => {
    const h = har(T1, T2, T3, ['rye']);
    expect(aabner(kerne, h, ['vodka'])).toEqual([]);
    const r = raad(kerne, h)!;
    expect(r.varer).toHaveLength(2);
    expect(r.varer).toEqual(['vodka', 'kaffelikoer']);
  });
  it('kan begynde fra et tomt skab', () => {
    const r = raad(kerne, new Set())!;
    expect(r.nye.length).toBeGreaterThan(0);
    expect(kan(new Set(r.varer)).length).toBe(r.nye.length);
  });
  it('siger ingenting, når alt kan laves', () => expect(raad(kerne, har(T1, T2, T3, T4))).toBeNull());
  it('sorterer det manglende efter nye drinks', () => {
    const m = mangler(kerne, har());
    expect(m.map((x) => x.nye.length)).toEqual(m.map((x) => x.nye.length).sort((a, b) => b - a));
    expect(m[0]!.nye.length).toBeGreaterThanOrEqual(2);
  });
});
