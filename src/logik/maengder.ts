import { tilVersion } from '../indhold/egne';
import { findSkabsvare, tilSkab } from '../indhold/skab';
import { standard } from '../indhold/opskrifter';
import { status } from './barskab';
import type { Planlagt } from './plan';

/** Skøn til indkøb. Frugter og flasker varierer, så alt vises som "ca.". */
const SAFT: Record<string, number> = { lime: 25, citron: 40, appelsin: 80, fersken: 80, passionsfrugt: 15 };
/** Skeer og stænk i ml. */
const ML: Record<string, number> = { tsk: 5, barske: 5, stænk: 1 };
const VIN = new Set(['prosecco', 'hvidvin', 'roedvin', 'lillet']);
const BLADE_PR_KVIST = 8;
/** Gram sukker pr. ml sirup og pr. mål. */
const SUKKER: Record<string, number> = { sirup: 0.6, 'sirup-2-1': 0.85 };
const GRAM: Record<string, number> = { tsk: 4, barske: 4, stk: 4 };

const op = (n: number, trin: number) => Math.ceil(Math.round((n / trin) * 1000) / 1000) * trin;

/** Hvor meget der skal bruges af hver vare. Nøglen er barskabets id, eller navnet med småt for ukendte varer. */
export function maengder(valgte: { drink: Planlagt; antal: number }[], har: ReadonlySet<string>): Map<string, string> {
  const sum = new Map<string, Record<string, number>>();
  for (const { drink, antal } of valgte) {
    const o = drink.opskrift;
    const v = o ? standard(o) : tilVersion(drink.egen!);
    const byttet = new Map(o ? status(o, har).erstattet.map((e) => [e.fra, e.til]) : []);
    for (const i of v.ingredienser) {
      if (i.valgfri) continue;
      const s = tilSkab(i.vare);
      if (s === null) continue;
      const id = findSkabsvare(s) ? (byttet.get(s) ?? s) : (i.navn ?? s).toLocaleLowerCase('da');
      const x = sum.get(id) ?? {};
      sum.set(id, x);
      const laeg = (enhed: string, n: number) => (x[enhed] = (x[enhed] ?? 0) + n * antal);
      const n = i.maengde ?? 0;
      const ml = i.enhed === 'ml' ? n : i.enhed === 'top op' || i.maengde === null ? (i.skoenMl ?? 0) : Object.hasOwn(ML, i.enhed) ? n * ML[i.enhed]! : null;
      if (id === 'sukker') laeg('g', i.vare in SUKKER && ml !== null ? ml * SUKKER[i.vare]! : i.enhed === 'ml' ? n : n * (GRAM[i.enhed] ?? 0));
      else if (id === 'mynte') laeg('blade', i.enhed === 'kviste' ? n * BLADE_PR_KVIST : n);
      else if (id === 'espresso') laeg('stk', ml !== null ? ml / (i.vare === 'kaffe' ? 120 : 30) : n);
      else if (ml !== null) laeg('ml', ml);
      else laeg(i.enhed, n);
    }
  }
  const ud = new Map<string, string>();
  for (const [id, x] of sum) {
    const ml = x.ml ?? 0;
    let t = '';
    if (Object.hasOwn(SAFT, id)) t = `ca. ${Math.ceil(ml / SAFT[id]! + (x.stk ?? 0) - 1e-9)} stk.`;
    else if (id === 'sukker') t = x.g ? `ca. ${op(x.g, 5)} g` : '';
    else if (id === 'mynte') t = `ca. ${Math.ceil(x.blade ?? 0)} blade${(x.blade ?? 0) > BLADE_PR_KVIST ? ` (cirka ${Math.ceil(x.blade! / BLADE_PR_KVIST)} kviste)` : ''}`;
    else if (id === 'espresso') t = `${Math.ceil((x.stk ?? 0) - 1e-9)} kopper`.replace(/^1 kopper/, '1 kop');
    else if (id === 'ingefaer') t = `ca. ${Math.ceil((x.stk ?? 0) + ml / 5)} skiver`;
    else if (id === 'worcestersauce') t = 'et par stænk pr. drink';
    else if (id === 'salt' && !x.ml && !x.tsk && !x.stk) t = 'et nip pr. drink';
    else if (id === 'agurk') t = `ca. ${Math.ceil((x.stk ?? 0) / 20 + ml / 200 - 1e-9)} stk.`;
    else if (id === 'angostura' || id === 'peychaud') t = 'et par stænk pr. drink';
    else {
      const andre = Object.entries(x).filter(([e, n]) => e !== 'ml' && n > 0).map(([e, n]) => `${Math.ceil(n)} ${e}`);
      const flaske = VIN.has(id) ? 750 : findSkabsvare(id)?.gruppe === 'flaske' && ml > 700 ? 700 : 0;
      const antal = flaske ? Math.ceil(ml / flaske) : 0;
      const vaeske = `ca. ${op(ml, ml < 50 ? 5 : 10)} ml` + (flaske ? `, ${antal} ${antal === 1 ? 'flaske' : 'flasker'} på ${flaske / 10} cl` : '');
      t = [...andre, ...(ml ? [vaeske] : [])].join(' + ');
    }
    if (t && !/ 0 /.test(t)) ud.set(id, t);
  }
  return ud;
}
