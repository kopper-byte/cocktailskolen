import type { Metode, Version } from '../indhold/typer';
import { varer } from '../indhold/varer';

/** Gram alkohol pr. ml ren alkohol, og gram i en dansk genstand. */
const DENSITET = 0.789;
const GRAM_PR_GENSTAND = 12;

/**
 * Tilført vand i procent af startvolumen. Alle tre er skøn.
 * Rørt og rystet er midten af de intervaller, der er aftalt for appen. "Byg" er appens eget skøn.
 */
export const STANDARD_VAND: Record<Metode, number> = { roer: 22.5, ryst: 27.5, byg: 10 };

export interface Linje {
  ml: number;
  procent: number;
  /** Bobler, der hældes på til sidst. Tæller ikke med i grundlaget for smeltevand. */
  top?: boolean;
}

export interface Resultat {
  startvolumen: number;
  vand: number;
  volumen: number;
  renAlkohol: number;
  procent: number;
  genstande: number;
}

export const genstande = (ml: number, procent: number) => (ml * (procent / 100) * DENSITET) / GRAM_PR_GENSTAND;

export function beregn(linjer: Linje[], vandPct: number): Resultat {
  let startvolumen = 0;
  let grundlag = 0;
  let renAlkohol = 0;
  for (const l of linjer) {
    startvolumen += l.ml;
    if (!l.top) grundlag += l.ml;
    renAlkohol += (l.ml * l.procent) / 100;
  }
  const vand = (grundlag * vandPct) / 100;
  const volumen = startvolumen + vand;
  return {
    startvolumen,
    vand,
    volumen,
    renAlkohol,
    procent: volumen > 0 ? (renAlkohol / volumen) * 100 : 0,
    genstande: genstande(renAlkohol, 100),
  };
}

/** Beregner én drink, eller ét glas af en kande. Valgfri ingredienser tæller ikke med. */
export function beregnVersion(v: Version, vandPct = STANDARD_VAND[v.metode]): Resultat {
  const dele = v.portioner ?? 1;
  return beregn(
    v.ingredienser
      .filter((i) => !i.valgfri)
      .map((i) => ({
        ml: (i.enhed === 'ml' ? (i.maengde ?? 0) : (i.skoenMl ?? 0)) / dele,
        procent: i.procent ?? varer[i.vare]?.procent ?? 0,
        top: i.top,
      })),
    vandPct,
  );
}
