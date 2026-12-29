import { ENHEDER, tilVersion, type EgenIngrediens, type OpskriftUdkast } from '../indhold/egne';
import type { Glas, Metode } from '../indhold/typer';
import { varer } from '../indhold/varer';
import { genkend } from './genkend';

/* ---------- Ud: beskeden til Claude ---------- */

export const MAX_TEGN = 4000;
const KENDEORD = 'Besked fra appen Cocktailskolen';

const FORMAT = `Svar på dansk med en kort forklaring og derefter præcis én JSON-kodeblok i formatet nedenfor. Giv 1-3 opskrifter, hver til én drink, med mål i ml.
{"format":"cocktailskolen-opskrift","version":1,"opskrifter":[{"navn":"Eksempel","type":"eget-forslag","kilde":null,"metode":"ryst","glas":"coupe","ingredienser":[{"navn":"gin","maengde":50,"enhed":"ml","valgfri":false}],"trin":["Ryst med is.","Si op i et koldt glas."],"garniture":"citronskal","allergener":[],"hvorfor":"Kort forklaring"}]}
Regler:
- type: "kendt", hvis det er en kendt opskrift, ellers "eget-forslag".
- kilde: https-adressen, hvis du har slået opskriften op, ellers null. Find aldrig på en kilde.
- metode: ryst, rør eller byg. glas: lavt, højt, coupe, martini eller vin.
- enhed: ml, stænk, barske, tsk, stk, blade eller top op. Ved "top op" må maengde være null.
- Skriv alle allergener, du kender til, i ingredienserne.`;

export interface Oenske {
  oensker: string;
  opskrift?: string;
  skab?: string[];
  smag?: string[];
  undgaa?: string;
  noter?: string[];
}

/** Fjerner halve emojier. En adresse kan ikke bygges med dem i. */
/** Et navn fra husstanden skal ikke ud af appen, heller ikke når det står i en note eller en drinks navn. */
const udenNavn = (s: string) => s.replace(/(?<!\p{L})mette(s?)(?!\p{L})/giu, (_, s) => (s ? 'gæstens' : 'gæsten'));
const hel = (s: string) => s.replace(/\p{Cs}/gu, '');
const kort = (s: string, n: number) => (s.length > n ? hel(s.slice(0, n - 1)).trimEnd() + '…' : s);

/** Bygger beskeden. Bliver den for lang, ryger logbogsnoterne først og derefter enden af varelisten. */
export function bygBesked(o: Oenske): string {
  const byg = (noter: string[], skab: string[]) =>
    [
      `${KENDEORD}. Du er en erfaren bartender og hjælper mig med en drink.`,
      `Mit ønske: ${kort(o.oensker.trim(), 700)}`,
      o.undgaa?.trim() && `VIGTIGT, må ikke være i: ${kort(o.undgaa.trim(), 250)}. Er du i tvivl om en ingrediens, så udelad den, og sig det.`,
      o.opskrift && `Opskriften, det handler om: ${kort(o.opskrift, 500)}`,
      o.smag?.length && `Jeg kan lide: ${o.smag.join(', ')}.`,
      skab.length && `Jeg har: ${skab.join(', ')}.`,
      noter.length && `Fra min logbog:\n${noter.map((n) => `- ${kort(n, 200)}`).join('\n')}`,
      FORMAT,
    ]
      .filter((x) => typeof x === 'string')
      .map(udenNavn)
      .filter(Boolean)
      .join('\n\n');

  const noter = [...(o.noter ?? [])];
  const skab = [...(o.skab ?? [])];
  let tekst = byg(noter, skab);
  while (tekst.length >= MAX_TEGN && noter.length) (noter.pop(), (tekst = byg(noter, skab)));
  while (tekst.length >= MAX_TEGN && skab.length) (skab.pop(), (tekst = byg(noter, skab)));
  return tekst;
}

export const claudeAdresse = (besked: string) => `https://claude.ai/new?q=${encodeURIComponent(hel(besked))}`;

export const svarIgen = (fejl: string) => `${KENDEORD}. Svar igen i det aftalte format. Appen kunne ikke læse svaret: ${udenNavn(fejl)}\n\n${FORMAT}`;

/* ---------- Tilbage: læs svaret. Alt herfra er utroværdige data. ---------- */

export interface Fundet {
  udkast: OpskriftUdkast;
  advarsler: string[];
}
export type Laest = { ok: true; opskrifter: Fundet[] } | { ok: false; fejl: string; egenBesked?: true };

const METODER: Record<string, Metode> = { ryst: 'ryst', rør: 'roer', roer: 'roer', byg: 'byg' };
const GLAS: Record<string, Glas> = {
  shot: 'shot', shotglas: 'shot', lavt: 'lavt', 'lavt glas': 'lavt', højt: 'hoejt', hoejt: 'hoejt', 'højt glas': 'hoejt', highball: 'hoejt',
  coupe: 'coupe', cocktailglas: 'coupe', martini: 'martini', martiniglas: 'martini', vin: 'vin', vinglas: 'vin', cobbler: 'cobbler', champagneglas: 'floejte', floejte: 'floejte', fløjte: 'floejte', champagnefløjte: 'floejte', cobblerglas: 'cobbler',
};
const MAX_TEKST = 200_000;

/** Slår kun op i tabellens egne ord, aldrig i det, alle objekter har med fra fødslen. */
const slaaOp = <T,>(tabel: Record<string, T>, ord: string): T | undefined => {
  const k = ord.trim().toLocaleLowerCase('da');
  return Object.hasOwn(tabel, k) ? tabel[k] : undefined;
};

class Fejl extends Error {}
const objekt = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

function tekst(v: unknown, felt: string, max: number, maaTom = false): string {
  if (v === undefined || v === null) {
    if (maaTom) return '';
    throw new Fejl(`mangler ${felt}`);
  }
  if (typeof v !== 'string') throw new Fejl(`${felt} skal være tekst`);
  const t = hel(v).trim();
  if (!t.replace(/[\p{Cf}\s]/gu, '') && !maaTom) throw new Fejl(`mangler ${felt}`);
  if (t.length > max) throw new Fejl(`${felt} er for lang`);
  return t;
}

function liste(v: unknown, felt: string, min: number, max: number): unknown[] {
  if (v === undefined || v === null) {
    if (min === 0) return [];
    throw new Fejl(`mangler ${felt}`);
  }
  if (!Array.isArray(v)) throw new Fejl(`${felt} skal være en liste`);
  if (v.length < min) throw new Fejl(`mangler ${felt}`);
  if (v.length > max) throw new Fejl(`har for mange ${felt} (højst ${max})`);
  return v;
}

export function sikkerKilde(v: unknown): string | null {
  if (typeof v !== 'string' || v.length > 500) return null;
  try {
    const u = new URL(v);
    return u.protocol === 'https:' && !u.username && !u.password ? u.href : null;
  } catch {
    return null;
  }
}

function ingrediens(v: unknown, nr: number): EgenIngrediens {
  if (!objekt(v)) throw new Fejl(`ingrediens ${nr} kan ikke læses`);
  const navn = tekst(v.navn, `navnet på ingrediens ${nr}`, 80);
  const enhed = ENHEDER.find((e) => e === v.enhed);
  if (!enhed) throw new Fejl(`"${navn}" har en enhed, appen ikke kender${typeof v.enhed === 'string' ? `: ${v.enhed.slice(0, 20)}` : ''}`);
  let maengde: number | null = null;
  if (enhed !== 'top op' || (v.maengde !== null && v.maengde !== undefined)) {
    if (typeof v.maengde !== 'number' || !Number.isFinite(v.maengde) || v.maengde <= 0 || v.maengde > 2000)
      throw new Fejl(`"${navn}" mangler en brugbar mængde`);
    maengde = v.maengde;
  }
  if (v.valgfri !== undefined && typeof v.valgfri !== 'boolean') throw new Fejl(`"${navn}": valgfri skal være true eller false`);
  const procent = typeof v.procent === 'number' && v.procent >= 0 && v.procent <= 96 ? v.procent : undefined;
  return { navn, maengde, enhed, valgfri: v.valgfri === true, vare: typeof v.vare === 'string' && Object.hasOwn(varer, v.vare) ? v.vare : genkend(navn), ...(procent !== undefined && { procent }) };
}

/** Kontrollerer én opskrift. Kaster Fejl med en tekst, der kan vises. */
export function validerOpskrift(v: unknown): Fundet {
  if (!objekt(v)) throw new Fejl('kan ikke læses');
  const advarsler: string[] = [];
  const navn = tekst(v.navn, 'navn', 80).replace(/\s+/g, ' ');
  if (v.type !== 'kendt' && v.type !== 'eget-forslag') throw new Fejl('type skal være "kendt" eller "eget-forslag"');
  const metode = typeof v.metode === 'string' ? slaaOp(METODER, v.metode) : undefined;
  if (!metode) throw new Fejl('metode skal være ryst, rør eller byg');
  let glas = typeof v.glas === 'string' ? slaaOp(GLAS, v.glas) : undefined;
  if (!glas) {
    glas = metode === 'byg' ? 'hoejt' : 'coupe';
    advarsler.push('Appen kender ikke glasset i opskriften og har valgt et, der passer til metoden.');
  }
  const kilde = sikkerKilde(v.kilde);
  if (v.kilde !== null && v.kilde !== undefined && v.kilde !== '' && !kilde) advarsler.push('Kilden var ikke et gyldigt https-link og er fjernet.');

  const ingredienser = liste(v.ingredienser, 'ingredienser', 1, 15).map((x, i) => ingrediens(x, i + 1));
  const udkast: OpskriftUdkast = {
    navn,
    type: v.type,
    kilde,
    metode,
    glas,
    ingredienser,
    trin: liste(v.trin, 'trin', 1, 15).map((x, i) => tekst(x, `trin ${i + 1}`, 500)),
    garniture: tekst(v.garniture, 'garniture', 120, true),
    allergener: liste(v.allergener, 'allergener', 0, 40).map((x) => tekst(x, 'allergen', 60)),
    hvorfor: tekst(v.hvorfor, 'hvorfor', 1000, true),
  };
  // Allergener fra varer, appen kender, kommer med, også når svaret glemmer dem.
  for (const i of ingredienser)
    for (const a of (i.vare && varer[i.vare]?.allergener) || [])
      if (!udkast.allergener.some((b) => rens(b) === a)) udkast.allergener.push(a);
  return { udkast, advarsler: [...advarsler, ...maengdeAdvarsler(udkast)] };
}

export function maengdeAdvarsler(u: OpskriftUdkast): string[] {
  const ud: string[] = [];
  const v = tilVersion(u);
  // Spiritus er her varer på mindst 20 % alkohol.
  const spiritus = v.ingredienser.reduce((s, i) => s + ((i.procent ?? varer[i.vare]?.procent ?? 0) >= 20 ? (i.enhed === 'ml' ? (i.maengde ?? 0) : (i.skoenMl ?? 0)) : 0), 0);
  if (spiritus > 90) ud.push(`Der er ${Math.round(spiritus)} ml spiritus i én drink. Det er usædvanligt meget. Er opskriften til flere?`);
  for (const i of u.ingredienser) {
    const m = i.maengde ?? 0;
    if ((i.procent ?? varer[i.vare ?? '']?.procent ?? 0) >= 20 && ['stk', 'blade'].includes(i.enhed)) ud.push(`${m} ${i.enhed} ${i.navn} kan ikke regnes om til styrke. Styrken er derfor for lav.`);
    if (((i.enhed === 'ml' || i.enhed === 'top op') && m > 250) || (i.enhed === 'stænk' && m > 8) || ((i.enhed === 'barske' || i.enhed === 'tsk') && m > 6))
      ud.push(`${m} ${i.enhed} ${i.navn} er usædvanligt meget til én drink.`);
  }
  const ukendte = u.ingredienser.filter((i) => !i.vare && i.procent === undefined).map((i) => i.navn);
  if (ukendte.length) ud.push(`Appen kender ikke: ${ukendte.join(', ')}. De tæller ikke med i styrken, og allergener kan mangle.`);
  return ud;
}

/** Finder afsluttede {...}-blokke i en tekst og prøver at læse dem som JSON. */
function findJson(t: string): unknown[] {
  const ud: unknown[] = [];
  let forsoeg = 0;
  for (let start = t.indexOf('{'); start !== -1 && forsoeg < 200; start = t.indexOf('{', start + 1), forsoeg++) {
    let dybde = 0;
    let iTekst = false;
    for (let i = start; i < t.length; i++) {
      const c = t[i];
      if (iTekst) {
        if (c === '\\') i++;
        else if (c === '"') iTekst = false;
      } else if (c === '"') iTekst = true;
      else if (c === '{') dybde++;
      else if (c === '}' && --dybde === 0) {
        try {
          ud.push(JSON.parse(t.slice(start, i + 1)));
          start = i;
        } catch {
          // Ikke JSON. Prøv fra næste krølleparentes.
        }
        break;
      }
    }
  }
  return ud;
}

export function laesSvar(raa: string): Laest {
  const t = raa.trim();
  if (!t) return { ok: false, fejl: 'Der er ikke noget på udklipsholderen. Tryk på kopiér ved kodeblokken i Claude, og prøv igen.' };
  if (t.length > MAX_TEKST) return { ok: false, fejl: 'Teksten er for lang. Kopiér kun kodeblokken.' };

  const alle = findJson(t);
  const blokke = alle.filter((b): b is Record<string, unknown> => objekt(b) && b.format === 'cocktailskolen-opskrift');
  // Appens egen besked indeholder et eksempel. Det må aldrig blive importeret.
  const erEksempel = (o: unknown) => objekt(o) && o.navn === 'Eksempel' && o.hvorfor === 'Kort forklaring';
  const svar = blokke.filter((b) => !(Array.isArray(b.opskrifter) && b.opskrifter.length > 0 && b.opskrifter.every(erEksempel)));
  if (!svar.length) {
    if (blokke.length || t.includes(KENDEORD))
      return { ok: false, egenBesked: true, fejl: 'Det er din egen besked til Claude, ikke svaret. Tryk på kopiér ved kodeblokken i Claudes svar, og prøv igen.' };
    return { ok: false, fejl: alle.length ? 'Der er en kodeblok, men den er ikke i appens format.' : 'Der er ingen opskrift i teksten. Kopiér kodeblokken fra Claudes svar.' };
  }
  // Er der flere kodeblokke, tages alle med. Går en navngiven opskrift igen, gælder den sidste.
  const laest = svar.map(laesBlok);
  const fundne = new Map<string, Fundet>();
  for (const l of laest) if (l.ok) for (const f of l.opskrifter) fundne.set(rens(f.udkast.navn), f);
  if (!fundne.size) return laest.at(-1)!;
  if (fundne.size > 10) return { ok: false, fejl: 'Der er for mange opskrifter i svaret. Højst 10 ad gangen.' };
  const opskrifter = [...fundne.values()];
  if (laest.some((l) => !l.ok)) opskrifter[0]!.advarsler.push('En anden kodeblok i svaret kunne ikke læses og er sprunget over.');
  return { ok: true, opskrifter };
}

function laesBlok(svar: Record<string, unknown>): Laest {
  if (svar.version !== 1) return { ok: false, fejl: 'Svaret bruger en version af formatet, som appen ikke kender.' };
  if (!Array.isArray(svar.opskrifter) || !svar.opskrifter.length) return { ok: false, fejl: 'Svaret indeholder ingen opskrifter.' };
  if (svar.opskrifter.length > 10) return { ok: false, fejl: 'Der er for mange opskrifter i svaret. Højst 10 ad gangen.' };

  const opskrifter: Fundet[] = [];
  for (const [i, o] of svar.opskrifter.entries()) {
    try {
      opskrifter.push(validerOpskrift(udenProcent(o)));
    } catch (e) {
      if (!(e instanceof Fejl)) throw e;
      const navn = objekt(o) && typeof o.navn === 'string' ? ` ("${o.navn.slice(0, 40)}")` : '';
      return { ok: false, fejl: `Opskrift ${i + 1}${navn}: ${e.message}.` };
    }
  }
  return { ok: true, opskrifter };
}

/** Styrke og varenøgle er ikke en del af formatet. Kom de med udefra, kunne de slå advarsler og allergener fra. */
const udenProcent = (o: unknown): unknown =>
  objekt(o) && Array.isArray(o.ingredienser) ? { ...o, ingredienser: o.ingredienser.map((i: unknown) => (objekt(i) ? { ...i, procent: undefined, vare: undefined } : i)) } : o;

/** Samme kontrol til brugerens egen formular. */
export function proevUdkast(v: unknown): { ok: true; fundet: Fundet } | { ok: false; fejl: string } {
  try {
    return { ok: true, fundet: validerOpskrift(v) };
  } catch (e) {
    if (e instanceof Fejl) return { ok: false, fejl: `Opskriften ${/^(mangler|har) /.test(e.message) ? '' : 'har en fejl: '}${e.message}.` };
    throw e;
  }
}

/** Usynlige tegn og ekstra mellemrum må ikke få to ens navne til at se forskellige ud for appen. */
const rens = (s: string) => s.normalize('NFKC').replace(/[\p{Cf}\p{Default_Ignorable_Code_Point}\u2800]/gu, '').replace(/\s+/g, ' ').trim().toLocaleLowerCase('da');
const ens = (a: string, b: string) => rens(a) === rens(b);

/** Findes navnet? Skolens opskrifter kan aldrig erstattes. */
export function findDublet(navn: string, faste: string[], egne: { id: string; navn: string }[]): { slags: 'fast' } | { slags: 'egen'; id: string } | null {
  if (faste.some((f) => ens(f, navn))) return { slags: 'fast' };
  const e = egne.find((x) => ens(x.navn, navn));
  return e ? { slags: 'egen', id: e.id } : null;
}

export function ledigtNavn(navn: string, optaget: string[]): string {
  for (let n = 1; ; n++) {
    const forslag = `${navn} (variant${n > 1 ? ` ${n}` : ''})`;
    if (!optaget.some((o) => ens(o, forslag))) return forslag;
  }
}
