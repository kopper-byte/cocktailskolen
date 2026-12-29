import type { Fremskridt } from '../data/db';
import type { Modul, Spoergsmaal } from '../indhold/typer';

export interface Valgt {
  lektion: string;
  nr: number;
  spoergsmaal: Spoergsmaal;
}

/**
 * Finder spørgsmål til modulprøven fra tidligere moduler. Første modul har ingen og gentager sine egne.
 * De spørgsmål, der drillede sidst, kommer først.
 */
export function vaelgRepetition(
  moduler: Modul[],
  nr: number,
  fremskridt: Record<string, Fremskridt>,
  antal = 5,
  tilfaeldig: () => number = Math.random,
): Valgt[] {
  const drillede = new Set(Object.values(fremskridt).flatMap((f) => f.drillede ?? []));
  const tidligere = moduler.filter((m) => m.nr < nr);
  const kilder = tidligere.length ? tidligere : moduler.filter((m) => m.nr === nr);
  return kilder
    .flatMap((m) => m.lektioner)
    .flatMap((l) =>
      l.quiz.map((spoergsmaal, i) => ({
        valgt: { lektion: l.id, nr: i, spoergsmaal },
        orden: tilfaeldig() - (fremskridt[l.id]?.forkerte.includes(i) || drillede.has(`${l.id}#${i}`) ? 1 : 0),
      })),
    )
    .sort((a, b) => a.orden - b.orden)
    .slice(0, antal)
    .map((x) => x.valgt);
}
