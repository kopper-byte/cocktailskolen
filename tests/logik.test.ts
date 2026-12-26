import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { gemFremskridt, gemIndstilling, hentFremskridt, hentIndstillinger } from '../src/data/db';
import { findOpskrift, opskrifter } from '../src/indhold/opskrifter';
import { beregn, beregnVersion, genstande } from '../src/logik/beregner';
import { holdRaad, visMaal } from '../src/logik/skalering';

const version = (id: string, v: 'iba' | 'skole' | 'alkoholfri') => findOpskrift(id)!.versioner[v]!;
const maal = (id: string, v: 'iba' | 'skole', vare: string, antal: number) => {
  const d = version(id, v);
  return visMaal(d.ingredienser.find((i) => i.vare === vare)!, antal, d.metode);
};

describe('beregner', () => {
  it('regner danske genstande', () => {
    // 40 ml × 0,40 × 0,789 / 12
    expect(genstande(40, 40)).toBeCloseTo(1.052, 3);
    expect(genstande(0, 40)).toBe(0);
  });
  it('regner alkoholprocent efter fortynding', () => {
    // 60 ml rom 40 % + 45 ml andet = 105 ml, 25 % vand = 26,25 ml. 24 / 131,25
    const r = beregn([{ ml: 60, procent: 40 }, { ml: 45, procent: 0 }], 25);
    expect(r.volumen).toBeCloseTo(131.25);
    expect(r.procent).toBeCloseTo(18.286, 2);
  });
  it('regner ikke smeltevand af boblerne', () => {
    const r = beregn([{ ml: 50, procent: 40 }, { ml: 150, procent: 0, top: true }], 10);
    expect(r.vand).toBeCloseTo(5);
    expect(r.volumen).toBeCloseTo(205);
  });
  it('tåler en tom drink', () => {
    expect(beregn([], 25)).toMatchObject({ volumen: 0, procent: 0, genstande: 0 });
  });
  it('giver rimelige tal for alle opskrifter', () => {
    for (const o of opskrifter)
      for (const [id, v] of Object.entries(o.versioner)) {
        const r = beregnVersion(v);
        if (id === 'alkoholfri') expect(r.genstande, o.id).toBe(0);
        else {
          expect(r.genstande, o.id).toBeGreaterThan(v.glas === 'shot' ? 0.25 : 0.5);
          expect(r.genstande, o.id).toBeLessThan(2.5);
          expect(r.procent, o.id).toBeGreaterThan(5);
          expect(r.procent, o.id).toBeLessThan(40);
        }
      }
  });
});

describe('skalering', () => {
  it('viser ml og cl', () => {
    expect(maal('daiquiri', 'skole', 'lime', 1)).toMatchObject({ maal: '25 ml', cl: '2,5 cl' });
    expect(maal('daiquiri', 'skole', 'lys-rom', 12)).toMatchObject({ maal: '720 ml', cl: '72 cl' });
  });
  it('runder bitters ned i fælles røreglas og beder om at smage til', () => {
    expect(maal('manhattan', 'iba', 'angostura', 1)).toEqual({ maal: '1 stænk', navn: 'Angostura bitters', besked: undefined, cl: undefined });
    expect(maal('manhattan', 'iba', 'angostura', 3)).toMatchObject({ maal: '3 stænk', besked: 'Smag til' });
    expect(maal('manhattan', 'iba', 'angostura', 5)).toMatchObject({ maal: '4 stænk', besked: 'Smag til' });
    expect(maal('manhattan', 'skole', 'angostura', 12)).toMatchObject({ maal: '18 stænk', besked: 'Smag til' });
  });
  it('giver hvert glas fuld dosis, når drinken bygges i glasset', () => {
    expect(maal('old-fashioned', 'skole', 'angostura', 4)).toMatchObject({ maal: '8 stænk', besked: 'Smag til' });
  });
  it('bøjer ord og bevarer løse mål', () => {
    expect(maal('daiquiri', 'iba', 'sukker', 1).maal).toBe('2 barskeer');
    expect(maal('old-fashioned', 'iba', 'sukker', 1)).toMatchObject({ maal: '1', navn: 'sukkerknald' });
    expect(maal('old-fashioned', 'iba', 'sukker', 3)).toMatchObject({ maal: '3', navn: 'sukkerknalde' });
    expect(maal('old-fashioned', 'iba', 'angostura', 1).maal).toBe('et par stænk');
    expect(maal('old-fashioned', 'iba', 'angostura', 2).maal).toBe('et par stænk pr. drink');
    expect(maal('mojito', 'iba', 'danskvand', 6).maal).toBe('top op');
    expect(maal('mojito', 'skole', 'mynte', 2).maal).toBe('ca. 16 blade');
  });
  it('deler store portioner op', () => {
    expect(holdRaad(version('daiquiri', 'iba'), 2)).toBeUndefined();
    expect(holdRaad(version('daiquiri', 'iba'), 5)).toContain('3 omgange');
    expect(holdRaad(version('manhattan', 'iba'), 12)).toContain('4 omgange');
    expect(holdRaad(version('negroni', 'iba'), 2)).toContain('hvert glas');
  });
});

describe('gemte data', () => {
  it('beholder data fra den første version, når databasen udvides', async () => {
    const { openDB } = await import('idb');
    const v1 = await openDB('cocktailskolen', 1, { upgrade: (d) => void d.createObjectStore('indstillinger') });
    await v1.put('indstillinger', 'lyst', 'tema');
    v1.close();
    expect((await hentIndstillinger()).tema).toBe('lyst');
    await gemFremskridt('1.1', { rigtige: 2, forkerte: [1], dato: '2026-12-23' });
    expect(await hentFremskridt()).toEqual({ '1.1': { rigtige: 2, forkerte: [1], dato: '2026-12-23' } });
  });
  it('husker temaet', async () => {
    await gemIndstilling('tema', 'moerkt');
    expect((await hentIndstillinger()).tema).toBe('moerkt');
  });
});
