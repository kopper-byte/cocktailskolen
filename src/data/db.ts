import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { EgenOpskrift } from '../indhold/egne';

// Brugerens data. Nye butikker tilføjes ved at hæve DB_VERSION og udvide upgrade().
// Eksisterende butikker må aldrig slettes, for så forsvinder brugerens data ved en opdatering.
const DB_NAVN = 'cocktailskolen';
const DB_VERSION = 3;

export interface Indstillinger {
  /** Fra før 2.1. Læses stadig fra gamle data, men appen følger nu altid telefonen. */
  tema: 'auto' | 'lyst' | 'moerkt';
  /** Sat, når den hurtige liste i barskabet er udfyldt eller sprunget over. */
  skabStartet: boolean;
  smag: string[];
  undgaa: string;
  /** Tidspunkt for sidste tur til Claude. 0: ingen venter. */
  ventClaude: number;
  /** Drinks, der er valgt til indkøb, og hvor mange af hver. */
  plan: Record<string, number>;
  /** Valget, som indkøbslisten sidst blev lavet ud fra. Tom: ingen liste fra planen. */
  planLagt: string;
}
export const SMAGE = ['syrligt', 'sødt', 'bittert', 'stærkt', 'friskt'];
export const STANDARD: Indstillinger = { tema: 'auto', skabStartet: false, smag: [], undgaa: '', ventClaude: 0, plan: {}, planLagt: '' };

export interface Fremskridt {
  rigtige: number;
  /** Numrene på de spørgsmål, der drillede. De kommer først igen i modulprøven. */
  forkerte: number[];
  dato: string;
  /** Kun modulprøver: hvilke punkter på tjeklisten der er krydset af. */
  /** Spørgsmål fra tidligere lektioner, der drillede i modulprøven, fx "1.2#0". */
  drillede?: string[];
  tjek?: number[];
}

export interface SkabPost {
  status: 'har' | 'naesten';
  rettet: string;
}

export interface IndkoebPost {
  navn: string;
  gruppe: 'flaske' | 'frisk' | 'basis' | 'andet';
  /** Nøgle i skab.ts. Mangler ved brugerens egne varer. */
  vare?: string;
  /** Cirka-mængde fra planen, fx "ca. 4 stk." */
  maengde?: string;
  /** Lagt på af planen, så den må også fjerne varen igen. */
  plan?: true;
  rettet: string;
}

export interface LogPost {
  /** Nøgle til skolens eller brugerens opskrift. */
  opskrift?: string;
  navn: string;
  dato: string;
  stjerner: number;
  noter: string;
  aendringer: string;
  naeste: string;
  foto: boolean;
  rettet: string;
}

export interface Butikker {
  indstillinger: unknown;
  /** Nøgle: lektion ("1.2") eller modulprøve ("modul-1"). */
  fremskridt: Fremskridt;
  skab: SkabPost;
  indkoeb: IndkoebPost;
  opskrifter: EgenOpskrift;
  logbog: LogPost;
  /** Nøgle: logbogspost. JPEG som data-URL. */
  fotos: string;
}
export type Butik = keyof Butikker;
type Skema = DBSchema & { [B in Butik]: { key: string; value: Butikker[B] } };

/** Hvilken databaseversion hver butik kom til i. */
const FRA: Record<Butik, number> = { indstillinger: 1, fremskridt: 2, skab: 3, indkoeb: 3, opskrifter: 3, logbog: 3, fotos: 3 };
export const BUTIKKER = Object.keys(FRA) as Butik[];

let forbindelse: Promise<IDBPDatabase<Skema>> | undefined;

function db() {
  forbindelse ??= openDB<Skema>(DB_NAVN, DB_VERSION, {
    upgrade(d, gammel) {
      for (const b of BUTIKKER) if (gammel < FRA[b]) d.createObjectStore(b);
    },
    blocking(_nu, _ny, e) {
      (e.target as IDBDatabase).close();
      forbindelse = undefined;
    },
    terminated() {
      forbindelse = undefined;
    },
  });
  // Et mislykket forsøg må ikke huskes, ellers kan intet gemmes, før appen genstartes.
  forbindelse.catch(() => (forbindelse = undefined));
  return forbindelse;
}

/** Safari kan tabe forbindelsen, mens appen ligger i baggrunden. Så åbnes den igen, og der prøves én gang til. */
async function medNyForbindelse<T>(goer: () => Promise<T>): Promise<T> {
  try {
    return await goer();
  } catch (e) {
    if (!['InvalidStateError', 'UnknownError'].includes((e as DOMException)?.name)) throw e;
    forbindelse = undefined;
    return goer();
  }
}

export const hentAlle = <B extends Butik>(b: B): Promise<Record<string, Butikker[B]>> =>
  medNyForbindelse(async () => {
    const tx = (await db()).transaction(b);
    const [noegler, vaerdier] = await Promise.all([tx.store.getAllKeys(), tx.store.getAll(), tx.done]);
    return Object.fromEntries(noegler.map((n, i) => [n, vaerdier[i] as Butikker[B]]));
  });

export async function hent<B extends Butik>(b: B, id: string): Promise<Butikker[B] | undefined> {
  return medNyForbindelse(async () => (await (await db()).get(b, id)) as Butikker[B] | undefined);
}

/** Skriver flere ændringer samlet: enten kommer alle med, eller også ingen. undefined sletter. */
export async function skriv(aendringer: { [B in Butik]?: Record<string, Butikker[B] | undefined> }) {
  const butikker = Object.keys(aendringer) as Butik[];
  if (!butikker.length) return;
  await medNyForbindelse(async () => {
    const tx = (await db()).transaction(butikker, 'readwrite');
    for (const b of butikker)
      for (const [id, v] of Object.entries(aendringer[b]!)) {
        const s = tx.objectStore(b);
        void (v === undefined ? s.delete(id) : s.put(v as never, id)).catch(() => {}); // fejl samles i tx.done
      }
    await tx.done;
  });
}

export function rensIndstillinger(g: Record<string, unknown>): Indstillinger {
  return {
    tema: g.tema === 'lyst' || g.tema === 'moerkt' ? g.tema : STANDARD.tema,
    skabStartet: g.skabStartet === true,
    smag: Array.isArray(g.smag) ? SMAGE.filter((s) => (g.smag as unknown[]).includes(s)) : [],
    undgaa: typeof g.undgaa === 'string' ? g.undgaa : '',
    ventClaude: typeof g.ventClaude === 'number' ? g.ventClaude : 0,
    plan: g.plan && typeof g.plan === 'object' && !Array.isArray(g.plan) ? Object.fromEntries(Object.entries(g.plan).filter(([id, n]) => id.length <= 80 && Number.isInteger(n) && n >= 1 && n <= 24).slice(0, 2000)) : {},
    planLagt: typeof g.planLagt === 'string' && g.planLagt.length < 200000 ? g.planLagt : '',
  };
}
export const hentIndstillinger = async () => rensIndstillinger(await hentAlle('indstillinger'));
export const gemIndstilling = <K extends keyof Indstillinger>(navn: K, vaerdi: Indstillinger[K]) => skriv({ indstillinger: { [navn]: vaerdi } });
export const hentFremskridt = () => hentAlle('fremskridt');
export const gemFremskridt = (id: string, f: Fremskridt) => skriv({ fremskridt: { [id]: f } });
