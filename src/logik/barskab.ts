import { skab, tilSkab, findSkabsvare } from '../indhold/skab';
import { standard } from '../indhold/opskrifter';
import type { Glas, Opskrift, Version } from '../indhold/typer';

export interface Status {
  opskrift: Opskrift;
  /** Det, der skal til, før drinken kan laves. Tom: den kan laves nu. */
  mangler: string[];
  /** Varer, der bruges i stedet for den rigtige. */
  erstattet: { fra: string; til: string }[];
  /** Mangler, men kan undværes. */
  undvaeres: string[];
}

const glasVare: Record<Glas, string> = { lavt: 'glas-lavt', hoejt: 'glas-hoejt', coupe: 'glas-coupe', martini: 'glas-coupe', cobbler: 'glas-coupe', vin: 'glas-vin', floejte: 'glas-vin', shot: 'glas-shot', kande: 'kande' };


/** Rystes, røres eller serveres den med is? En Mimosa gør ikke. */
export const brugerIs = (v: Version) => v.metode !== 'byg' || v.trin.some((t) => /\b(is|isen|isterninger)\b/i.test(t.tekst));

/** Nødvendige varer. */
export function kraever(o: Opskrift): string[] {
  const varer = standard(o)
    .ingredienser.filter((i) => !i.valgfri)
    .map((i) => tilSkab(i.vare))
    .filter((v) => v !== null);
  return [...new Set([...varer, ...(brugerIs(standard(o)) ? ['is'] : [])])];
}

function kanUndvaeres(o: Opskrift): string[] {
  const v = standard(o);
  const noedvendig = kraever(o);
  const liste = [
    ...v.ingredienser.filter((i) => i.valgfri).map((i) => tilSkab(i.vare)),
    ...(o.pynt ?? []),
    'maalebaeger',
    ...(v.metode === 'ryst' ? ['shaker', 'si'] : v.metode === 'roer' ? ['barske', 'si'] : ['barske']),
    ...(noedvendig.includes('lime') || noedvendig.includes('citron') ? ['citruspresser'] : []),
    ...(noedvendig.includes('mynte') ? ['muddler'] : []),
    glasVare[v.glas],
  ];
  return [...new Set(liste)].filter((x): x is string => x !== null && !noedvendig.includes(x));
}

const erstatninger = (o: Opskrift, vare: string) => o.udskiftninger.filter((u) => u.fra === vare && u.skab).map((u) => u.skab!);

export function status(o: Opskrift, har: ReadonlySet<string>): Status {
  const mangler: string[] = [];
  const erstattet: Status['erstattet'] = [];
  for (const v of kraever(o)) {
    if (har.has(v)) continue;
    const til = erstatninger(o, v).find((e) => har.has(e));
    if (til) erstattet.push({ fra: v, til });
    else mangler.push(v);
  }
  return { opskrift: o, mangler, erstattet, undvaeres: kanUndvaeres(o).filter((v) => !har.has(v)) };
}

const kanLaves = (os: Opskrift[], har: ReadonlySet<string>) => os.filter((o) => status(o, har).mangler.length === 0);

/** De drinks, der bliver mulige, hvis varerne lægges i skabet. */
export function aabner(os: Opskrift[], har: ReadonlySet<string>, varer: string[]): Opskrift[] {
  const nu = new Set(kanLaves(os, har));
  return kanLaves(os, new Set([...har, ...varer])).filter((o) => !nu.has(o));
}

const plads = (id: string) => skab.findIndex((v) => v.id === id);

/** Varer, der mangler, med flest nye drinks først. Ved lighed gælder det anbefalede barskabs rækkefølge. */
export function mangler(os: Opskrift[], har: ReadonlySet<string>) {
  return skab
    .filter((v) => !har.has(v.id))
    .map((vare) => ({ vare, nye: aabner(os, har, [vare.id]) }))
    .sort((a, b) => b.nye.length - a.nye.length || plads(a.vare.id) - plads(b.vare.id));
}

export interface Raad {
  varer: string[];
  nye: Opskrift[];
}

/** Det bedste næste køb: én vare, eller det mindste sæt, der åbner for noget. null: alt kan laves. */
export function raad(os: Opskrift[], har: ReadonlySet<string>): Raad | null {
  const bedst = mangler(os, har)[0];
  if (bedst && bedst.nye.length > 0) return { varer: [bedst.vare.id], nye: bedst.nye };

  const saet: string[][] = [];
  for (const o of os) {
    const m = status(o, har).mangler;
    if (!m.length) continue;
    saet.push(m);
    for (const v of m) for (const e of erstatninger(o, v)) saet.push(m.map((x) => (x === v ? e : x)));
  }
  const kandidater = saet.map((varer) => ({
    varer: [...varer].sort((a, b) => plads(a) - plads(b)),
    nye: aabner(os, har, varer),
    plads: Math.max(...varer.filter((v) => findSkabsvare(v)?.gruppe === 'flaske').map(plads), 0),
  }));
  kandidater.sort((a, b) => a.varer.length - b.varer.length || b.nye.length - a.nye.length || a.plads - b.plads);
  const k = kandidater[0];
  return k ? { varer: k.varer, nye: k.nye } : null;
}

/** "a, b og c" */
export const opremsning = (ord: string[], bindeord = 'og') =>
  ord.length < 2 ? (ord[0] ?? '') : `${ord.slice(0, -1).join(', ')} ${bindeord} ${ord.at(-1)}`;

const EGENNAVNE = new Set(['angostura', 'campari', 'aperol', 'peychaud', 'benedictine']);
/** Varens navn midt i en sætning. */
export function vareNavn(id: string): string {
  const n = findSkabsvare(id)?.navn ?? id;
  return EGENNAVNE.has(id) ? n : n.charAt(0).toLocaleLowerCase('da') + n.slice(1);
}
