import type { EgenOpskrift } from '../indhold/egne';
import { findSkabsvare, tilSkab } from '../indhold/skab';
import type { Opskrift } from '../indhold/typer';
import { kraever, status, vareNavn } from './barskab';

/** En drink at planlægge efter, uanset om den er skolens eller brugerens egen. */
export interface Planlagt {
  id: string;
  navn: string;
  opskrift?: Opskrift;
  egen?: EgenOpskrift;
}
export interface Koeb {
  /** Nøgle i barskabet. Mangler for varer, appen ikke kender. */
  vare?: string;
  navn: string;
  gruppe: 'flaske' | 'frisk' | 'basis' | 'andet';
  til: string[];
  maengde?: string;
}

const egneKrav = (e: EgenOpskrift) => {
  const kendte: string[] = [];
  const ukendte: string[] = [];
  for (const i of e.ingredienser.filter((x) => !x.valgfri)) {
    const s = i.vare ? tilSkab(i.vare) : undefined;
    if (s === null) continue;
    if (s && findSkabsvare(s)) kendte.push(s);
    else ukendte.push(i.navn);
  }
  return { kendte: [...new Set([...kendte, 'is'])], ukendte: [...new Set(ukendte)] };
};

export function manglerTil(d: Planlagt, har: ReadonlySet<string>): { kendte: string[]; ukendte: string[] } {
  if (d.opskrift) return { kendte: status(d.opskrift, har).mangler, ukendte: [] };
  const k = egneKrav(d.egen!);
  return { kendte: k.kendte.filter((v) => !har.has(v)), ukendte: k.ukendte };
}

/** Den samlede indkøbsliste til de valgte drinks. Køber man alligevel en erstatning, udgår den dyre original. */
export function planlaeg(valgte: Planlagt[], har: ReadonlySet<string>): Koeb[] {
  let koeb = [...new Set(valgte.flatMap((d) => manglerTil(d, har).kendte))];
  for (const v of [...koeb]) {
    const uden = koeb.filter((x) => x !== v);
    const skab = new Set([...har, ...uden]);
    if (valgte.every((d) => !manglerTil(d, skab).kendte.length)) koeb = uden;
  }
  const alt = new Set([...har, ...koeb]);
  const bruger = (d: Planlagt, v: string) => {
    if (d.egen) return egneKrav(d.egen).kendte.includes(v);
    return kraever(d.opskrift!).includes(v) || status(d.opskrift!, alt).erstattet.some((e) => e.til === v);
  };
  const kendte = koeb.map((v): Koeb => {
    const s = findSkabsvare(v);
    const g = s?.gruppe;
    return { vare: v, navn: s?.navn ?? vareNavn(v), gruppe: g === 'flaske' || g === 'frisk' || g === 'basis' ? g : 'andet', til: valgte.filter((d) => bruger(d, v)).map((d) => d.navn) };
  });
  const ukendte = new Map<string, Koeb>();
  for (const d of valgte)
    for (const navn of manglerTil(d, har).ukendte) {
      const n = navn.toLocaleLowerCase('da');
      const k = ukendte.get(n) ?? { navn, gruppe: 'andet', til: [] };
      k.til.push(d.navn);
      ukendte.set(n, k);
    }
  return [...kendte, ...ukendte.values()];
}
