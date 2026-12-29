import { describe, expect, it } from 'vitest';
import { flokke } from '../src/indhold/flokke';
import { findOpskrift, standard, udenCitrussaft } from '../src/indhold/opskrifter';
import { findLektion } from '../src/indhold/skole';
import { harUdseende } from '../src/komponenter/DrinkTegning';
import { beregnVersion } from '../src/logik/beregner';
import { maengder } from '../src/logik/maengder';
import { holdRaad, taelleord } from '../src/logik/skalering';

// Facit: afskrift fra kilderne den 26. december 2026, omregnet med 1 oz = 30 ml og 1 cup = 240 ml.
const facit: Record<string, [string, string]> = {
  'b-52': ['15 kaffelikoer | 15 irsk-floedelikoer | 15 triple-sec', 'www.acouplecooks.com'],
  'baby-guinness': ['30 kaffelikoer | 15 irsk-floedelikoer', 'www.diffordsguide.com'],
  kamikaze: ['30 vodka | 15 triple-sec | 15 lime', 'www.diffordsguide.com'],
  'lemon-drop-shot': ['15 vodka | 15 triple-sec | 15 citron', 'www.diffordsguide.com'],
  'green-tea-shot': ['15 irsk-whiskey | 15 ferskenlikoer | 10 lime | 2.5 sirup-2-1 | 15 citronsodavand', 'www.diffordsguide.com'],
  jagerbomb: ['30 jaegermeister | 90 energidrik', 'www.diffordsguide.com'],
  'slippery-nipple': ['7.5 grenadine | 20 sambuca | 20 irsk-floedelikoer', 'www.diffordsguide.com'],
  'hot-shot': ['15 galliano | 15 kaffe | 15 floede', 'www.diffordsguide.com'],
  'tequila-slammer': ['30 tequila | 30 prosecco', 'www.diffordsguide.com'],
  pickleback: ['30 irsk-whiskey | 30 agurkelage', 'www.diffordsguide.com'],
  flatliner: ['22.5 sambuca | 22.5 tequila', 'www.diffordsguide.com'],
  'baby-woo-woo': ['15 vodka | 15 ferskenlikoer | 15 tranebaerjuice', 'www.diffordsguide.com'],
  'sangria-kande': ['750 roedvin | 120 appelsinjuice | 60 cognac', 'www.loveandlemons.com'],
  'fersken-kande': ['750 hvidvin | 240 ferskenjuice | 120 ferskenlikoer | 240 danskvand', 'www.momontimeout.com'],
  'mojito-kande': ['180 sirup | 240 lime | 480 lys-rom | 480 danskvand', 'www.acouplecooks.com'],
  'aperol-kande': ['480 aperol | 720 prosecco | 240 danskvand', 'www.theendlessmeal.com'],
  'margarita-kande': ['120 lime | 60 citron | 240 triple-sec | 360 tequila', 'www.acouplecooks.com'],
};
describe.each(Object.entries(facit))('%s', (id, [maal, vaert]) => {
  it('har kildens mål', () => {
    const v = findOpskrift(id)!.versioner.skole!;
    expect(v.ingredienser.filter((i) => i.enhed === 'ml').map((i) => `${i.maengde} ${i.vare}`).join(' | ')).toBe(maal);
    expect(new URL(v.kilde!).hostname).toBe(vaert);
  });
});
it('seksten shots og otte kander, og ingen er mærket som bekræftet', () => {
  expect(flokke.filter((o) => o.familie === 'Shot')).toHaveLength(16);
  expect(flokke.filter((o) => o.familie === 'Kande')).toHaveLength(8);
  for (const o of flokke) {
    expect(o.ekstra && harUdseende(o.id) && findLektion(o.lektion), o.id).toBeTruthy();
    expect(o.versioner.iba).toBeUndefined();
    for (const v of Object.values(o.versioner)) {
      expect(v.verificeret).toBe(false);
      expect(v.glas).toBe(o.id === 'jagerbomb' ? 'lavt' : o.familie === 'Shot' ? 'shot' : 'kande');
      expect(!!v.portioner, o.id).toBe(o.familie === 'Kande');
      if (v.kilde && !facit[o.id]) throw new Error(`${o.id} mangler facit`);
    }
  }
});
it('regner genstande pr. glas og ikke pr. kande', () => {
  // 750 ml på 13,5 % og 60 ml på 40 % er cirka 8,2 genstande, delt på otte
  expect(beregnVersion(standard(findOpskrift('sangria-kande')!)).genstande).toBeCloseTo(1.03, 1);
  for (const o of flokke.filter((x) => x.familie === 'Kande')) {
    const ml = beregnVersion(standard(o)).volumen;
    expect(ml, o.id).toBeGreaterThan(95);
    expect(ml, o.id).toBeLessThan(260);
  }
});
it('indkøb og tællere regner i hele kander', () => {
  const o = findOpskrift('sangria-kande')!;
  expect(maengder([{ drink: { id: o.id, navn: o.navn, opskrift: o }, antal: 2 }], new Set()).get('roedvin')).toContain('2 flasker');
  expect(taelleord(standard(o), 2)).toBe('kander');
  expect(holdRaad(standard(o), 2)).toContain('hver kande');
  expect(taelleord(standard(findOpskrift('kamikaze')!), 1)).toBe('shot');
  expect(holdRaad(standard(findOpskrift('kamikaze')!), 6)).toBeUndefined();
  expect(holdRaad(standard(findOpskrift('kamikaze')!), 12)).toContain('2 omgange');
});
it('de kander, der siger uden citrussaft, er det i alle udgaver', () => {
  for (const id of ['fersken-kande', 'hugo-kande', 'hyld-agurk-kande']) for (const v of Object.values(findOpskrift(id)!.versioner)) expect(udenCitrussaft(v), id).toBe(true);
});
