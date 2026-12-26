import type { Enhed, Ingrediens, Metode, Version } from '../indhold/typer';
import { varer } from '../indhold/varer';

export const MAX_DRINKS = 12;
export const MAX_KANDER = 3;
export const maxAntal = (v: Version) => (v.portioner ? MAX_KANDER : MAX_DRINKS);
/** Det, man tæller i: drinks, shots eller kander. */
export const taelleord = (v: Version, antal: number) => (v.portioner ? (antal === 1 ? 'kande' : 'kander') : v.glas === 'shot' ? (antal === 1 ? 'shot' : 'shots') : antal === 1 ? 'drink' : 'drinks');

const ORD: Record<Enhed, [string, string]> = {
  ml: ['ml', 'ml'],
  stænk: ['stænk', 'stænk'],
  barske: ['barske', 'barskeer'],
  tsk: ['tsk.', 'tsk.'],
  stk: ['', ''],
  blade: ['blad', 'blade'],
  kviste: ['kvist', 'kviste'],
  'top op': ['top op', 'top op'],
};

export const tal = (n: number, decimaler = 1) =>
  n.toLocaleString('da-DK', { maximumFractionDigits: decimaler, useGrouping: false });

export interface VistMaal {
  maal: string;
  cl?: string;
  navn: string;
  besked?: string;
}

const erBitters = (i: Ingrediens) => i.vare === 'angostura' || i.vare === 'peychaud';

/**
 * Bitters i en fælles shaker eller et røreglas: fra fire drinks starter vi på tre fjerdedele, rundet op.
 * Man kan altid give et stænk mere, men man kan ikke tage et tilbage.
 * Bygges drinken i glasset, får hvert glas sin egen fulde dosis.
 */
export function skalerMaengde(i: Ingrediens, antal: number, metode: Metode): number | null {
  if (i.maengde === null) return null;
  const lige = i.maengde * antal;
  return erBitters(i) && metode !== 'byg' && antal >= 4 ? Math.ceil(lige * 0.75) : lige;
}

export function visMaal(i: Ingrediens, antal: number, metode: Metode): VistMaal {
  const flere = antal > 1;
  const besked = erBitters(i) && flere ? 'Smag til' : undefined;
  const m = skalerMaengde(i, antal, metode);
  const navn = (m !== null && m > 1 ? i.navnFlertal : undefined) ?? i.navn ?? varer[i.vare]?.navn ?? i.vare;

  if (i.omtrent) return { maal: flere ? `${i.omtrent} pr. drink` : i.omtrent, navn, besked };
  if (m === null) return { maal: 'top op', navn, besked };

  const ca = i.ca ? 'ca. ' : '';
  if (i.enhed === 'ml') return { maal: `${ca}${tal(m)} ml`, cl: `${tal(m / 10, 2)} cl`, navn, besked };
  if (i.enhed === 'top op') return { maal: `top op, ca. ${tal(m)} ml`, navn, besked };
  const ord = ORD[i.enhed][m === 1 ? 0 : 1];
  return { maal: `${ca}${tal(m)} ${ord}`.trim(), navn, besked };
}

/** Praktisk råd om at dele op, når der er flere drinks, end der er plads til. */
export function holdRaad(v: Version, antal: number): string | undefined {
  if (antal < 2) return undefined;
  if (v.portioner) return 'Målene i trinnene gælder for hver kande.';
  if (v.metode === 'byg') return 'Målene i trinnene gælder for hvert glas.';
  const prHold = v.glas === 'shot' ? 6 : v.metode === 'ryst' ? 2 : 3;
  const hold = Math.ceil(antal / prHold);
  if (hold < 2) return undefined;
  return v.metode === 'ryst'
    ? `Del det i ${hold} omgange med højst ${prHold} ${v.glas === 'shot' ? 'shots' : 'drinks'} i shakeren. Fylder du den helt, kan isen ikke bevæge sig.`
    : `Del det i ${hold} omgange, eller rør det hele i en stor kande. En kande skal have mere is og lidt længere tid.`;
}
