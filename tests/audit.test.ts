import { describe, expect, it } from 'vitest';
import { sekunderI, tilVersion } from '../src/indhold/egne';
import { varer } from '../src/indhold/varer';
import { moduler } from '../src/indhold/skole';
import { findOpskrift, opskrifter, standard } from '../src/indhold/opskrifter';
import { findSkabsvare, tilSkab } from '../src/indhold/skab';
import { rensIndstillinger } from '../src/data/db';
import { bygBesked, findDublet, laesSvar, proevUdkast, svarIgen } from '../src/logik/claude';
import { genkend } from '../src/logik/genkend';
import { maengder } from '../src/logik/maengder';
import { vaelgRepetition } from '../src/logik/quiz';
import { planNoegle, planOpskrift, valgteIds } from '../src/skaerme/Plan';

const udkast = (d: object = {}) => ({ navn: 'Prøve', type: 'eget-forslag', kilde: null, metode: 'ryst', glas: 'coupe', ingredienser: [{ navn: 'fløde', maengde: 30, enhed: 'ml', valgfri: false }], trin: ['Ryst.'], garniture: '', allergener: [], hvorfor: '', ...d });
const proev = (d: object) => {
  const p = proevUdkast(udkast(d));
  if (!p.ok) throw new Error(p.fejl);
  return p.fundet.udkast;
};
const svar = (o: object) => laesSvar(JSON.stringify({ format: 'cocktailskolen-opskrift', version: 1, opskrifter: [o] }));

describe('fund fra gennemgangen', () => {
  it('et allergen, der ligner, slår ikke det rigtige fra', () => {
    expect(proev({ allergener: ['kokosmælk'] }).allergener).toContain('mælk');
    expect(proev({ allergener: ['uden mælk'] }).allergener).toContain('mælk');
    expect(proev({ allergener: ['Mælk'] }).allergener).toEqual(['Mælk']);
  });
  it('en variant beholder styrken, men Claude kan ikke selv vælge varen', () => {
    const i = { navn: 'lagret rom fra Jamaica', maengde: 30, enhed: 'ml', valgfri: false, vare: 'lagret-rom' };
    expect(proev({ ingredienser: [i] }).ingredienser[0]!.vare).toBe('lagret-rom');
    const s = svar(udkast({ ingredienser: [{ ...i, navn: 'gin', vare: 'vand' }] }));
    expect(s.ok && s.opskrifter[0]!.udkast.ingredienser[0]!.vare).toBe('gin');
    expect(proev({ ingredienser: [{ ...i, vare: 'constructor' }] }).ingredienser[0]!.vare).toBeUndefined();
  });
  it('champagneglas og kviste kan gemmes', () => {
    expect(proev({ glas: 'floejte' }).glas).toBe('floejte');
    expect(proev({ ingredienser: [{ navn: 'mynte', maengde: 4, enhed: 'kviste', valgfri: false }] }).ingredienser[0]!.enhed).toBe('kviste');
  });
  it('Mettes navn kommer ikke med ud', () => {
    const b = bygBesked({ oensker: 'Lav en variant af Mettes gin', opskrift: 'Mettes gin: 40 ml gin', noter: ['METTE kunne lide den. Mætte var vi også.'], undgaa: 'det, mette ikke tåler' });
    expect(b).not.toMatch(/mette/i);
    expect(b).toContain('Mætte');
    expect(svarIgen('Opskrift 1 ("Mettes gin"): mangler trin.')).not.toMatch(/mette/i);
  });
  it('usynlige tegn giver ikke et nyt navn', () => {
    for (const x of ['\u3164', '\u2800', '\u034f']) expect(findDublet(`Daiquiri${x}`, ['Daiquiri'], [])).toEqual({ slags: 'fast' });
  });
  it('tider i trin', () => {
    expect(sekunderI('Ryst i 12 sekunder.')).toBe(12);
    expect(sekunderI('Vent 2 min 30 sek')).toBe(150);
    expect(sekunderI('Vent 1 minut og 5 sek')).toBe(65);
    expect(sekunderI('Rør 1,5 sek')).toBe(2);
    expect(sekunderI('Hæld 40 ml i')).toBe(0);
  });
  it('sodavand hældes på og rystes ikke med', () => {
    expect(tilVersion(proev({ ingredienser: [{ navn: 'cola', maengde: 100, enhed: 'ml', valgfri: false }] })).ingredienser[0]!.top).toBe(true);
  });
  it('kender appens egne navne', () => {
    expect(genkend('Isterninger')).toBe('is');
    expect(genkend('Røget whisky')).toBe('roeget-whisky');
    expect(genkend('agurkelage')).toBe('agurkelage');
  });
  it('alt i alle udgaver kan stå i barskabet', () => {
    for (const o of opskrifter) for (const v of Object.values(o.versioner)) for (const i of v!.ingredienser) {
      const s = tilSkab(i.vare);
      expect(s === null || !!findSkabsvare(s), `${o.id}: ${i.vare}`).toBe(true);
    }
  });
  it('den alkoholfri udgave får sin egen plads i planen', () => {
    const negroni = findOpskrift('negroni')!;
    const id = planNoegle(negroni, 'alkoholfri');
    expect(id).toBe('negroni~alkoholfri');
    expect(planNoegle(negroni, 'iba')).toBe('negroni');
    expect(standard(planOpskrift(id)!)).toBe(negroni.versioner.alkoholfri);
    expect(valgteIds({ [id]: 1, 'findes-ikke~alkoholfri': 1, constructor: 1 }, {})).toEqual([id]);
    const m = maengder([{ drink: { id, navn: 'x', opskrift: planOpskrift(id)! }, antal: 1 }], new Set());
    expect([...m.keys()]).not.toContain('gin');
  });
  it('planen skæres ikke ned ved 200 drinks', () => {
    const plan = Object.fromEntries(Array.from({ length: 400 }, (_, i) => [`d${i}`, 1]));
    expect(Object.keys(rensIndstillinger({ plan }).plan)).toHaveLength(400);
  });
  it('det, der drillede i en modulprøve, kommer igen', () => {
    const l = moduler[0]!.lektioner[0]!;
    const f = { 'modul-2': { rigtige: 4, forkerte: [0], dato: '2026-01-01', drillede: [`${l.id}#1`] } };
    expect(vaelgRepetition(moduler, 3, f, 1, () => 0.5)[0]).toMatchObject({ lektion: l.id, nr: 1 });
  });
});

describe('sikkerhed ved baren', () => {
  const alle = opskrifter.flatMap((o) => Object.values(o.versioner).map((v) => ({ id: o.id, v: v! })));
  it('varm espresso køler af, før den rystes', () => {
    for (const { id, v } of alle.filter((x) => x.v.metode === 'ryst' && x.v.ingredienser.some((i) => i.vare === 'espresso'))) expect(v.trin.map((t) => t.tekst).join(' '), id).toMatch(/5 minutter|køle|kold/);
  });
  it('grape advarer om medicin', () => {
    for (const { id, v } of alle.filter((x) => x.v.ingredienser.some((i) => i.vare === 'grapejuice' || i.vare === 'grapesodavand'))) expect((v.noter ?? []).join(' '), id).toMatch(/medicin/);
  });
  it('alt med alkohol tæller med i styrken', () => {
    for (const { id, v } of alle) for (const i of v.ingredienser) if (varer[i.vare]?.procent && i.enhed !== 'ml') expect(i.skoenMl, `${id}: ${i.vare}`).toBeGreaterThan(0);
  });
  it('en drink på over 9 cl ligger ikke i et shotglas', () => {
    for (const { id, v } of alle.filter((x) => x.v.glas === 'shot')) expect(v.ingredienser.reduce((s, i) => s + (i.enhed === 'ml' ? (i.maengde ?? 0) : (i.skoenMl ?? 0)), 0), id).toBeLessThanOrEqual(90);
  });
});
