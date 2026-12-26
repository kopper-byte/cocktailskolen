import { describe, expect, it } from 'vitest';
import { findOpskrift, opskrifter } from '../src/indhold/opskrifter';
import { ordbog } from '../src/indhold/ordbog';
import { findLektion, lektioner, moduler } from '../src/indhold/skole';
import { delTekst } from '../src/komponenter/Tekst';
import { vaelgRepetition } from '../src/logik/quiz';

const synlig = (t: string) => delTekst(t).map((d) => (typeof d === 'string' ? d : d.vist)).join('');

it('har 8 moduler og 24 lektioner', () => {
  expect(moduler.map((m) => m.nr)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  expect(lektioner).toHaveLength(24);
  for (const o of opskrifter) expect(findLektion(o.lektion), `${o.id} → ${o.lektion}`).toBeDefined();
});

it('hvert modul har tre lektioner og en prøve', () => {
  for (const m of moduler) {
    expect(m.lektioner.map((l) => l.id)).toEqual([1, 2, 3].map((n) => `${m.nr}.${n}`));
    expect(m.proeve.tjek.length).toBeGreaterThanOrEqual(4);
    for (const d of [...m.drinks, ...m.lektioner.flatMap((l) => l.drinks ?? []), ...(m.proeve.opskrift ? [m.proeve.opskrift] : [])]) expect(findOpskrift(d), d).toBeDefined();
  }
});

describe.each(lektioner.map((l) => [l.id, l] as const))('lektion %s', (_id, l) => {
  it('har alle seks dele', () => {
    for (const t of [l.titel, l.pointen, l.proev.brug, l.fejl.fejl, l.fejl.ret]) expect(t.length).toBeGreaterThan(5);
    expect(l.hvorfor.length && l.proev.trin.length && l.smag.length).toBeTruthy();
    expect(l.quiz).toHaveLength(3);
    expect(l.minutter >= 5 && l.minutter <= 10).toBe(true);
  });
  it('har én sætning som pointe og højst 150 ord forklaring', () => {
    expect(synlig(l.hvorfor.join(' ')).split(/\s+/).length).toBeLessThanOrEqual(150);
  });
  it('har ét rigtigt svar og forklaring på alle', () => {
    for (const s of l.quiz) {
      expect(s.svar).toHaveLength(3);
      expect(s.svar.filter((v) => v.rigtigt)).toHaveLength(1);
      for (const v of s.svar) expect(v.forklaring.length).toBeGreaterThan(10);
    }
  });
  it('linker kun til ord, der findes', () => {
    for (const t of [l.pointen, ...l.hvorfor])
      for (const d of delTekst(t)) if (typeof d !== 'string') expect(ordbog, d.ord).toHaveProperty(d.ord);
    // De øvrige felter vises som ren tekst og må ikke indeholde link-koder
    expect(JSON.stringify([l.proev, l.smag, l.fejl, l.quiz])).not.toContain('[[');
  });
});

describe('repetition', () => {
  it('bruger egne spørgsmål i modul 1 og tidligere moduler derefter', () => {
    expect(vaelgRepetition(moduler, 1, {}).every((v) => v.lektion.startsWith('1.'))).toBe(true);
    const to = vaelgRepetition(moduler, 2, {});
    expect(to).toHaveLength(5);
    expect(to.every((v) => v.lektion.startsWith('1.'))).toBe(true);
  });
  it('tager de svære først', () => {
    const f = { '1.2': { rigtige: 1, forkerte: [0, 2], dato: '' } };
    const v = vaelgRepetition(moduler, 2, f).slice(0, 2).map((x) => `${x.lektion}/${x.nr}`);
    expect(v.sort()).toEqual(['1.2/0', '1.2/2']);
  });
});

it('de rigtige svar ligger ikke altid samme sted', () => {
  const plads = [0, 0, 0];
  for (const l of lektioner) for (const s of l.quiz) plads[s.svar.findIndex((v) => v.rigtigt)]!++;
  expect(Math.max(...plads)).toBeLessThan(72 * 0.45);
  expect(Math.min(...plads)).toBeGreaterThan(72 * 0.22);
});

it('der er ingen pladsholdertekst', () => {
  expect(JSON.stringify([moduler, opskrifter, ordbog])).not.toMatch(/lorem|todo|tbd|kommer senere|xxx/i);
});

it('alle skolens drinks kan findes fra deres modul', () => {
  const linket = moduler.flatMap((m) => m.drinks);
  for (const o of opskrifter.filter((o) => !o.ekstra)) expect(linket, o.id).toContain(o.id);
});
