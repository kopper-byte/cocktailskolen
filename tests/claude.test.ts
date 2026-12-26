import { describe, expect, it } from 'vitest';
import { tilVersion } from '../src/indhold/egne';
import { opskrifter } from '../src/indhold/opskrifter';
import { skab } from '../src/indhold/skab';
import { beregnVersion } from '../src/logik/beregner';
import { MAX_TEGN, bygBesked, claudeAdresse, findDublet, laesSvar, ledigtNavn, svarIgen } from '../src/logik/claude';

const opskrift = (mere: object = {}) => ({
  navn: 'Havens gin', type: 'eget-forslag', kilde: null, metode: 'ryst', glas: 'coupe',
  ingredienser: [{ navn: 'Gin', maengde: 50, enhed: 'ml', valgfri: false }, { navn: 'frisk limesaft', maengde: 25, enhed: 'ml', valgfri: false }],
  trin: ['Ryst med is i 12 sekunder.', 'Si op.'], garniture: 'mynte', allergener: [], hvorfor: 'Syre og urter.', ...mere,
});
const svar = (...o: object[]) => JSON.stringify({ format: 'cocktailskolen-opskrift', version: 1, opskrifter: o });
const ok = (t: string) => {
  const r = laesSvar(t);
  if (!r.ok) throw new Error(r.fejl);
  return r.opskrifter;
};
const fejl = (t: string) => {
  const r = laesSvar(t);
  if (r.ok) throw new Error('Burde være afvist');
  return r.fejl;
};

describe('læser svar', () => {
  it('gyldig JSON', () => {
    const [f] = ok(svar(opskrift()));
    expect(f!.udkast).toMatchObject({ navn: 'Havens gin', metode: 'ryst', kilde: null });
    expect(f!.udkast.ingredienser.map((i) => i.vare)).toEqual(['gin', 'lime']);
    expect(f!.advarsler).toEqual([]);
    expect(beregnVersion(tilVersion(f!.udkast)).genstande).toBeCloseTo(1.315, 2);
  });
  it('JSON med tekst og krølleparenteser omkring', () =>
    expect(ok(`Her er {et bud}.\n\n\`\`\`json\n${svar(opskrift({ hvorfor: 'Med } og " i' }))}\n\`\`\`\nSkål {!}`)).toHaveLength(1));
  it('flere opskrifter', () => expect(ok(svar(opskrift(), opskrift({ navn: 'To' }), opskrift({ navn: 'Tre' })))).toHaveLength(3));
  it.each(['navn', 'type', 'metode', 'ingredienser', 'trin'])('mangler %s', (felt) => {
    expect(fejl(svar(opskrift({ [felt]: undefined })))).toMatch(new RegExp(`Opskrift 1.*${felt}`));
  });
  it('manglende mængde', () => expect(fejl(svar(opskrift({ ingredienser: [{ navn: 'gin', enhed: 'ml' }] })))).toContain('mængde'));
  it('forkert enhed', () => expect(fejl(svar(opskrift({ ingredienser: [{ navn: 'gin', maengde: 2, enhed: 'oz' }] })))).toContain('oz'));
  it('top op uden mængde er i orden', () =>
    expect(ok(svar(opskrift({ ingredienser: [{ navn: 'danskvand', maengde: null, enhed: 'top op' }] })))[0]!.udkast.ingredienser[0]!.maengde).toBeNull());
  it('beholder HTML som almindelig tekst', () => expect(ok(svar(opskrift({ navn: '<img src=x onerror=alert(1)>' })))[0]!.udkast.navn).toBe('<img src=x onerror=alert(1)>'));
  it('tomt udklip', () => expect(fejl('  \n')).toContain('udklipsholderen'));
  it('tekst uden opskrift og fremmed JSON', () => {
    expect(fejl('Hej med dig')).toContain('ingen opskrift');
    expect(fejl('{"a":1}')).toContain('format');
    expect(fejl('{'.repeat(5000))).toContain('ingen opskrift');
  });
  it('importerer aldrig appens eget eksempel', () => {
    const b = bygBesked({ oensker: 'Noget friskt' });
    expect(laesSvar(b)).toMatchObject({ ok: false, egenBesked: true });
    expect(ok(`${b}\n\nSvar:\n${svar(opskrift())}`)[0]!.udkast.navn).toBe('Havens gin');
  });
  it.each(['http://a.dk', 'javascript:alert(1)', 'ikke et link', 'https://a:b@c.dk'])('fjerner kilden %s', (kilde) => {
    const [f] = ok(svar(opskrift({ kilde })));
    expect(f!.udkast.kilde).toBeNull();
    expect(f!.advarsler.join()).toContain('Kilden');
  });
  it('beholder https-kilder', () => expect(ok(svar(opskrift({ kilde: 'https://iba-world.com/x' })))[0]!.udkast.kilde).toBe('https://iba-world.com/x'));
  it('advarer om meget spiritus og ukendte ingredienser', () => {
    const a = ok(svar(opskrift({ ingredienser: [{ navn: 'gin', maengde: 60, enhed: 'ml' }, { navn: 'vodka', maengde: 40, enhed: 'ml' }, { navn: 'månestøv', maengde: 5, enhed: 'ml' }] })))[0]!.advarsler.join();
    expect(a).toContain('100 ml spiritus');
    expect(a).toContain('månestøv');
  });
  it('tilføjer glemte allergener', () =>
    expect(ok(svar(opskrift({ ingredienser: [{ navn: 'æggehvide', maengde: 20, enhed: 'ml' }] })))[0]!.udkast.allergener).toEqual(['æg']));
});

describe('dubletter', () => {
  const faste = opskrifter.map((o) => o.navn);
  it('skolens opskrifter kan ikke erstattes', () => expect(findDublet(' daiquiri', faste, [])).toEqual({ slags: 'fast' }));
  it('egne kan', () => expect(findDublet('Havens Gin', faste, [{ id: 'x', navn: 'Havens gin' }])).toEqual({ slags: 'egen', id: 'x' }));
  it('finder et ledigt navn', () => {
    expect(ledigtNavn('Daiquiri', faste)).toBe('Daiquiri (variant)');
    expect(ledigtNavn('Daiquiri', [...faste, 'daiquiri (variant)'])).toBe('Daiquiri (variant 2)');
  });
});

describe('beskeden', () => {
  it('holder sig under 4.000 tegn og beholder det vigtige', () => {
    const b = bygBesked({
      oensker: 'x'.repeat(3000), opskrift: 'y'.repeat(3000), undgaa: 'nødder', smag: ['sur', 'sød'],
      skab: skab.map((s) => s.navn), noter: Array.from({ length: 30 }, () => 'n'.repeat(500)),
    });
    expect(b.length).toBeLessThan(MAX_TEGN);
    expect(b).toContain('må ikke være i: nødder');
    expect(b).toContain('Find aldrig på en kilde');
    expect(b).toContain('"cocktailskolen-opskrift"');
  });
  it('kodes til en adresse', () => expect(new URL(claudeAdresse('Æble & "lime"')).searchParams.get('q')).toBe('Æble & "lime"'));
  it('kan bede om et nyt svar', () => expect(svarIgen('mangler navn')).toContain('Svar igen i det aftalte format'));
});
