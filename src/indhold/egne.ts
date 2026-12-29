import type { Enhed, Glas, Metode, Version } from './typer';

export const ENHEDER = ['ml', 'stænk', 'barske', 'tsk', 'stk', 'blade', 'kviste', 'top op'] as const satisfies readonly Enhed[];

export interface EgenIngrediens {
  navn: string;
  maengde: number | null;
  enhed: (typeof ENHEDER)[number];
  valgfri: boolean;
  /** Nøgle i varer.ts, når appen genkender navnet. */
  vare?: string;
  procent?: number;
}

/** Brugerens egne opskrifter og dem, der er hentet fra Claude. */
export interface EgenOpskrift {
  id: string;
  navn: string;
  oprindelse: 'egen' | 'claude';
  type: 'kendt' | 'eget-forslag';
  kilde: string | null;
  verificeret: false;
  /** Sættes af brugeren selv. */
  afproevet: boolean;
  metode: Metode;
  glas: Glas;
  ingredienser: EgenIngrediens[];
  trin: string[];
  garniture: string;
  allergener: string[];
  hvorfor: string;
  oprettet: string;
  rettet: string;
}

export type OpskriftUdkast = Omit<EgenOpskrift, 'id' | 'oprindelse' | 'verificeret' | 'afproevet' | 'oprettet' | 'rettet'>;

const BOBLER = new Set(['danskvand', 'tonic', 'prosecco', 'alkoholfri-bobler', 'ingefaeroel', 'grapesodavand', 'cola', 'citronsodavand', 'appelsinsodavand', 'roed-sodavand', 'ribsbrus', 'havtornbrus', 'energidrik']);
const ML: Partial<Record<Enhed, number>> = { stænk: 1, barske: 5, tsk: 5 };

/** Læser "12 sekunder" og "2 min 30 sek" i et trin. */
export function sekunderI(tekst: string): number {
  const m = /(?:^|[^\d,.])(?:(\d{1,2}) ?min[a-zæøå]*\.? (?:og )?)?(\d{1,3}(?:[,.]\d+)?) ?sek/i.exec(tekst);
  return m ? Math.round(Number(m[1] ?? 0) * 60 + Number(m[2]!.replace(',', '.'))) : 0;
}

/** Gør en egen opskrift til samme form som skolens, så visning, skalering og beregner er fælles. */
export function tilVersion(e: OpskriftUdkast): Version {
  return {
    metode: e.metode,
    glas: e.glas,
    garniture: e.garniture || 'Ingen',
    kilde: e.kilde,
    verificeret: false,
    trin: e.trin.map((tekst) => {
      const sek = sekunderI(tekst);
      return sek >= 3 ? { tekst, timer: { sek, navn: 'Start' } } : { tekst };
    }),
    ingredienser: e.ingredienser.map((i, nr) => ({
      vare: i.vare ?? `ukendt-${nr}`,
      navn: i.navn,
      maengde: i.maengde,
      enhed: i.enhed,
      valgfri: i.valgfri,
      procent: i.procent,
      top: i.enhed === 'top op' || (i.vare !== undefined && BOBLER.has(i.vare)),
      skoenMl: i.enhed === 'top op' ? (i.maengde ?? 60) : i.maengde !== null && ML[i.enhed] ? i.maengde * ML[i.enhed]! : undefined,
    })),
  };
}
