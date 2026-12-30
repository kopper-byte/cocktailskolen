import { findOpskrift, opskrifter } from '../indhold/opskrifter';
import { findSkabsvare } from '../indhold/skab';
import { genkend } from '../logik/genkend';
import { findDublet, ledigtNavn, proevUdkast } from '../logik/claude';
import { BUTIKKER, hentAlle, rensIndstillinger, skriv, type Butik, type Butikker } from './db';

type Data = { [B in Butik]: Record<string, Butikker[B]> };

export async function eksporter(): Promise<string> {
  const data = Object.fromEntries(await Promise.all(BUTIKKER.map(async (b) => [b, await hentAlle(b)] as const)));
  delete (data.indstillinger as Record<string, unknown>).ventClaude;
  return JSON.stringify({ format: 'cocktailskolen-data', version: 1, dato: new Date().toISOString(), data });
}

const obj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const str = (v: unknown, max = 5000): v is string => typeof v === 'string' && v.length <= max;
const tal = (v: unknown, min: number, max: number): v is number => typeof v === 'number' && v >= min && v <= max;
const talliste = (v: unknown): v is number[] => Array.isArray(v) && v.length <= 50 && v.every((n) => tal(n, 0, 100));

/** Kontrollerer én post og bygger den op igen af kendte felter. undefined: kan ikke bruges. */
const laes: { [B in Butik]: (v: unknown, id: string) => Butikker[B] | undefined } = {
  indstillinger: (v, id) => {
    const rent = rensIndstillinger({ [id]: v }) as unknown as Record<string, unknown>;
    return id !== 'ventClaude' && JSON.stringify(rent[id]) === JSON.stringify(v) ? v : undefined;
  },
  fremskridt: (v) =>
    obj(v) && tal(v.rigtige, 0, 50) && talliste(v.forkerte) && str(v.dato, 40)
      ? { rigtige: v.rigtige, forkerte: v.forkerte, dato: v.dato, ...(talliste(v.tjek) && { tjek: v.tjek }), ...(Array.isArray(v.drillede) && v.drillede.length <= 50 && v.drillede.every((d) => str(d, 20)) && { drillede: v.drillede as string[] }) }
      : undefined,
  skab: (v, id) => (obj(v) && (v.status === 'har' || v.status === 'naesten') && str(v.rettet, 40) && findSkabsvare(id) ? { status: v.status, rettet: v.rettet } : undefined),
  indkoeb: (v) =>
    obj(v) && str(v.navn, 100) && (v.gruppe === 'flaske' || v.gruppe === 'frisk' || v.gruppe === 'basis' || v.gruppe === 'andet') && str(v.rettet, 40)
      ? { navn: v.navn, gruppe: v.gruppe, rettet: v.rettet, ...(str(v.vare, 60) && findSkabsvare(v.vare) && { vare: v.vare }), ...(str(v.maengde, 80) && { maengde: v.maengde }), ...(v.plan === true && { plan: true as const }) }
      : undefined,
  opskrifter: (v, id) => {
    if (!obj(v) || !str(v.oprettet, 40) || !str(v.rettet, 40)) return undefined;
    const p = proevUdkast(v);
    if (!p.ok) return undefined;
    const navne = opskrifter.map((o) => o.navn);
    const { navn, ingredienser } = p.fundet.udkast;
    return {
      ...p.fundet.udkast,
      // Ingen må komme ind under navnet på en af skolens.
      navn: findDublet(navn, navne, []) ? ledigtNavn(navn, navne) : navn,
      // Brugerens egne varianter har varen med. Fra Claude gælder kun det, appen selv genkender.
      ingredienser: v.oprindelse === 'egen' ? ingredienser : ingredienser.map((i) => ({ ...i, vare: genkend(i.navn) })),
      id,
      oprindelse: v.oprindelse === 'egen' ? 'egen' : 'claude',
      verificeret: false,
      afproevet: v.afproevet === true,
      oprettet: v.oprettet,
      rettet: v.rettet,
    };
  },
  logbog: (v) =>
    obj(v) && str(v.navn, 100) && str(v.dato, 40) && tal(v.stjerner, 0, 5) && str(v.noter) && str(v.aendringer) && str(v.naeste) && str(v.rettet, 40)
      ? {
          navn: v.navn, dato: v.dato, stjerner: Math.round(v.stjerner), noter: v.noter, aendringer: v.aendringer, naeste: v.naeste,
          foto: v.foto === true, rettet: v.rettet, ...(str(v.opskrift, 80) && { opskrift: v.opskrift }),
        }
      : undefined,
  fotos: (v) => (typeof v === 'string' && v.length < 4_000_000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v) ? v : undefined),
};

const MAX_POSTER = 5000;

export type Importsvar = { ok: true; nye: number; sprunget: number; afvist: number } | { ok: false; fejl: string };

/** Fletter en sikkerhedskopi ind. Findes en post begge steder, vinder den nyeste. Intet slettes. */
export async function importer(raa: string): Promise<Importsvar> {
  let fil: unknown;
  try {
    fil = JSON.parse(raa);
  } catch {
    return { ok: false, fejl: 'Filen kan ikke læses. Er det den JSON-fil, appen gemte?' };
  }
  if (!obj(fil) || fil.format !== 'cocktailskolen-data' || !obj(fil.data)) return { ok: false, fejl: 'Det er ikke en sikkerhedskopi fra Cocktailskolen.' };
  if (fil.version !== 1) return { ok: false, fejl: 'Kopien er lavet med en nyere version af appen. Opdatér appen først.' };

  const nu = Object.fromEntries(await Promise.all(BUTIKKER.map(async (b) => [b, await hentAlle(b)] as const))) as Data;
  const skrives: Partial<Record<Butik, Record<string, unknown>>> = {};
  let nye = 0;
  let sprunget = 0;
  let afvist = 0;
  for (const b of BUTIKKER) if (obj(fil.data[b]) && Object.keys(fil.data[b] as object).length > MAX_POSTER) return { ok: false, fejl: 'Der er for meget i filen til, at den kan være en kopi fra appen.' };
  const tid = (v: unknown) => (obj(v) ? String(v.rettet ?? v.dato ?? '') : '');

  for (const b of BUTIKKER) {
    const ind = fil.data[b];
    if (!obj(ind)) continue;
    for (const [id, v] of Object.entries(ind)) {
      const rent = id.length <= 80 && id !== '__proto__' && !((b === 'opskrifter' || b === 'logbog') && (!/^[\w-]+$/.test(id) || id === 'ny' || findOpskrift(id))) ? laes[b](v, id) : undefined;
      if (rent === undefined) {
        afvist++;
        continue;
      }
      // Et foto følger den logbogspost, det hører til.
      const vinder = b === 'fotos' ? ((skrives.logbog?.[id] ?? nu.logbog[id]) as Butikker['logbog'] | undefined)?.foto === true && (!(id in nu.fotos) || !!skrives.logbog?.[id]) : !Object.hasOwn(nu[b], id) || tid(rent) > tid(nu[b][id]);
      if (vinder) {
        (skrives[b] ??= {})[id] = rent;
        nye++;
      } else sprunget++;
    }
  }
  // Mangler fotoet i filen, må notatet ikke love et.
  for (const [id, p] of Object.entries((skrives.logbog ?? {}) as Data['logbog'])) if (p.foto && !skrives.fotos?.[id] && !Object.hasOwn(nu.fotos, id)) skrives.logbog![id] = { ...p, foto: false };
  await skriv(skrives as Parameters<typeof skriv>[0]);
  return { ok: true, nye, sprunget, afvist };
}
