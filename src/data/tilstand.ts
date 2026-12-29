import { useEffect, useState } from 'preact/hooks';
import { STANDARD, hentAlle, hentIndstillinger, skriv, type Butik, type Butikker, type Indstillinger } from './db';

type Cachet = 'skab' | 'indkoeb' | 'opskrifter' | 'logbog';

interface Tilstand {
  indstillinger: Indstillinger;
  skab: Record<string, Butikker['skab']>;
  indkoeb: Record<string, Butikker['indkoeb']>;
  opskrifter: Record<string, Butikker['opskrifter']>;
  logbog: Record<string, Butikker['logbog']>;
  fejl: boolean;
}

/** Brugerens data i hukommelsen, så skærmene kan vises med det samme. Fotos hentes først, når de skal vises. */
let t: Tilstand = { indstillinger: STANDARD, skab: {}, indkoeb: {}, opskrifter: {}, logbog: {}, fejl: false };
const lyttere = new Set<() => void>();

/** Fortæller appens andre faner, at noget er gemt. */
const kanal = typeof document !== 'undefined' && 'BroadcastChannel' in globalThis ? new BroadcastChannel('cocktailskolen') : null;
if (kanal) kanal.onmessage = () => void indlaes();
let aendring = 0;
/** Kunne data ikke læses, er det på skærmen ikke brugerens. Så må intet skrives oven i det gemte. */
let ulaest = false;
export const fortaelAndre = () => kanal?.postMessage('gemt');

function saet(ny: Partial<Tilstand>) {
  t = { ...t, ...ny };
  lyttere.forEach((f) => f());
}

const obj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
/** En ødelagt post må ikke vælte en hel skærm. Den bliver liggende i databasen, men vises ikke. */
const brugbare = <T,>(poster: Record<string, T>, ok: (v: Record<string, unknown>) => boolean): Record<string, T> =>
  Object.fromEntries(Object.entries(poster).filter(([, v]) => obj(v) && ok(v)));
const tekster = (v: Record<string, unknown>, ...felter: string[]) => felter.every((f) => typeof v[f] === 'string');

export async function indlaes() {
  const foer = aendring;
  try {
    const [indstillinger, skab, indkoeb, opskrifter, logbog] = await Promise.all([
      hentIndstillinger(), hentAlle('skab'), hentAlle('indkoeb'), hentAlle('opskrifter'), hentAlle('logbog'),
    ]);
    if (foer !== aendring) return void (await indlaes()); // Der blev gemt noget imens. Læs igen.
    ulaest = false;
    saet({
      indstillinger, skab, indkoeb, fejl: false,
      opskrifter: brugbare(opskrifter, (v) => tekster(v, 'id', 'navn', 'metode', 'glas') && [v.ingredienser, v.trin, v.allergener].every(Array.isArray)),
      logbog: brugbare(logbog, (v) => tekster(v, 'navn', 'dato', 'rettet') && Number.isInteger(v.stjerner) && Number(v.stjerner) >= 0 && Number(v.stjerner) <= 5),
    });
  } catch (e) {
    console.error('Dine data kunne ikke læses', e);
    ulaest = true;
    saet({ fejl: true });
  }
}

export function useTilstand(): Tilstand {
  const [, tegn] = useState(0);
  useEffect(() => {
    const f = () => tegn((n) => n + 1);
    lyttere.add(f);
    return () => void lyttere.delete(f);
  }, []);
  return t;
}
export const tilstand = () => t;

export const nu = () => new Date().toISOString();
export const nytId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

/** Viser ændringen straks og gemmer den. Kunne den ikke gemmes, tages den af skærmen igen, og svaret er false. */
export async function gem(aendringer: { [B in Butik]?: Record<string, Butikker[B] | undefined> }): Promise<boolean> {
  if (ulaest) {
    await indlaes();
    return false;
  }
  const ny: Record<string, unknown> = {};
  const gammel = t;
  aendring++;
  for (const b of ['skab', 'indkoeb', 'opskrifter', 'logbog'] satisfies Cachet[]) {
    if (!aendringer[b]) continue;
    const kopi: Record<string, unknown> = { ...t[b] };
    for (const [id, v] of Object.entries(aendringer[b]!)) if (v === undefined) delete kopi[id];
      else kopi[id] = v;
    ny[b] = kopi;
  }
  if (aendringer.indstillinger) ny.indstillinger = { ...t.indstillinger, ...aendringer.indstillinger };
  saet(ny as Partial<Tilstand>);
  try {
    await skriv(aendringer);
    if (t.fejl) saet({ fejl: false });
    fortaelAndre();
    return true;
  } catch (e) {
    console.error('Kunne ikke gemme', e);
    // Kun det, der ikke blev gemt, skal tilbage. Andet kan være ændret imens.
    const tilbage: Record<string, unknown> = {};
    for (const b of ['skab', 'indkoeb', 'opskrifter', 'logbog', 'indstillinger'] as const) {
      if (!aendringer[b]) continue;
      const kopi = { ...t[b] } as Record<string, unknown>;
      const foer = gammel[b] as unknown as Record<string, unknown>;
      for (const [id, v] of Object.entries(aendringer[b]!)) {
        if (kopi[id] !== v) continue;
        if (Object.hasOwn(foer, id)) kopi[id] = foer[id];
        else delete kopi[id];
      }
      tilbage[b] = kopi;
    }
    saet({ ...(tilbage as Partial<Tilstand>), fejl: true });
    // Fejlede flere gem oven i hinanden, er det kun databasen, der ved, hvad der står.
    await indlaes();
    saet({ fejl: true });
    return false;
  }
}

/** Slår kun op i brugerens egne poster. Et navn som "constructor" i adressen må ikke ramme det, alle objekter har. */
export const find = <T,>(poster: Record<string, T>, id: string): T | undefined => (Object.hasOwn(poster, id) ? poster[id] : undefined);

export const har = (s: Tilstand['skab']) => new Set(Object.keys(s));
