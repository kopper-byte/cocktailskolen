import { describe, expect, it } from 'vitest';
import { flere } from '../src/indhold/flere';
import { kendte } from '../src/indhold/kendte';
import { roede } from '../src/indhold/roede';
import { tavlen } from '../src/indhold/tavlen';
import { nye } from '../src/indhold/nye';
import { mettesDrinks } from '../src/indhold/mette';
import { findOpskrift, opskrifter, standard, udenCitrussaft } from '../src/indhold/opskrifter';
import { findLektion } from '../src/indhold/skole';
import { findSkabsvare } from '../src/indhold/skab';
import { flaskerI } from '../src/komponenter/Scene';
import { gaetFarve, harUdseende } from '../src/komponenter/DrinkTegning';

// Facit: afskrift fra iba-world.com den 24. december 2026. Må ikke hentes fra datafilen.
const facit: Record<string, [string, string]> = {
  'moscow-mule': ['45 vodka | 120 ingefaeroel | 10 lime', 'byg'],
  cosmopolitan: ['40 vodka | 15 triple-sec | 15 lime | 30 tranebaerjuice', 'ryst'],
  paloma: ['50 tequila | 5 lime | et nip salt | 100 grapesodavand', 'byg'],
  'mai-tai': ['30 lagret-rom | 30 moerk-rom | 15 triple-sec | 15 mandelsirup | 30 lime | 7.5 sirup', 'ryst'],
  'dark-n-stormy': ['100 ingefaeroel | 60 moerk-rom', 'byg'],
  boulevardier: ['45 bourbon | 30 campari | 30 soed-vermouth', 'roer'],
  americano: ['30 campari | 30 soed-vermouth | et skvæt danskvand', 'byg'],
  sazerac: ['50 cognac | 10 absint | 1 stk sukker | 2 stænk peychaud', 'roer'],
  'vieux-carre': ['30 rye | 30 cognac | 30 soed-vermouth | 1 barske benedictine | 2 stænk peychaud', 'roer'],
  bellini: ['100 prosecco | 50 fersken', 'byg'],
  // Afskrift fra iba-world.com den 26. december 2026
  'french-75': ['30 gin | 15 citron | 15 sirup | 60 prosecco', 'ryst'],
  'white-lady': ['40 gin | 30 triple-sec | 20 citron', 'ryst'],
  'clover-club': ['45 gin | 15 hindbaersirup | 15 citron | et par dråber aeg', 'ryst'],
  'bees-knees': ['52.5 gin | 2 tsk honningsirup | 22.5 citron | 22.5 appelsinjuice', 'ryst'],
  'south-side': ['60 gin | 30 citron | 15 sirup | 6 blade mynte | et par dråber aeg', 'ryst'],
  'gin-fizz': ['45 gin | 30 citron | 10 sirup | et skvæt danskvand', 'ryst'],
  'tommys-margarita': ['60 tequila | 30 lime | 30 agavesirup', 'ryst'],
  'tequila-sunrise': ['45 tequila | 90 appelsinjuice | 15 grenadine', 'byg'],
  'jungle-bird': ['45 moerk-rom | 22.5 campari | 45 ananasjuice | 15 lime | 15 sirup', 'ryst'],
  caipirinha: ['60 cachaca | 1 stk lime | 4 tsk sukker', 'byg'],
  'sea-breeze': ['40 vodka | 120 tranebaerjuice | 30 grapejuice', 'byg'],
  'black-russian': ['50 vodka | 20 kaffelikoer', 'byg'],
  'mint-julep': ['60 bourbon | 4 kviste mynte | 1 tsk sukker | 2 tsk vand', 'byg'],
  garibaldi: ['45 campari | 120 appelsinjuice', 'byg'],
  mimosa: ['75 appelsinjuice | 75 prosecco', 'byg'],
  kir: ['90 hvidvin | 10 solbaerlikoer', 'byg'],
  'porn-star-martini': ['50 vaniljevodka | 20 passionslikoer | 50 passionsfrugt | 2 barske vaniljesukker | 50 prosecco', 'ryst'],
  'sex-on-the-beach': ['40 vodka | 20 ferskenlikoer | 40 appelsinjuice | 40 tranebaerjuice', 'byg'],
  'bloody-mary': ['45 vodka | 90 tomatjuice | 15 citron | 2 stænk worcestersauce | efter smag tabasco', 'roer'],
  'lemon-drop-martini': ['30 vodka | 20 triple-sec | 15 citron', 'ryst'],
  'french-martini': ['45 vodka | 15 hindbaerlikoer | 15 ananasjuice', 'ryst'],
  'long-island-iced-tea': ['15 vodka | 15 tequila | 15 lys-rom | 15 gin | 15 triple-sec | 25 citron | 30 sirup | fyld op med cola', 'byg'],
  'gin-basil-smash': ['60 gin | 22.5 citron | 22.5 sirup | 10 blade basilikum', 'ryst'],
  bramble: ['50 gin | 25 citron | 12.5 sirup | 15 brombaerlikoer', 'ryst'],
  aviation: ['45 gin | 15 maraschino | 15 citron | 1 barske violetlikoer', 'ryst'],
  'last-word': ['22.5 gin | 22.5 chartreuse | 22.5 maraschino | 22.5 lime', 'ryst'],
  vesper: ['45 gin | 15 vodka | 7.5 lillet', 'ryst'],
  'singapore-sling': ['30 gin | 15 kirsebaerlikoer | 7.5 triple-sec | 7.5 benedictine | 120 ananasjuice | 15 lime | 10 grenadine | 1 stænk angostura', 'ryst'],
  'cuba-libre': ['50 lys-rom | 120 cola | 10 lime', 'byg'],
  'old-cuban': ['8 blade mynte | 45 lagret-rom | 22.5 lime | 30 sirup | 2 stænk angostura | 60 prosecco', 'ryst'],
  'hemingway-special': ['60 lys-rom | 40 grapejuice | 15 maraschino | 15 lime', 'ryst'],
  penicillin: ['60 skotsk-whisky | 7.5 roeget-whisky | 22.5 citron | 22.5 honningsirup | 3 stk ingefaer', 'ryst'],
  'new-york-sour': ['60 bourbon | 22.5 sirup | 30 citron | et par dråber aeg | 15 roedvin', 'ryst'],
  'irish-coffee': ['50 irsk-whiskey | 120 kaffe | 50 floede | 1 tsk sukker', 'byg'],
  alexander: ['30 cognac | 30 kakaolikoer | 30 floede', 'ryst'],
  'pisco-sour': ['60 pisco | 30 citron | 20 sirup | 1 stk aeg', 'ryst'],
};
const alleNye = [...flere, ...nye, ...kendte, ...tavlen, ...roede];
it('kun de kontrollerede står som bekræftet', () => {
  expect(alleNye.filter((o) => o.versioner.iba).map((o) => o.id).sort()).toEqual(Object.keys(facit).sort());
  for (const o of alleNye) for (const [v, d] of Object.entries(o.versioner)) expect(d.verificeret, `${o.id}/${v}`).toBe(v === 'iba');
});
describe.each(Object.entries(facit))('%s', (id, [maal, metode]) => {
  it('har IBA-målene', () => {
    const v = findOpskrift(id)!.versioner.iba!;
    expect(v.ingredienser.map((i) => `${i.omtrent ?? `${i.maengde}${i.enhed === 'ml' ? '' : ` ${i.enhed}`}`} ${i.vare}`).join(' | ')).toBe(maal);
    expect(v.metode).toBe(metode);
    expect(v.kilde).toBe(`https://iba-world.com/iba-cocktail/${id}/`);
  });
});
it('alle er ekstra, har unikt navn, en lektion og en tegning', () => {
  expect(alleNye).toHaveLength(68);
  for (const o of alleNye) {
    expect(o.ekstra).toBe(true);
    expect(findLektion(o.lektion), o.id).toBeDefined();
    for (const p of o.pynt ?? []) expect(findSkabsvare(p), p).toBeDefined();
    for (const u of o.udskiftninger) if (u.skab) expect(findSkabsvare(u.skab), u.skab).toBeDefined();
  }
  for (const o of opskrifter) expect(harUdseende(o.id), o.id).toBe(true);
  expect(new Set(opskrifter.map((o) => o.id)).size).toBe(opskrifter.length);
  expect(new Set(opskrifter.map((o) => o.navn)).size).toBe(opskrifter.length);
});
it('Mettes nye forslag er uden citrussaft i alle udgaver', () => {
  for (const id of ['rom-hyld', 'bellini', 'gin-hyld', 'fersken-mynte', 'pina-colada', 'hindbaer-spritz', 'alexander', 'irish-coffee', 'white-russian', 'slippery-nipple', 'baby-guinness']) {
    expect(mettesDrinks.some((m) => m.id === id)).toBe(true);
    for (const v of Object.values(findOpskrift(id)!.versioner)) expect(udenCitrussaft(v), id).toBe(true);
  }
});
it('farver kan gættes for alle udgaver', () => {
  for (const o of opskrifter) for (const v of Object.values(o.versioner)) for (const f of gaetFarve(v)) expect(f).toMatch(/^#[0-9a-f]{6}$/);
  expect(gaetFarve({ ...standard(findOpskrift('negroni')!), ingredienser: [] })[0]).toMatch(/^#[0-9a-f]{6}$/);
});
it('gæsterne bærer højst tre flasker, og kun når der er noget at bære', () => {
  expect(flaskerI(findOpskrift('negroni')!.versioner.iba!)).toHaveLength(3);
  expect(flaskerI(findOpskrift('agurk-lime')!.versioner.alkoholfri!)).toHaveLength(0);
  for (const o of opskrifter) for (const v of Object.values(o.versioner)) expect(flaskerI(v).length).toBeLessThanOrEqual(3);
});
it('Mette kan lide dem her, så de er ikke gæt', () => {
  for (const id of ['alexander', 'irish-coffee', 'kongen-af-danmark', 'astronaut', 'rom-cola']) expect(mettesDrinks.find((m) => m.id === id)).not.toHaveProperty('gaet');
});
it('hele tavlen er med, og de nye siger, at målene er skolens', () => {
  for (const id of ['wild-wild-west', 'havtorn', 'espresso-martini', 'white-russian', 'gin-tonic', 'irish-coffee', 'dark-n-stormy']) expect(findOpskrift(id), id).toBeDefined();
  for (const o of tavlen) expect(o.versioner.skole!.noter!.join(' ')).toMatch(/målene er skolens bud/);
  expect(mettesDrinks.some((m) => tavlen.some((o) => o.id === m.id))).toBe(false);
});
it('de røde ligger bag Mettes knap, og den udgave, der vises først, er uden citrussaft', () => {
  for (const o of roede) {
    expect(mettesDrinks.some((m) => m.id === o.id), o.id).toBe(true);
    expect(udenCitrussaft(standard(o)), o.id).toBe(true);
  }
});
