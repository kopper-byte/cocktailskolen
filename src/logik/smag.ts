import { standard, standardVersion, udenCitrussaft } from '../indhold/opskrifter';
import { findSkabsvare, tilSkab } from '../indhold/skab';
import type { Opskrift, Version, VersionId } from '../indhold/typer';
import { varer } from '../indhold/varer';
import { brugerIs, status, vareNavn } from './barskab';

export type Grundsmag = 'sur' | 'soed' | 'bitter' | 'frisk';
export type Note = 'frugt' | 'urter' | 'bobler' | 'krydret' | 'kaffe' | 'cremet';
export type Oenske = Grundsmag | Note;
export type Styrke = 'fri' | 'let' | 'mellem' | 'staerk';

export const oenskeNavn: Record<Oenske, string> = {
  frisk: 'Frisk', soed: 'Sød', sur: 'Syrlig', bitter: 'Bitter',
  frugt: 'Frugt', urter: 'Mynte og urter', bobler: 'Bobler', krydret: 'Krydderi', kaffe: 'Kaffe', cremet: 'Cremet',
};
export const styrkeNavn: Record<Styrke, string> = { fri: 'Uden alkohol', let: 'Let', mellem: 'Mellem', staerk: 'Stærk' };

/** Smagsnoterne læses ud af ingredienserne, så de altid passer til opskriften. */
const noter: Record<Note, string[]> = {
  frugt: ['abrikossirup', 'appelsinsodavand', 'pisang-ambon', 'mangosirup', 'blaa-curacao', 'roed-sodavand', 'ribsbrus', 'havtornbrus', 'jordbaeris', 'havtornis', 'fersken', 'tranebaerjuice', 'ananasjuice', 'appelsinjuice', 'grapejuice', 'grapesodavand', 'hindbaersirup', 'grenadine', 'solbaerlikoer', 'limoncello', 'druesaft', 'kirsebaersaft', 'passionsfrugt', 'passionslikoer', 'ferskenlikoer', 'hindbaerlikoer', 'brombaerlikoer', 'kirsebaerlikoer', 'brombaer', 'ferskenjuice', 'aeble'],
  urter: ['mynte', 'basilikum', 'chartreuse', 'violetlikoer', 'hyldeblomst', 'agurk', 'benedictine', 'enebaer', 'enebaer-te', 'toer-vermouth'],
  bobler: ['prosecco', 'danskvand', 'tonic', 'ingefaeroel', 'grapesodavand', 'alkoholfri-bobler', 'cola', 'citronsodavand', 'energidrik', 'ribsbrus', 'havtornbrus', 'roed-sodavand', 'appelsinsodavand'],
  krydret: ['pernod', 'tabasco', 'sambuca', 'jaegermeister', 'ingefaer', 'worcestersauce', 'ingefaeroel', 'angostura', 'peychaud', 'absint', 'benedictine', 'rye', 'stjerneanis'],
  kaffe: ['espresso', 'kaffe', 'kaffelikoer'],
  cremet: ['irsk-floedelikoer', 'kokoscreme', 'floede'],
};
/** Fra og med 3 af 5 kan man tydeligt smage det. */
const TYDELIG = 3;
const erNote = (x: Oenske): x is Note => x in noter;
const rammer = (o: Opskrift, v: Version, x: Oenske) => (erNote(x) ? v.ingredienser.some((i) => !i.valgfri && noter[x].includes(i.vare)) : o.smag[x] >= TYDELIG);
const styrkeAf = (o: Opskrift): Styrke => (standardVersion(o) === 'alkoholfri' ? 'fri' : o.smag.staerk <= 2 ? 'let' : o.smag.staerk === 3 ? 'mellem' : 'staerk');

export interface Valg {
  oensker: Oenske[];
  styrke: Styrke | null;
  /** Ingen saft af citron, lime eller appelsin. */
  mild: boolean;
  /** Kun drinks, der kan laves med det, der står i skabet. */
  kunMine: boolean;
}
export interface Forslag {
  opskrift: Opskrift;
  id: VersionId;
  version: Version;
  passer: Oenske[];
  mangler: string[];
}

const manglerI = (o: Opskrift, id: VersionId, v: Version, har: ReadonlySet<string>): string[] => {
  if (id === standardVersion(o)) return status(o, har).mangler.map(vareNavn);
  const ud = v.ingredienser.filter((i) => !i.valgfri && i.vare !== 'vand').map((i) => ({ skab: tilSkab(i.vare)!, vare: i.vare }));
  const navne = ud.filter((x) => !har.has(x.skab)).map((x) => (findSkabsvare(x.skab) ? vareNavn(x.skab) : varer[x.vare]!.navn));
  return [...new Set([...navne, ...(har.has('is') || !brugerIs(v) ? [] : [vareNavn('is')])])];
};

/** Drinks, der passer. Flest ramte ønsker først, og derefter dem, der mangler mindst i skabet. */
export function foreslaa(os: Opskrift[], valg: Valg, har: ReadonlySet<string>): Forslag[] {
  const ud: (Forslag & { tydeligt: number })[] = [];
  for (const o of os) {
    const egen = styrkeAf(o);
    if (valg.styrke && valg.styrke !== 'fri' && egen !== valg.styrke) continue;
    const id: VersionId = valg.styrke === 'fri' ? 'alkoholfri' : standardVersion(o);
    const version = valg.styrke === 'fri' ? o.versioner.alkoholfri : standard(o);
    if (!version || (valg.mild && !udenCitrussaft(version))) continue;
    const passer = valg.oensker.filter((x) => rammer(o, version, x));
    if (valg.oensker.length && !passer.length) continue;
    const mangler = manglerI(o, id, version, har);
    if (valg.kunMine && mangler.length) continue;
    // Smager drinken tydeligt af noget bittert eller surt, man ikke har bedt om, rykker den ned.
    const uoensket = (['bitter', 'sur'] as const).filter((x) => !valg.oensker.includes(x) && o.smag[x] > TYDELIG).length;
    const tydeligt = passer.reduce((s, x) => s + (erNote(x) ? 4 : o.smag[x]), 0) - uoensket * 3 + (valg.styrke === 'fri' && egen === 'fri' ? 1 : 0);
    ud.push({ opskrift: o, id, version, passer, mangler, tydeligt });
  }
  // Rammer nogen det hele, vises derudover kun dem, der er ét ønske fra. Ellers dem, der kommer tættest på.
  const flest = Math.max(0, ...ud.map((f) => f.passer.length));
  const graense = flest === valg.oensker.length ? flest - 1 : flest;
  return ud
    .filter((f) => f.passer.length >= graense)
    .sort((a, b) => b.passer.length - a.passer.length || Number(a.mangler.length > 0) - Number(b.mangler.length > 0) || b.tydeligt - a.tydeligt || a.mangler.length - b.mangler.length || a.opskrift.navn.localeCompare(b.opskrift.navn, 'da'))
    .map(({ tydeligt: _, ...f }) => f);
}
