import { describe, expect, it } from 'vitest';
import { opskrifter, standardVersion, udenCitrussaft } from '../src/indhold/opskrifter';
import { kraever } from '../src/logik/barskab';
import { foreslaa, oenskeNavn, styrkeNavn, type Oenske, type Styrke, type Valg } from '../src/logik/smag';

const tom: Valg = { oensker: [], styrke: null, mild: false, kunMine: false };
const alt = new Set(opskrifter.flatMap(kraever));
const find = (v: Partial<Valg>, har: ReadonlySet<string> = new Set()) => foreslaa(opskrifter, { ...tom, ...v }, har);
const ider = (v: Partial<Valg>, har?: ReadonlySet<string>) => find(v, har).map((f) => f.opskrift.id);

it('viser alle, når der ikke er valgt noget', () => expect(find({})).toHaveLength(opskrifter.length));
it('sætter dem, der rammer flest ønsker, først', () => {
  const f = find({ oensker: ['frisk', 'urter', 'bobler'] });
  expect(f[0]!.passer).toHaveLength(3);
  expect(Math.min(...f.map((x) => x.passer.length))).toBe(2);
  for (let i = 1; i < f.length; i++) expect(f[i]!.passer.length).toBeLessThanOrEqual(f[i - 1]!.passer.length);
});
it('finder de rigtige', () => {
  expect(ider({ oensker: ['bitter'], styrke: 'staerk' })).toContain('negroni');
  expect(ider({ oensker: ['kaffe', 'cremet'] }).slice(0, 5).sort()).toEqual(['b-52', 'baby-guinness', 'hot-shot', 'irish-coffee', 'white-russian']);
  expect(ider({ oensker: ['bitter'] })).not.toContain('hugo-spritz');
  expect(ider({ oensker: ['frisk'], styrke: 'let', mild: true })).toContain('hugo-spritz');
});
it('uden alkohol giver altid en udgave uden alkohol', () => {
  for (const f of find({ styrke: 'fri' })) expect(f.id).toBe('alkoholfri');
  expect(find({ styrke: 'fri' })).toHaveLength(opskrifter.length);
});
it('uden citrussaft holder, også i den alkoholfri udgave', () => {
  for (const styrke of [null, 'fri'] as const) for (const f of find({ mild: true, styrke })) expect(udenCitrussaft(f.version), f.opskrift.id).toBe(true);
});
it('kun det, jeg har, følger barskabet', () => {
  expect(ider({ kunMine: true })).toEqual([]);
  expect(ider({ kunMine: true }, alt)).toHaveLength(opskrifter.length);
  expect(ider({ kunMine: true }, new Set(['gin', 'tonic', 'is']))).toEqual(['gin-tonic']);
  for (const f of find({ styrke: 'fri' })) expect(f.mangler.join()).not.toMatch(/undefined|null|^$/);
});
it('kun drinks, der bruger is, kræver is', () => {
  const uden = opskrifter.filter((o) => !kraever(o).includes('is')).map((o) => o.id);
  expect(uden.sort()).toEqual(['b-52', 'baby-guinness', 'flatliner', 'hot-shot', 'irish-coffee', 'jagerbomb', 'kir', 'mimosa', 'pickleback', 'slippery-nipple', 'tequila-salt-lime', 'tequila-slammer']);
});
it('uopfordret bitterhed rykker ned', () => {
  const x = ider({ oensker: ['frugt', 'frisk'] }, alt);
  expect(x.indexOf('mimosa')).toBeLessThan(x.indexOf('garibaldi'));
});
describe('alle enkelte ønsker og styrker', () => {
  it.each(Object.keys(oenskeNavn) as Oenske[])('%s har mindst to forslag', (x) => expect(find({ oensker: [x] }).length).toBeGreaterThanOrEqual(2));
  it.each(Object.keys(styrkeNavn) as Styrke[])('%s har mindst fire forslag', (s) => expect(find({ styrke: s }).length).toBeGreaterThanOrEqual(4));
  it('styrkerne deler drinksene uden overlap', () => {
    const n = (['let', 'mellem', 'staerk'] as const).flatMap((s) => ider({ styrke: s }));
    expect(new Set(n).size).toBe(n.length);
    expect(n.length).toBe(opskrifter.filter((o) => standardVersion(o) !== 'alkoholfri').length);
  });
});
