import type { ComponentChildren } from 'preact';
import { useId } from 'preact/hooks';
import type { Glas, Version } from '../indhold/typer';
import { glasNavn } from './tegninger';

type Pynt = 'lime' | 'citron' | 'appelsin' | 'citronskal' | 'limeskal' | 'appelsinskal' | 'mynte' | 'kirsebaer' | 'oliven' | 'boenner' | 'salt' | 'ananas' | 'agurk' | 'hindbaer' | 'passionsfrugt' | 'selleri' | 'frugt' | 'jordbaeris' | 'havtornis' | 'limeskiver' | 'appelsinskiver' | 'citronskiver' | 'ferskenskiver';
interface Udseende {
  /** Væskens farve foroven og forneden. */
  farve: [string, string];
  pynt?: Pynt[];
  skum?: string;
  /** Lagene ligger oven på hinanden i stedet for at være blandet. */
  lagdelt?: boolean;
  /** Tre eller flere lag, oppefra og ned. Bruges i stedet for farve. */
  lag?: string[];
  /** Serveres uden is, selv om glasset plejer at have det. */
  udenIs?: boolean;
}

/** Skolens drinks, som de skal se ud. */
const udseende: Record<string, Udseende> = {
  daiquiri: { farve: ['#eef0d2', '#dbe3ac'] },
  margarita: { farve: ['#eaf0c4', '#d3df94'], pynt: ['salt', 'lime'] },
  sidecar: { farve: ['#f0c069', '#dc9a3c'], pynt: ['appelsinskal'] },
  'whiskey-sour': { farve: ['#f0bd5b', '#dc952f'], pynt: ['kirsebaer', 'appelsin'], skum: '#fbf1d8' },
  'espresso-martini': { farve: ['#4a2a1b', '#26130b'], pynt: ['boenner'], skum: '#d8b083' },
  'old-fashioned': { farve: ['#d98a2e', '#b2601a'], pynt: ['appelsinskal', 'kirsebaer'] },
  manhattan: { farve: ['#b5482a', '#84291a'], pynt: ['kirsebaer'] },
  'dry-martini': { farve: ['#eef3ea', '#dbe6d8'], pynt: ['oliven'] },
  negroni: { farve: ['#d9402a', '#ab2318'], pynt: ['appelsin'] },
  'john-collins': { farve: ['#f3f0cd', '#e8e09f'], pynt: ['citron', 'kirsebaer'] },
  mojito: { farve: ['#e6efcf', '#c9dfa6'], pynt: ['mynte', 'lime'] },
  'gin-tonic': { farve: ['#e9f2f1', '#d3e6e6'], pynt: ['lime'] },
  'aperol-spritz': { farve: ['#ff9a3d', '#f2661f'], pynt: ['appelsin'] },
  hvidvinsspritz: { farve: ['#f6efb5', '#e9dc85'], pynt: ['citron'] },
  'hugo-spritz': { farve: ['#eff2c9', '#dbe5a0'], pynt: ['mynte'] },
  'limoncello-spritz': { farve: ['#fdee7e', '#f5d94a'], pynt: ['citronskal', 'mynte'] },
  'mild-mojito': { farve: ['#e8f2dc', '#cbe3b8'], pynt: ['mynte', 'limeskal'] },
  'moscow-mule': { farve: ['#f5e6b8', '#e6cd85'], pynt: ['lime'] },
  cosmopolitan: { farve: ['#ee6f8d', '#d93f67'], pynt: ['citronskal'] },
  'pina-colada': { farve: ['#fff6da', '#f8e6ab'], pynt: ['ananas', 'kirsebaer'] },
  paloma: { farve: ['#fbbdae', '#f28e80'], pynt: ['lime'] },
  'mai-tai': { farve: ['#eaa347', '#c46a22'], pynt: ['mynte', 'lime'] },
  'dark-n-stormy': { farve: ['#5e2d12', '#efca80'], lagdelt: true, pynt: ['lime'] },
  boulevardier: { farve: ['#c8432a', '#93261a'], pynt: ['appelsinskal'] },
  americano: { farve: ['#ea5a3b', '#c03325'], pynt: ['appelsin'] },
  sazerac: { farve: ['#df8b39', '#bb5d20'], pynt: ['citronskal'] },
  'vieux-carre': { farve: ['#bd552c', '#8c3119'], pynt: ['appelsinskal', 'kirsebaer'] },
  bellini: { farve: ['#ffd3a8', '#fbaa80'], skum: '#ffeeda' },
  'rom-hyld': { farve: ['#eef4d4', '#d5e6ac'], pynt: ['mynte'] },
  'gin-hyld': { farve: ['#e5f3dd', '#c9e4bd'], pynt: ['agurk'] },
  'fersken-mynte': { farve: ['#ffd9a6', '#fbb173'], pynt: ['mynte'] },
  'agurk-lime': { farve: ['#dcefc5', '#b9dc98'], pynt: ['agurk'] },
  'french-75': { farve: ['#f6efc2', '#e9dd92'], skum: '#fdfaea' },
  'white-lady': { farve: ['#f3f1dc', '#e2dfb8'] },
  'clover-club': { farve: ['#f5a3b4', '#e67c95'], skum: '#fde9ec', pynt: ['hindbaer'] },
  'bees-knees': { farve: ['#fbd672', '#eab53f'], pynt: ['citronskal'] },
  'south-side': { farve: ['#e3efc6', '#c5dd9b'], pynt: ['mynte'] },
  'gin-fizz': { farve: ['#f4f0cf', '#e6dea0'], skum: '#fffdf2', udenIs: true, pynt: ['citron'] },
  'tommys-margarita': { farve: ['#eee9b4', '#d9cf80'], pynt: ['lime'] },
  'tequila-sunrise': { farve: ['#ffb53c', '#e5432f'], lagdelt: true, pynt: ['appelsin'] },
  'jungle-bird': { farve: ['#d9562f', '#a9321d'], pynt: ['ananas'] },
  caipirinha: { farve: ['#e4eebf', '#c8dc92'], pynt: ['lime'] },
  'sea-breeze': { farve: ['#ee5f70', '#cd3650'], pynt: ['appelsinskal', 'kirsebaer'] },
  'black-russian': { farve: ['#4d2916', '#2c160b'] },
  'white-russian': { farve: ['#f8eeda', '#5a321c'], lagdelt: true },
  'mint-julep': { farve: ['#e0a557', '#c07b2f'], pynt: ['mynte'] },
  garibaldi: { farve: ['#ff8a3a', '#e85a22'], pynt: ['appelsin'] },
  mimosa: { farve: ['#ffc04d', '#f6a024'], skum: '#ffe9b8' },
  kir: { farve: ['#c95068', '#a12c4a'], udenIs: true },
  'hindbaer-spritz': { farve: ['#f78fa3', '#e55a78'], pynt: ['mynte', 'hindbaer'] },
  'appelsin-ingefaer': { farve: ['#ffc258', '#f3992b'], pynt: ['appelsin', 'mynte'] },
  'porn-star-martini': { farve: ['#ffc541', '#f39a1c'], skum: '#ffe7a6', pynt: ['passionsfrugt'] },
  'sex-on-the-beach': { farve: ['#ffab4a', '#e4485a'], lagdelt: true, pynt: ['appelsin'] },
  'bloody-mary': { farve: ['#d8452c', '#ad2b1b'], udenIs: true, pynt: ['selleri', 'citron'] },
  'lemon-drop-martini': { farve: ['#f9f0a8', '#eedb6c'] },
  'french-martini': { farve: ['#d9677c', '#b83f5a'], skum: '#f8d3d6' },
  'long-island-iced-tea': { farve: ['#c9793a', '#96501f'], pynt: ['citron'] },
  'gin-basil-smash': { farve: ['#bfdc7a', '#95c04b'], skum: '#e3f0bb' },
  bramble: { farve: ['#efc9d6', '#7d2450'], lagdelt: true, pynt: ['citron'] },
  aviation: { farve: ['#d6cfe8', '#b3a6d3'], pynt: ['kirsebaer'] },
  'last-word': { farve: ['#dde8a6', '#bfd171'] },
  vesper: { farve: ['#f1f1dc', '#dfe0bd'], pynt: ['citronskal'] },
  'singapore-sling': { farve: ['#f58a86', '#db5560'], skum: '#fddcd4', pynt: ['ananas', 'kirsebaer'] },
  'cuba-libre': { farve: ['#7a3d1d', '#4b2110'], pynt: ['lime'] },
  'old-cuban': { farve: ['#e6c877', '#cda04a'], skum: '#f8eccb', pynt: ['mynte'] },
  'hemingway-special': { farve: ['#f8cdbd', '#ecaa9a'] },
  penicillin: { farve: ['#eec266', '#d79a37'] },
  'new-york-sour': { farve: ['#8c2438', '#e6a94c'], lagdelt: true, pynt: ['citronskal', 'kirsebaer'] },
  'irish-coffee': { farve: ['#fbf3e2', '#3a1d10'], lagdelt: true, udenIs: true },
  alexander: { farve: ['#d9b48c', '#bd8f63'], skum: '#f0dcc2' },
  'pisco-sour': { farve: ['#f3edbd', '#e2d78c'], skum: '#fffaea' },
  'b-52': { farve: ['#e8943a', '#c9742a'], lag: ['#e8943a', '#e6c79d', '#34190d'] },
  'baby-guinness': { farve: ['#f3e3c8', '#23120a'], lagdelt: true },
  kamikaze: { farve: ['#eaf0c4', '#cfdf92'], pynt: ['lime'] },
  'lemon-drop-shot': { farve: ['#f9ee9c', '#ecd65c'], pynt: ['citron'] },
  'green-tea-shot': { farve: ['#e6e79a', '#c9cf66'] },
  'mini-espresso': { farve: ['#4a2a1b', '#26130b'], skum: '#d8b083' },
  jagerbomb: { farve: ['#e0a93a', '#a8641f'] },
  'slippery-nipple': { farve: ['#e6c79d', '#cf2233'], lag: ['#e6c79d', '#eceee2', '#cf2233'] },
  'hot-shot': { farve: ['#fbf3e2', '#f2cf3c'], lag: ['#fbf0d9', '#3a1d10', '#f2cf3c'] },
  'tequila-salt-lime': { farve: ['#eef0dc', '#d9ddb8'], pynt: ['salt', 'lime'] },
  'tequila-slammer': { farve: ['#f6eec0', '#e8da8e'], skum: '#fffaf0' },
  pickleback: { farve: ['#d28a35', '#ad651d'], pynt: ['oliven'] },
  flatliner: { farve: ['#eeeed8', '#e4e9e4'], lag: ['#eeeccb', '#eeeccb', '#d94a26', '#e2e9e6', '#e2e9e6'] },
  'baby-woo-woo': { farve: ['#f0798c', '#d64a66'], pynt: ['lime'] },
  'ingefaer-shot': { farve: ['#f8cf5c', '#e5ac34'] },
  'hindbaer-shot': { farve: ['#ee6a86', '#d03c5f'] },
  'sangria-kande': { farve: ['#a32a42', '#7a1730'], pynt: ['frugt'] },
  'fersken-kande': { farve: ['#fbdf9c', '#f3c06a'], pynt: ['ferskenskiver', 'mynte'] },
  'mojito-kande': { farve: ['#e6efcf', '#c9dfa6'], pynt: ['limeskiver', 'mynte'] },
  'aperol-kande': { farve: ['#ff9a3d', '#f2661f'], pynt: ['appelsinskiver'] },
  'hugo-kande': { farve: ['#eff2c9', '#dbe5a0'], pynt: ['mynte'] },
  'margarita-kande': { farve: ['#eaf0c4', '#d3df94'], pynt: ['limeskiver'] },
  'hyld-agurk-kande': { farve: ['#e4f1cb', '#c6dfa2'], pynt: ['agurk', 'mynte'] },
  'hindbaer-kande': { farve: ['#f58aa0', '#e2587a'], pynt: ['citronskiver', 'hindbaer'] },
  'kongen-af-danmark': { farve: ['#ee6a78', '#d8314a'] },
  astronaut: { farve: ['#ff8a6b', '#d92540'], pynt: ['citronskal'] },
  brandbil: { farve: ['#c9323f', '#8f1a2b'] },
  isbjoern: { farve: ['#6fc0ec', '#2a86cf'], pynt: ['citronskal'] },
  'mild-gin-hass': { farve: ['#ffd05e', '#f4a71f'], pynt: ['citronskal'] },
  'vanilje-cola': { farve: ['#8a4a26', '#4a2312'] },
  'pernod-citron': { farve: ['#f3f1c4', '#dfdd98'], pynt: ['citronskal'] },
  'limoncello-hindbaer': { farve: ['#f58a6a', '#dd3b4c'], pynt: ['citronskal'] },
  'fersken-hindbaer': { farve: ['#f79a7c', '#dc4456'] },
  'mild-filur': { farve: ['#e0344a', '#ffb53c'], lagdelt: true },
  champagnebrus: { farve: ['#f1ecb4', '#d9cf7c'] },
  'laber-larve': { farve: ['#9a4f24', '#5a2a12'] },
  'kung-fu': { farve: ['#5e4a1f', '#352711'] },
  'cuba-dumle': { farve: ['#b98256', '#8f5c38'] },
  lumumba: { farve: ['#a56c45', '#774729'] },
  'rom-cola': { farve: ['#7a3a1c', '#3d1a0e'], pynt: ['appelsinskal'] },
  'rom-hindbaer': { farve: ['#ec4a5c', '#c81f3c'], pynt: ['mynte'] },
  'wild-wild-west': { farve: ['#f0687a', '#cf2f4c'], pynt: ['jordbaeris'] },
  havtorn: { farve: ['#ffb347', '#f0861f'], pynt: ['havtornis', 'appelsin'] },
  'tranebaer-tonic': { farve: ['#f48fa2', '#cf3558'], pynt: ['lime'] },
};
export const harUdseende = (id: string) => Object.hasOwn(udseende, id);

/** Farver til at gætte med, når det er en alkoholfri udgave eller brugerens egen. [farve, hvor meget den slår igennem] */
const varefarve: Record<string, [string, number]> = {
  bourbon: ['#c8782a', 2], rye: ['#c06d26', 2], cognac: ['#c8782a', 2], 'moerk-rom': ['#6b3415', 3], 'lagret-rom': ['#c27a30', 2], campari: ['#d3281f', 6], aperol: ['#ff6d1f', 5],
  'soed-vermouth': ['#8e2f20', 3], kaffelikoer: ['#2f170c', 6], espresso: ['#2b150b', 8], hvidvin: ['#efe39a', 1], prosecco: ['#f1e8a8', 1], limoncello: ['#f8dc3c', 5], absint: ['#cfe29a', 2],
  lime: ['#d5e29c', 2], citron: ['#f1e7a0', 2], fersken: ['#fbb27c', 5], mynte: ['#bcd99a', 1], agurk: ['#c2e0a6', 1], aeg: ['#fbf1d8', 1], tranebaerjuice: ['#cf2c50', 6], grapesodavand: ['#f49a8b', 4],
  vaniljevodka: ['#efe6cf', 1], passionslikoer: ['#f2a81d', 4], ferskenlikoer: ['#f3a26b', 3], maraschino: ['#e4ecdf', 0.5], violetlikoer: ['#6c55a3', 8], chartreuse: ['#8fae3c', 4], lillet: ['#ead98f', 1], kakaolikoer: ['#4b2816', 6], brombaerlikoer: ['#3b1433', 9], hindbaerlikoer: ['#7c1739', 8], kirsebaerlikoer: ['#7a1420', 7], 'irsk-whiskey': ['#c07a2c', 2], 'skotsk-whisky': ['#b56d22', 2], 'roeget-whisky': ['#8f5a1d', 2], pisco: ['#e9ecdf', 0.3], roedvin: ['#4d1020', 6], karamelvodka: ['#d9a45a', 2], 'pisang-ambon': ['#4fae4a', 5], abrikossirup: ['#f39a3c', 4], appelsinsodavand: ['#ff9a2e', 4], kakaomaelk: ['#9a6540', 6], 'blaa-curacao': ['#2a7fd0', 5], mangosirup: ['#f7a823', 4], pernod: ['#e9e6a8', 2], 'roed-sodavand': ['#e0263f', 4], ribsbrus: ['#e8455c', 4], havtornbrus: ['#fba53a', 4], jaegermeister: ['#3a2010', 5], galliano: ['#f3d440', 4], energidrik: ['#ecd05a', 2], agurkelage: ['#d3dc7c', 2], 'irsk-floedelikoer': ['#d9b48c', 6], ferskenjuice: ['#fbb878', 5], 'groen-te': ['#dfe19a', 2], cola: ['#5a2c17', 4], tomatjuice: ['#c9341f', 6], passionsfrugt: ['#f3b12a', 5], basilikum: ['#a9cf6c', 4], kaffe: ['#2f170c', 8], kakao: ['#6a3a20', 9], brombaer: ['#6d1f4d', 8], ingefaer: ['#f0dfa4', 1], ingefaeroel: ['#ead392', 2], hindbaersirup: ['#d6284c', 8], grenadine: ['#cf2233', 7], solbaerlikoer: ['#6d1236', 9], honningsirup: ['#efb63a', 3], agavesirup: ['#e6c26a', 2], grapejuice: ['#f7a08c', 3], floede: ['#fbf3e2', 5], kokoscreme: ['#fff8e4', 5], ananasjuice: ['#f7d868', 3], appelsinjuice: ['#fca636', 4], mandelsirup: ['#f3ead6', 2], 'sort-te': ['#a4531f', 4], 'enebaer-te': ['#dfe0bd', 1],
  kirsebaersaft: ['#7c1527', 6], druesaft: ['#eee6ac', 1], hyldeblomst: ['#eceba6', 2], 'alkoholfri-bitter': ['#e4482a', 6], 'alkoholfri-bobler': ['#f1e8a8', 1],
};
const klar = '#e4eeee';
const tal = (h: string) => [1, 3, 5].map((n) => parseInt(h.slice(n, n + 2), 16));
const hex = (t: number[]) => `#${t.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, '0')).join('')}`;

export function gaetFarve(v: Version): [string, string] {
  const sum = [0, 0, 0];
  let vaegt = 0;
  for (const i of v.ingredienser) {
    const [f, styrke] = varefarve[i.vare] ?? [klar, 0.25];
    const ml = i.enhed === 'ml' ? (i.maengde ?? 0) : (i.skoenMl ?? 3);
    const w = Math.max(ml, 0) * styrke;
    tal(f).forEach((n, k) => (sum[k]! += n * w));
    vaegt += w;
  }
  const f = vaegt ? sum.map((n) => n / vaegt) : tal(klar);
  return [hex(f.map((n) => n + 14)), hex(f.map((n) => n - 16))];
}

/** Pynten læses ud af garnituren, når drinken ikke står i tabellen. */
function gaetPynt(g: string): Pynt[] {
  const t = g.toLocaleLowerCase('da');
  const ud: Pynt[] = [];
  for (const [ord, p] of [['mynte', 'mynte'], ['ananas', 'ananas'], ['citronskal', 'citronskal'], ['limeskal', 'limeskal'], ['appelsinskal', 'appelsinskal'], ['oliven', 'oliven'], ['kirsebær', 'kirsebaer'], ['kaffebønne', 'boenner'], ['salt', 'salt'], ['agurk', 'agurk']] as const) if (t.includes(ord)) ud.push(p);
  if (/citron(?!skal)/.test(t)) ud.push('citron');
  if (/lime(?!skal)/.test(t)) ud.push('lime');
  if (/appelsin(?!skal)/.test(t)) ud.push('appelsin');
  return ud.slice(0, 2);
}

interface Form { krop: string; fod?: string; hank?: string; kant: [number, number, number]; top: number; bund: number; is: [number, number, number][] }
const former: Record<Glas, Form> = {
  lavt: { krop: 'M27 54 L32 117 Q33 125 41 125 H79 Q87 125 88 117 L93 54 Z', kant: [27, 93, 54], top: 68, bund: 125, is: [[36, 73, -8], [60, 70, 10], [46, 96, 6]] },
  hoejt: { krop: 'M36 26 L41 119 Q42 126 49 126 H71 Q78 126 79 119 L84 26 Z', kant: [36, 84, 26], top: 40, bund: 126, is: [[42, 45, -8], [55, 68, 8], [44, 92, -5]] },
  coupe: { krop: 'M20 42 C20 70 40 80 60 80 C80 80 100 70 100 42 Z', fod: 'M60 80 V123 M41 125 H79', kant: [20, 100, 42], top: 51, bund: 80, is: [] },
  martini: { krop: 'M16 36 H104 L60 84 Z', fod: 'M60 84 V123 M41 125 H79', kant: [16, 104, 36], top: 44, bund: 84, is: [] },
  vin: { krop: 'M35 24 C26 60 36 90 60 90 C84 90 94 60 85 24 Z', fod: 'M60 90 V123 M41 125 H79', kant: [35, 85, 24], top: 40, bund: 90, is: [[38, 44, -10], [59, 48, 12], [47, 65, 4]] },
  cobbler: { krop: 'M32 30 C32 68 40 90 60 90 C80 90 88 68 88 30 Z', fod: 'M60 90 V123 M41 125 H79', kant: [32, 88, 30], top: 41, bund: 90, is: [] },
  shot: { krop: 'M41 70 L45 119 Q46 126 52 126 H68 Q74 126 75 119 L79 70 Z', kant: [41, 79, 70], top: 77, bund: 115, is: [] },
  kande: { krop: 'M18 18 Q30 24 31 36 L33 116 Q34 126 44 126 H76 Q86 126 87 116 L90 18 Z', hank: 'M89 38 C116 32 114 98 88 94', kant: [30, 90, 18], top: 36, bund: 126, is: [] },
  floejte: { krop: 'M46 20 C43 56 45 94 60 96 C75 94 77 56 74 20 Z', fod: 'M60 96 V123 M44 125 H76', kant: [46, 74, 20], top: 32, bund: 96, is: [] },
};

const PEN = 'var(--pen)';
const Skive = ({ x, y, skal, koed }: { x: number; y: number; skal: string; koed: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="15" fill={skal} />
    <circle r="12" fill={koed} />
    <path d="M0 -11 V11 M-9.5 -5.5 L9.5 5.5 M-9.5 5.5 L9.5 -5.5" stroke={skal} stroke-width="1.4" />
  </g>
);
const Skal = ({ x, y, farve }: { x: number; y: number; farve: string }) => (
  <path d={`M${x - 10} ${y - 12} c13 -7 20 5 9 10 c-11 5 -9 16 5 12 c9 -3 9 6 4 11`} fill="none" stroke={farve} stroke-width="5" stroke-linecap="round" />
);
const Blad = ({ v, l, f }: { v: number; l: number; f: string }) => (
  <g transform={`rotate(${v})`}>
    <path d={`M0 0 C-10 ${-l * 0.4} -6 ${-l * 0.85} 0 ${-l} C6 ${-l * 0.85} 10 ${-l * 0.4} 0 0 Z`} fill={f} />
    <path d={`M0 -2 V${-l * 0.8}`} stroke="#17452a" stroke-width="0.7" />
  </g>
);

export const billedtekst = (version: Version, navn?: string) => (navn ? `Tegning af ${navn} i ${glasNavn[version.glas]?.toLocaleLowerCase('da') ?? 'glas'}` : 'Tegning af drinken');

/** Selve drinken i flade farver med én skyggeside og tynde blyantstreger. Fylder 120 × 134. */
export function Drik({ id, version }: { id?: string; version: Version }) {
  const n = useId();
  const kendt = id && harUdseende(id) ? udseende[id]! : undefined;
  const farve = kendt?.farve ?? gaetFarve(version);
  const pynt = kendt ? (kendt.pynt ?? []) : gaetPynt(version.garniture);
  const f = former[version.glas] ?? former.coupe;
  const [x1, x2, y] = f.kant;
  const midt = (x1 + x2) / 2;
  const lagHoejde = version.glas === 'shot' ? 11 : 30;
  const udenIs = f.is.length === 0 || kendt?.udenIs || version.metode === 'roer';
  const bag: ComponentChildren[] = [];
  const foran: ComponentChildren[] = [];
  const iVaesken: ComponentChildren[] = [];
  for (const p of pynt) {
    if (p === 'lime' || p === 'citron' || p === 'appelsin') bag.push(<Skive key={p} x={x2 - 3} y={y + 1} skal={{ lime: '#3f8a35', citron: '#e3ad10', appelsin: '#ef7a12' }[p]} koed={{ lime: '#cbe58e', citron: '#fdec86', appelsin: '#ffc062' }[p]} />);
    if (p === 'ananas')
      bag.push(
        <g key={p} transform={`translate(${x2 - 2} ${y + 8}) rotate(18) scale(0.85)`}>
          <path d="M0 -14 L-7 -30 L-1 -22 L1 -34 L4 -22 L11 -30 L6 -13 Z" fill="#3f8a45" />
          <path d="M-12 14 L-8 -14 H10 L14 14 Z" fill="#f6c81e" />
          <path d="M3 14 L3 -14 H10 L14 14 Z" fill="#dba010" />
          <path d="M-9 -4 L12 8 M-10 6 L4 14 M-2 -14 L12 -3 M10 -12 L-10 4 M12 2 L-2 14" stroke="#8a6410" stroke-width="0.8" />
        </g>,
      );
    if (p.endsWith('skal')) foran.push(<Skal key={p} x={x2 - 12} y={y + 4} farve={{ citronskal: '#f2c61c', limeskal: '#5f9f3a', appelsinskal: '#ef7a12' }[p as 'citronskal']} />);
    if (p === 'mynte')
      bag.push(
        <g key={p} transform={`translate(${x1 + 13} ${y + 8})`}>
          <Blad v={-48} l={22} f="#3f8a45" />
          <Blad v={38} l={22} f="#286b38" />
          <Blad v={-14} l={30} f="#3f8a45" />
          <Blad v={12} l={27} f="#286b38" />
        </g>,
      );
    if (p === 'kirsebaer')
      foran.push(
        <g key={p} transform={`translate(${midt - 8} ${f.top + 3})`}>
          <path d="M1 -5 C2 -16 8 -21 16 -24" fill="none" stroke={PEN} stroke-width="1.2" stroke-linecap="round" />
          <circle r="6.5" fill="#d63a26" />
          <path d="M0 -6.5 A6.5 6.5 0 0 1 0 6.5 A9 9 0 0 0 0 -6.5 Z" fill="#a31f1c" />
        </g>,
      );
    if (p === 'passionsfrugt')
      foran.push(
        <g key={p} transform={`translate(${midt} ${f.top + 1})`}>
          <ellipse rx="13" ry="6" fill="#6d2a4a" />
          <ellipse rx="11" ry="4.600" fill="#fff1cf" />
          <ellipse rx="9" ry="3.500" fill="#f2a31b" />
          <path d="M-5 0h.01M-1.500 -1.200h.01M2 .8h.01M5.500 -.4h.01M-1.800 1.700h.01" stroke="#3b1c14" stroke-width="2" stroke-linecap="round" />
        </g>,
      );
    if (p === 'jordbaeris' || p === 'havtornis')
      bag.push(
        <g key={p} transform={`translate(${x1 + 17} ${y + 27}) rotate(-10)`}>
          <rect x="-2.5" y="-46" width="5" height="16" rx="2" fill="#dcb47a" />
          <path d="M-10 26 V-26 Q-10 -33 -4 -33 H4 Q10 -33 10 -26 V26 Z" fill={p === 'jordbaeris' ? '#ee5470' : '#f7a21f'} />
          <path d="M3 -33 H4 Q10 -33 10 -26 V26 H3 Z" fill={p === 'jordbaeris' ? '#c93355' : '#d97f10'} />
        </g>,
      );
    if (p === 'selleri')
      bag.push(
        <g key={p} transform={`translate(${x1 + 16} ${y})`}>
          <path d="M-3 40 L-6 -22 H2 L6 40 Z" fill="#9cc65a" />
          <path d="M-1 38 L-3 -20" stroke="#6f9c37" stroke-width="1.400" />
          <path d="M-2 -20 C-16 -22 -14 -36 -5 -33 C-6 -44 6 -44 4 -33 C14 -35 13 -21 -2 -20 Z" fill="#4c8f38" />
        </g>,
      );
    if (p === 'hindbaer')
      foran.push(
        <g key={p} transform={`translate(${midt - 9} ${f.top + 3})`}>
          {[[0, 0], [14, 2]].map(([a, b], k) => (
            <g key={k} transform={`translate(${a} ${b})`}>
              <circle r="6" fill="#c81f45" />
              <path d="M-3 -2h.01M0 -3.500h.01M3 -2h.01M-3.500 1.500h.01M0 .5h.01M3.500 1.500h.01M0 4h.01" stroke="#ee6d88" stroke-width="2.400" stroke-linecap="round" />
            </g>
          ))}
        </g>,
      );
    if (p === 'oliven')
      foran.push(
        <g key={p}>
          <path d={`M${midt + 32} ${y - 14} L${midt - 14} ${f.top + 16}`} stroke={PEN} stroke-width="1.4" stroke-linecap="round" />
          <ellipse cx={midt - 2} cy={f.top + 9} rx="8" ry="6.5" fill="#8a9a2c" transform={`rotate(-33 ${midt - 2} ${f.top + 9})`} />
          <circle cx={midt - 7} cy={f.top + 12} r="2.2" fill="#d63a26" />
        </g>,
      );
    if (p === 'boenner')
      foran.push(
        <g key={p}>
          {[[-9, 1], [0, 5], [9, 1]].map(([a, b], k) => (
            <g key={k} transform={`translate(${midt + a!} ${f.top + b!}) rotate(${k * 60 - 60})`}>
              <ellipse rx="4.6" ry="3" fill="#3a1d0f" />
              <path d="M-3.4 0 Q0 1.4 3.4 0" stroke="#a8744d" stroke-width="0.8" fill="none" />
            </g>
          ))}
        </g>,
      );
    if (p === 'salt') foran.push(<path key={p} d={`M${x1} ${y} H${midt + 4}`} stroke={PEN} stroke-width="2.4" stroke-dasharray="0.2 2.9" stroke-linecap="round" />);
    if (p === 'frugt' || p.endsWith('skiver'))
      iVaesken.push(
        ...([[46, 54, 0], [73, 72, 1], [48, 94, 2], [74, 112, 0]] as const).map(([a, b, k]) => {
          const [skal, koed] = p !== 'frugt' ? { limeskiver: ['#3f8a35', '#cbe58e'], appelsinskiver: ['#ef7a12', '#ffc062'], citronskiver: ['#e3ad10', '#fdec86'], ferskenskiver: ['#ea7f4a', '#ffc98a'] }[p as 'limeskiver'] : ([['#ef7a12', '#ffc062'], ['#e3ad10', '#fdec86'], ['#b3252b', '#fbeecb']] as const)[k]!;
          return (
            <g key={`${p}${b}`} transform={`translate(${a} ${b}) scale(.8)`}>
              <Skive x={0} y={0} skal={skal!} koed={koed!} />
            </g>
          );
        }),
      );
    if (p === 'agurk')
      iVaesken.push(
        ...[[midt - 9, f.top + 22], [midt + 9, f.top + 47], [midt - 7, f.top + 70]].map(([a, b], k) => (
          <g key={p + k} transform={`translate(${a} ${b})`}>
            <circle r="11" fill="#3f8a45" />
            <circle r="9.3" fill="#e6f3cf" />
            <path d="M0 -5 V-3 M0 5 V3 M-5 0 H-3 M5 0 H3 M-3.5 -3.5 l1.2 1.2 M3.5 3.5 l-1.2 -1.2" stroke="#8ab868" stroke-width="1.4" stroke-linecap="round" />
          </g>
        )),
      );
  }
  return (
    <>
      <defs>
        <clipPath id={`${n}k`}>
          <path d={f.krop} />
        </clipPath>
      </defs>
      <path d="M52 124 L78 126 L128 114 L150 102 L138 100 L96 113 Z" fill="var(--skygge)" />
      {bag}
      {f.fod && (
        <>
          <path d={`M60 ${f.bund} V124`} stroke="var(--fod)" stroke-width="1.9" />
          <path d="M42 125 Q60 118 78 125 Q60 128 42 125 Z" fill="var(--fod)" />
        </>
      )}
      {f.hank && <path d={f.hank} fill="none" stroke={PEN} stroke-width="8" stroke-linecap="round" />}
      {f.hank && <path d={f.hank} fill="none" stroke="var(--glas)" stroke-width="5.600" stroke-linecap="round" />}
      <path d={f.krop} fill="var(--glas)" />
      <g clip-path={`url(#${n}k)`}>
        <rect y={f.top} width="120" height={f.bund - f.top + 2} fill={farve[0]} />
        {kendt?.lagdelt ? <path d={`M0 ${f.top + lagHoejde} Q30 ${f.top + lagHoejde - 6} 60 ${f.top + lagHoejde} T120 ${f.top + lagHoejde} V${f.bund + 2} H0 Z`} fill={farve[1]} /> : <path d={`M${midt + 10} ${f.top} H120 V${f.bund + 2} H${midt - 2} Z`} fill={farve[1]} />}
        {kendt?.lag?.map((c, k, alle) => <rect key={k} y={f.top + (k * (f.bund - f.top + 2)) / alle.length} width="120" height={(f.bund - f.top + 2) / alle.length + 0.5} fill={c} />)}
        {iVaesken}
        {!udenIs &&
          f.is.map(([a, b, v], k) => (
            <g key={k} transform={`rotate(${v} ${a + 8} ${b + 8})`}>
              <rect x={a + 1} y={b} width="17" height="17" fill="#fff" fill-opacity="0.55" />
              <path d={`M${a + 1} ${b} h17 v17`} fill="none" stroke="#6b675d" stroke-width="0.7" />
            </g>
          ))}
        {kendt?.skum && <rect y={f.top} width="120" height="8" fill={kendt.skum} />}
      </g>
      <path d={f.krop} fill="none" stroke={PEN} stroke-width="1.2" stroke-linejoin="round" />
      {foran}
    </>
  );
}

/** Står altid ved siden af navnet, så skærmlæsere springer den over. */
export const DrinkTegning = ({ id, version }: { id?: string; version: Version }) => (
  <svg class="drinkbillede" viewBox="0 0 120 134" aria-hidden="true">
    <Drik id={id} version={version} />
  </svg>
);
