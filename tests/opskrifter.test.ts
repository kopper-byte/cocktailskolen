import { describe, expect, it } from 'vitest';
import { findOpskrift, opskrifter, udenCitrussaft } from '../src/indhold/opskrifter';
import type { VersionId } from '../src/indhold/typer';
import { varer } from '../src/indhold/varer';

// Facit: afskrift af tabellen i kravenes afsnit 5. Må ikke hentes fra datafilen.
const facit: Record<string, { iba?: string; skole: string; side?: string; metode: string }> = {
  'old-fashioned': {
    iba: '45 ml bourbon | 1 stk sukker | 2 stænk angostura | 2 stænk vand',
    skole: '60 ml bourbon | 5 ml sirup-2-1 | 2 stænk angostura',
    side: 'old-fashioned', metode: 'byg',
  },
  manhattan: {
    iba: '50 ml rye | 20 ml soed-vermouth | 1 stænk angostura',
    skole: '60 ml rye | 30 ml soed-vermouth | 2 stænk angostura',
    side: 'manhattan', metode: 'roer',
  },
  'dry-martini': { iba: '60 ml gin | 10 ml toer-vermouth', skole: '60 ml gin | 15 ml toer-vermouth', side: 'dry-martini', metode: 'roer' },
  negroni: {
    iba: '30 ml gin | 30 ml campari | 30 ml soed-vermouth',
    skole: '30 ml gin | 30 ml campari | 30 ml soed-vermouth',
    side: 'negroni', metode: 'byg',
  },
  daiquiri: { iba: '60 ml lys-rom | 20 ml lime | 2 barske sukker', skole: '60 ml lys-rom | 25 ml lime | 20 ml sirup', side: 'daiquiri', metode: 'ryst' },
  'whiskey-sour': {
    iba: '45 ml bourbon | 25 ml citron | 20 ml sirup | (omtrent aeg)',
    skole: '60 ml bourbon | 25 ml citron | 20 ml sirup | (20 ml aeg)',
    side: 'whiskey-sour', metode: 'ryst',
  },
  margarita: {
    iba: '50 ml tequila | 20 ml triple-sec | 15 ml lime',
    skole: '50 ml tequila | 25 ml triple-sec | 25 ml lime | (5 ml sirup)',
    side: 'margarita', metode: 'ryst',
  },
  sidecar: { iba: '50 ml cognac | 20 ml triple-sec | 20 ml citron', skole: '50 ml cognac | 25 ml triple-sec | 20 ml citron', side: 'sidecar', metode: 'ryst' },
  'john-collins': {
    iba: '45 ml gin | 30 ml citron | 15 ml sirup | 60 ml danskvand',
    skole: '50 ml gin | 25 ml citron | 20 ml sirup | ca 75 ml danskvand',
    side: 'john-collins', metode: 'byg',
  },
  mojito: {
    iba: '45 ml lys-rom | 20 ml lime | 6 kviste mynte | 2 tsk sukker | top op danskvand',
    skole: '50 ml lys-rom | 25 ml lime | 20 ml sirup | ca 8 blade mynte | ca 60 ml danskvand',
    side: 'mojito', metode: 'byg',
  },
  'espresso-martini': {
    iba: '50 ml vodka | 30 ml kaffelikoer | 10 ml sirup | 1 stk espresso',
    skole: '50 ml vodka | 25 ml kaffelikoer | 30 ml espresso | 10 ml sirup',
    side: 'espresso-martini', metode: 'ryst',
  },
  'aperol-spritz': {
    iba: '90 ml prosecco | 60 ml aperol | omtrent danskvand',
    skole: '90 ml prosecco | 60 ml aperol | 30 ml danskvand',
    side: 'spritz', metode: 'byg',
  },
  'gin-tonic': { skole: '50 ml gin | ca 150 ml tonic', metode: 'byg' },
};

const skriv = (id: string, v: VersionId) =>
  opskrifter
    .find((o) => o.id === id)!
    .versioner[v]!.ingredienser.map((i) => {
      const s = i.maengde === null ? `${i.omtrent ? 'omtrent' : i.enhed} ${i.vare}` : `${i.ca ? 'ca ' : ''}${i.maengde} ${i.enhed} ${i.vare}`;
      return i.valgfri ? `(${s})` : s;
    })
    .join(' | ');

it('har præcis de 13 kernedrinks', () => {
  expect(opskrifter.filter((o) => !o.ekstra).map((o) => o.id).sort()).toEqual(Object.keys(facit).sort());
});

describe.each(Object.entries(facit))('%s', (id, f) => {
  const o = opskrifter.find((x) => x.id === id)!;
  it('har målene fra tabellen', () => {
    if (f.iba) expect(skriv(id, 'iba')).toBe(f.iba);
    else expect(o.versioner.iba).toBeUndefined();
    expect(skriv(id, 'skole')).toBe(f.skole);
  });
  it('har rigtig metode og kilde', () => {
    expect(o.versioner.skole!.metode).toBe(f.metode);
    expect(o.versioner.skole!.verificeret).toBe(false);
    if (!f.iba) return;
    expect(o.versioner.iba).toMatchObject({ metode: f.metode, verificeret: true, kilde: `https://iba-world.com/iba-cocktail/${f.side}/` });
  });
});

describe.each(opskrifter.flatMap((o) => Object.entries(o.versioner).map(([v, d]) => [`${o.id}/${v}`, o, v, d] as const)))(
  '%s hænger sammen',
  (_n, o, v, version) => {
    it('bruger kendte varer, hver kun én gang', () => {
      const navne = version.ingredienser.map((i) => i.vare);
      for (const n of navne) expect(varer, n).toHaveProperty(n);
      expect(new Set(navne).size).toBe(navne.length);
      for (const u of o.udskiftninger) expect(varer).toHaveProperty(u.fra);
    });
    it('bruger hver ingrediens i præcis ét trin', () => {
      const brugt = version.trin.flatMap((t) => t.brug ?? []);
      expect(brugt.sort()).toEqual(version.ingredienser.map((i) => i.vare).sort());
    });
    it('har kun alkohol, hvor den skal', () => {
      const harAlkohol = version.ingredienser.some((i) => varer[i.vare]!.procent);
      expect(harAlkohol).toBe(v !== 'alkoholfri');
    });
    it('har smagsprofil fra 0 til 5', () => {
      for (const n of Object.values(o.smag)) expect(n >= 0 && n <= 5 && Number.isInteger(n)).toBe(true);
    });
  },
);

it('alle har en alkoholfri udgave', () => {
  for (const o of opskrifter) expect(o.versioner.alkoholfri, o.id).toBeDefined();
});

it('de milde drinks er uden citrussaft i alle udgaver', () => {
  for (const id of ['hugo-spritz', 'limoncello-spritz', 'mild-mojito'])
    for (const v of Object.values(findOpskrift(id)!.versioner)) {
      expect(udenCitrussaft(v), id).toBe(true);
      expect(v.verificeret).toBe(false);
    }
  expect(udenCitrussaft(findOpskrift('mojito')!.versioner.iba!)).toBe(false);
  expect(udenCitrussaft(findOpskrift('daiquiri')!.versioner.skole!)).toBe(false);
});
