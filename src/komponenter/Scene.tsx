import type { ComponentChildren } from 'preact';
import type { Version } from '../indhold/typer';
import { varer } from '../indhold/varer';
import { Drik, billedtekst } from './DrinkTegning';

// Alle scener er tegnet her til appen. Motiverne er vores egne, og intet er taget fra eksisterende plakater.
// Farver med var(...) skifter sammen med temaet: dag i baren og aften i baren (se stil.css).

const SORT = 'var(--figur)';
const BLAEK = '#17171a';
const ROED = '#d63a26';
const GUL = '#f6c81e';
const BLAA = '#2f66b8';
const GRAA = '#8d8a80';
const HVID = '#ffffff';
const HUD = '#dd8f4e';
const LYST = '#e9b21c';
const RUST = '#b5391c';
const PEN = 'var(--pen)';
const SKYGGE = 'var(--skygge)';

const Streg = ({ d, f = PEN, w = 1 }: { d: string; f?: string; w?: number }) => <path d={d} fill="none" stroke={f} stroke-width={w} stroke-linecap="round" stroke-linejoin="round" />;
const Flade = ({ d, f, o }: { d: string; f: string; o?: number }) => <path d={d} fill={f} opacity={o} />;
const SkyggeSide = ({ d }: { d: string }) => <path d={d} fill="#000" opacity="0.14" />;

const Glas = ({ x, y, f }: { x: number; y: number; f: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <Flade d="M-4.5 -10 H4.5 L0 -4.5 Z" f={HVID} />
    <Flade d="M-3.4 -8.6 H3.4 L0 -4.5 Z" f={f} />
    <Streg d="M0 -4.5 V0 M-2.2 0 H2.2" f={PEN} w={0.8} />
  </g>
);

type Farvepar = [glas: string, etiket: string];
export const Flaske = ({ x = 0, y = 0, s = 1, f }: { x?: number; y?: number; s?: number; f: Farvepar }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Flade d="M-5 0 V-17 Q-5 -21 -2 -23 V-32 H2 V-23 Q5 -21 5 -17 V0 Z" f={f[0]} />
    <path d="M1 0 V-22 Q5 -21 5 -17 V0 Z" fill="#000" opacity="0.2" />
    <Flade d="M-5 -14 H5 V-5 H-5 Z" f={f[1]} />
    <Flade d="M-2 -34 H2 V-30 H-2 Z" f={SORT} />
  </g>
);

type Punkt = [number, number];
type Lem = [Punkt, Punkt, Punkt];
type Arm = 'ned' | 'hofte' | 'skaal' | 'bakke' | 'frem';
const arme: Record<Arm, Lem> = {
  ned: [[8, -78], [11, -65], [9, -52]],
  hofte: [[8, -78], [16, -67], [7, -60]],
  skaal: [[8, -78], [15, -70], [17, -83]],
  bakke: [[8, -79], [17, -72], [21, -88]],
  frem: [[8, -78], [13, -68], [22, -68]],
};

export interface Gaest {
  kvinde?: boolean;
  top: string;
  bund: string;
  haar: string;
  hat?: 'bowler' | 'bloed' | 'baret' | 'sol';
  prikker?: boolean;
  butterfly?: boolean;
}
interface PersonValg {
  g: Gaest;
  x: number;
  y: number;
  s?: number;
  arm?: Arm;
  venstre?: Arm;
  vend?: boolean;
  skaal?: string;
  bakke?: boolean;
  flaske?: Farvepar;
}

function Person({ g, x, y, s = 1, arm = 'ned', venstre = 'ned', vend, skaal, bakke, flaske }: PersonValg) {
  const Arm = ({ p }: { p: Lem }) => {
    const [[ax, ay], [ex, ey], [hx, hy]] = p;
    return (
      <>
        <Streg d={`M${ax} ${ay} L${ex} ${ey}`} f={g.top} w={4.6} />
        <Streg d={`M${ex} ${ey} L${hx} ${hy}`} f={g.kvinde ? HUD : g.top} w={g.kvinde ? 2.8 : 3.4} />
        <circle cx={hx} cy={hy} r="2.2" fill={HUD} />
      </>
    );
  };
  const [hx, hy] = arme[arm][2];
  return (
    <g transform={`translate(${x} ${y}) scale(${vend ? -s : s} ${s})`}>
      {!vend && <Flade d="M-4 0 L10 -3 L46 -6 L60 -4 L42 -1 L8 2 Z" f={SKYGGE} />}
      {g.kvinde ? (
        <>
          <Flade d="M-4.6 -36 L-3.6 -16 L-3.4 -2 L-1.8 -2 L-1 -16 L-.4 -36 Z M.4 -36 L1.6 -16 L3.4 -2 L5 -2 L4.6 -16 L5.2 -36 Z" f={HUD} />
          <Flade d="M-4 -3 L-1.4 -3 L-1.2 0 L-6.5 0 Z M3 -3 L5.4 -3 L8.5 0 L3.4 0 Z" f={SORT} />
        </>
      ) : (
        <>
          <Flade d="M-7 -52 H7 L6.8 -26 L7.4 -1.5 H3 L.4 -40 L-3.4 -1.5 H-7.6 L-7 -26 Z" f={g.bund} />
          <Flade d="M-7.8 -2 H-3 V0 H-12 Z M2.8 -2 H7.6 L12 0 H2.8 Z" f={SORT} />
        </>
      )}
      <Arm p={arme[venstre].map(([a, b]) => [-a, b]) as Lem} />
      {g.kvinde ? (
        <>
          <Flade d="M-5 -62 L-14 -34 Q0 -30 14 -34 L5 -62 Z" f={g.bund} />
          <SkyggeSide d="M2 -62 L5 -62 L14 -34 Q9 -32.4 5 -32 Z" />
          <Flade d="M-8.5 -81 Q0 -76 8.5 -81 L5 -61 H-5 Z" f={g.top} />
          {g.prikker && <path d="M-3 -56h.01M3 -55h.01M-6 -48h.01M0 -49h.01M6 -47h.01M-9 -40h.01M-3 -41h.01M3 -41h.01M9 -39h.01M0 -35h.01" stroke="#fff" stroke-width="2" stroke-linecap="round" />}
          <Flade d="M-8 -81.5 Q0 -86 8 -81.5 Q0 -75 -8 -81.5 Z" f={HUD} />
        </>
      ) : (
        <>
          <Flade d="M-10.5 -80 Q-6 -84 0 -84 Q6 -84 10.5 -80 L7.6 -48 H-7.6 Z" f={g.top} />
          <SkyggeSide d="M3 -83 Q7 -83 10.5 -80 L7.6 -48 H4 Z" />
          <Flade d="M-3.4 -84 H3.4 L0 -67 Z" f={HVID} />
          <Flade d={g.butterfly ? 'M-3.4 -82.4 L0 -80.6 L3.4 -82.4 V-78 L0 -80 L-3.4 -78 Z' : 'M-1 -82 H1 L1.4 -72 L0 -70 L-1.4 -72 Z'} f={g.top === SORT ? ROED : BLAEK} />
        </>
      )}
      <Flade d="M-1.9 -88 H1.9 V-81 H-1.9 Z" f={HUD} />
      {g.kvinde && <Flade d="M-6.6 -91 C-9 -106 8 -107 7 -92 C8 -88 6 -85 4 -86 L-4 -86 C-7 -85 -7 -88 -6.6 -91 Z" f={g.haar} />}
      <Flade d="M-4.8 -98 Q0 -103 4.8 -98 Q5.4 -89 0 -84.6 Q-5.4 -89 -4.8 -98 Z" f={HUD} />
      <Flade d="M-5.2 -95 Q-5 -103 2 -102.5 Q6 -101 5.2 -95 Q3 -99 -1 -99 Q-4 -98.6 -5.2 -95 Z" f={g.haar} />
      <Streg d="M-3.4 -94.4 q1.1 -1.1 2.2 0 M1.2 -94.4 q1.1 -1.1 2.2 0" f={BLAEK} w={0.7} />
      <Streg d="M.2 -94 L1.3 -91.6 H.2" f={BLAEK} w={0.45} />
      <Flade d="M-2.4 -90.4 Q0 -87 2.4 -90.4 Z" f={HVID} />
      <Streg d="M-2.6 -90.5 Q0 -86.8 2.6 -90.5" f={ROED} w={g.kvinde ? 0.8 : 0.5} />
      {g.hat === 'bowler' && <Flade d="M-5.4 -98.5 C-5.6 -108 5.6 -108 5.4 -98.5 Z M-8.4 -98.6 Q0 -101 8.4 -98.6 Q0 -96.4 -8.4 -98.6 Z" f={SORT} />}
      {g.hat === 'bloed' && (
        <>
          <Flade d="M-5 -99 L-4 -107 Q0 -105 4 -107 L5 -99 Z M-9 -99 Q0 -102 9 -99 Q0 -96.6 -9 -99 Z" f="#c9c5b8" />
          <Flade d="M-5 -101.6 H5 V-99.4 H-5 Z" f={BLAEK} />
        </>
      )}
      {g.hat === 'baret' && (
        <>
          <Flade d="M-7 -99 C-10 -106 6 -109 8 -101 Q2 -99 -7 -99 Z" f={ROED} />
          <Streg d="M-1 -105 l.4 -2.4" f={ROED} />
        </>
      )}
      {g.hat === 'sol' && (
        <>
          <Flade d="M-13 -98 Q0 -103 13 -98 Q0 -94.5 -13 -98 Z M-5 -99 C-5 -107 5 -107 5 -99 Z" f={GUL} />
          <Flade d="M-5 -101 H5 V-99 H-5 Z" f={BLAEK} />
        </>
      )}
      <Arm p={arme[arm]} />
      {bakke && (
        <>
          <Flade d={`M${hx - 13} ${hy - 2.4} H${hx + 13} L${hx + 10} ${hy - 0.6} H${hx - 10} Z`} f="#aeb4b5" />
          <Glas x={hx - 7} y={hy - 2.4} f={ROED} />
          <Glas x={hx} y={hy - 2.4} f={GUL} />
          <Glas x={hx + 7} y={hy - 2.4} f="#8fb84a" />
        </>
      )}
      {skaal && <Glas x={hx} y={hy + 2} f={skaal} />}
      {flaske && (
        <>
          <Flaske x={hx + 2} y={hy + 6} s={1.05} f={flaske} />
          <circle cx={hx} cy={hy} r="2.2" fill={HUD} />
        </>
      )}
    </g>
  );
}

const Gravhund = ({ x, y, s = 0.86, vend }: { x: number; y: number; s?: number; vend?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${vend ? -s : s} ${s})`}>
    <Flade d="M-20 0 L10 2 L44 5 L30 8 L-10 5 Z" f={SKYGGE} />
    <Flade
      d="M-22 -13 C-32 -16 -34 -24 -37 -28 C-31 -26 -27 -20 -20 -19 C-6 -20 8 -20 16 -20 C18 -27 23 -31 29 -30 C34 -29 37 -26 43 -25 C45 -24 44 -21 41 -20.6 C35 -20 31 -18 28 -14 C26 -9 24 -7 22 -7 L23 0 H17.6 L16 -7 C6 -6 -6 -6 -13 -7 L-13 0 H-18.4 L-20 -7 C-23 -8 -23 -11 -22 -13 Z"
      f="var(--hund)"
    />
    <Flade d="M24 -30 C19 -28 18 -20 20 -15 C24 -15 27 -20 27 -27 Z" f="#5c2c12" />
    <circle cx="32" cy="-26" r="1.1" fill={BLAEK} />
    <circle cx="43" cy="-24" r="1.7" fill={BLAEK} />
    <Flade d="M18 -19 L24 -12 L21.6 -10.6 L15.6 -17 Z" f={ROED} />
    <Streg d="M-16 -12 q3 -2 6 0 M-6 -14 q3 -2 6 0 M4 -12 q3 -2 6 0" f="#5c2c12" w={0.9} />
  </g>
);
const Appelsin = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="11" cy="7" rx="14" ry="2.2" fill={SKYGGE} />
    <circle r="7.5" fill="#f08a1c" />
    <path d="M0 -7.5 A7.5 7.5 0 0 1 0 7.5 A11 11 0 0 0 0 -7.5 Z" fill="#cf6410" />
    <path d="M-1 -6.7 q4.5 -6 8.2 -3.7 q-1.5 4.5 -8.2 3.7 Z" fill="#3f7d3a" />
  </g>
);

/** Byen bag baren. Om aftenen er der lys i vinduerne (se .aften i stil.css). */
const By = ({ y }: { y: number }) => (
  <g>
    <circle class="aften" cx="338" cy={y - 62} r="13" fill="#f3e3b0" />
    {[34, 26, 40, 30, 38, 24, 42, 30, 36, 26, 40, 30, 38, 26, 40, 30].map((h, i) => {
      const x = i * 25 - 4;
      return (
        <g key={i}>
          <path d={`M${x} ${y} V${y - h} h6 v-9 h4 v9 h6 V${y} Z`} fill="var(--by)" />
          <path class="aften" d={`M${x + 4} ${y - h + 8} h3 v4 h-3 z M${x + 10} ${y - h + 16} h3 v4 h-3 z`} fill={GUL} opacity={i % 3 ? 0.8 : 0.35} />
        </g>
      );
    })}
    <Streg d={`M0 ${y} H390`} w={0.8} />
  </g>
);

const tjener: Gaest = { top: HVID, bund: SORT, haar: SORT, butterfly: true };
const gaester = {
  roed: { kvinde: true, top: ROED, bund: HVID, haar: SORT },
  bowler: { top: SORT, bund: SORT, haar: SORT, hat: 'bowler' },
  prik: { kvinde: true, top: HVID, bund: BLAA, haar: LYST, hat: 'sol', prikker: true },
  baret: { kvinde: true, top: BLAA, bund: HVID, haar: SORT, hat: 'baret' },
  graa: { top: GRAA, bund: SORT, haar: LYST, hat: 'bloed' },
  gul: { kvinde: true, top: GUL, bund: GUL, haar: RUST },
  jakke: { top: ROED, bund: SORT, haar: SORT },
} satisfies Record<string, Gaest>;

const Ramme = ({ h, navn, children, klasse = 'scene' }: { h: number; navn?: string; children: ComponentChildren; klasse?: string }) => (
  <svg class={klasse} viewBox={`0 0 390 ${h}`} role={navn ? 'img' : undefined} aria-label={navn} aria-hidden={navn ? undefined : 'true'}>
    {children}
  </svg>
);

const Shaker = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Flade d="M10 0 L64 -12 L96 -14 L70 -3 L20 3 Z" f={SKYGGE} />
    <Flade d="M-16 0 L-21 -58 H21 L16 0 Z" f="#c9d0d2" />
    <Flade d="M4 0 L6 -58 H21 L16 0 Z" f="#98a2a5" />
    <Flade d="M-21 -60 C-20 -78 -10 -82 -8 -86 V-92 H8 V-86 C10 -82 20 -78 21 -60 Z" f="#dde2e3" />
    <Flade d="M6 -60 C6 -78 3 -82 3 -92 H8 V-86 C10 -82 20 -78 21 -60 Z" f="#98a2a5" />
    <Flade d="M-7 -94 V-104 H7 V-94 Z" f="#c9d0d2" />
    <Streg d="M-21 -59 H21" f={BLAEK} w={0.8} />
  </g>
);

const reol: Farvepar[] = [['#dfe9ea', BLAA], [ROED, HVID], ['#7a4a1c', GUL], ['#2e6b45', HVID], ['#4d1b1b', GUL], ['#f08a1c', BLAEK], ['#f3e3a0', '#2e6b45']];

const scener = {
  /** Baren med nogle få gæster. Tjeneren har tabt en appelsin, og gravhunden er på den. */
  forside: (
    <>
      <By y={92} />
      <Person g={gaester.roed} x={36} y={196} s={1.2} arm="skaal" skaal={ROED} />
      <Person g={gaester.bowler} x={80} y={202} s={1.2} venstre="hofte" />
      <Person g={gaester.prik} x={128} y={197} s={1.2} arm="skaal" skaal={GUL} />
      <Person g={tjener} x={204} y={212} s={1.36} arm="bakke" bakke />
      <Person g={gaester.graa} x={304} y={202} s={1.2} arm="hofte" vend />
      <Person g={gaester.gul} x={350} y={197} s={1.2} arm="skaal" skaal={ROED} vend />
      <Streg d="M390 226 C300 250 300 320 390 344" w={0.9} />
      <Streg d="M212 224 C176 252 206 298 262 297 S 322 292 336 290" />
      <Gravhund x={262} y={292} />
      <Appelsin x={342} y={284} />
    </>
  ),
  barskab: (
    <>
      {[62, 124].map((y, r) => (
        <g key={y}>
          {reol.map((_, i) => (i + r) % 6 !== 4 && <Flaske key={i} x={34 + i * 29} y={y} s={1.18} f={reol[(i + r * 3) % reol.length]!} />)}
          <path d={`M14 ${y} H232 V${y + 4} H14 Z`} fill={SORT} />
        </g>
      ))}
      <Streg d="M0 172 C110 150 210 196 390 158" w={0.9} />
      <Person g={tjener} x={278} y={172} s={1.36} arm="frem" flaske={reol[1]} venstre="hofte" vend />
      <Gravhund x={338} y={186} s={0.8} vend />
    </>
  ),
  vaerktoej: (
    <>
      <Streg d="M0 160 C120 196 220 120 390 172" w={0.9} />
      <Shaker x={196} y={166} s={1.4} />
      <g transform="translate(284 170)">
        <Flade d="M8 0 L50 -8 L70 -8 L48 -1 Z" f={SKYGGE} />
        <Flade d="M-20 -64 H20 L5 -30 L15 0 H-15 L-5 -30 Z" f={GUL} />
        <path d="M4 -64 H20 L5 -30 L15 0 H3 L0 -30 Z" fill="#000" opacity="0.18" />
      </g>
      <Person g={gaester.baret} x={92} y={174} s={1.4} arm="skaal" skaal={GUL} />
      <Gravhund x={344} y={188} s={0.7} vend />
    </>
  ),
  logbog: (
    <>
      <Streg d="M0 176 C130 150 250 196 390 150" w={0.9} />
      <Flade d="M250 160 L352 146 L378 148 L280 168 Z" f={SKYGGE} />
      <Flade d="M150 48 Q192 36 214 50 Q238 36 280 48 V154 Q238 142 214 156 Q192 142 150 154 Z" f={HVID} />
      <path d="M214 50 Q238 36 280 48 V154 Q238 142 214 156 Z" fill="#000" opacity="0.07" />
      <Streg d="M150 48 Q192 36 214 50 Q238 36 280 48 V154 Q238 142 214 156 Q192 142 150 154 Z M214 50 V156" f={BLAEK} w={1.2} />
      <Streg d="M162 70 q20 -5 40 0 M162 84 q20 -5 40 0 M162 98 q14 -4 26 -2 M228 72 h34 l-17 20 z M245 92 v22 M235 114 h20" f={ROED} w={1.6} />
      <Person g={gaester.graa} x={98} y={174} s={1.4} arm="frem" />
      <g transform="translate(132 78) rotate(24)">
        <Flade d="M-4 -56 H4 V34 L0 46 L-4 34 Z" f={GUL} />
        <Flade d="M-4 34 H4 L0 46 Z" f="#f0d2a4" />
        <Flade d="M-4 -56 H4 V-49 H-4 Z" f={ROED} />
      </g>
      <Gravhund x={334} y={184} s={0.8} vend />
    </>
  ),
  skole: (
    <>
      <Streg d="M0 168 C100 196 260 136 390 170" w={0.9} />
      <Streg d="M168 134 L156 172 M266 134 L278 172" f="#a5713a" w={4} />
      <Flade d="M150 30 H284 V138 H150 Z" f="#a5713a" />
      <Flade d="M155 35 H279 V133 H155 Z" f="#24413a" />
      <Streg d="M192 56 C192 82 206 88 217 88 C228 88 242 82 242 56 Z M217 88 V114 M202 114 H232 M194 66 H240" f="#f4efdf" w={1.8} />
      <Streg d="M254 62 h14 M254 74 h14 M254 86 h9" f={GUL} w={1.8} />
      <Person g={tjener} x={106} y={174} s={1.42} arm="frem" venstre="hofte" />
      <Person g={gaester.prik} x={324} y={178} s={1.2} arm="hofte" vend />
      <Gravhund x={42} y={186} s={0.72} />
    </>
  ),
  hund: (
    <>
      <Streg d="M0 58 C90 20 170 92 262 74 S 330 60 352 60" />
      <Gravhund x={236} y={72} s={1.05} />
      <Appelsin x={352} y={58} />
    </>
  ),
};
const hoejder: Record<SceneNavn, number> = { forside: 330, barskab: 196, vaerktoej: 196, logbog: 196, skole: 196, hund: 88 };
export type SceneNavn = keyof typeof scener;

/** Pynt øverst på en side. Siden kan bruges uden den, så skærmlæsere springer den over. */
export const Scene = ({ navn }: { navn: SceneNavn }) => <Ramme h={hoejder[navn]}>{scener[navn]}</Ramme>;

const klar: Farvepar = ['#dfe9ea', BLAA];
const flaskefarve: Record<string, Farvepar> = {
  gin: klar, vodka: klar, 'lys-rom': ['#e9ecdf', ROED], tequila: ['#e9ecdf', '#2e6b45'], bourbon: ['#b0641f', HVID], rye: ['#a5571b', GUL], cognac: ['#8a451a', GUL],
  'moerk-rom': ['#4a2412', HVID], 'lagret-rom': ['#94531f', HVID], campari: [ROED, HVID], aperol: ['#f0702a', HVID], 'soed-vermouth': ['#4d1b1b', GUL], 'toer-vermouth': ['#4e7a4a', HVID],
  'triple-sec': ['#e58a2a', HVID], kaffelikoer: ['#2f170c', GUL], prosecco: ['#2e5b3c', GUL], hvidvin: ['#a9bd74', HVID], limoncello: ['#f5d32e', HVID], absint: ['#8db04a', BLAEK],
  cachaca: ['#e9ecdf', GUL], solbaerlikoer: ['#4d1230', HVID],
  vaniljevodka: ['#efe6cf', '#c9a24b'], passionslikoer: ['#f2a81d', '#ffffff'], ferskenlikoer: ['#f3a26b', '#ffffff'], maraschino: ['#e4ecdf', '#c8321f'], violetlikoer: ['#6c55a3', '#ffffff'], chartreuse: ['#8fae3c', '#ffffff'], lillet: ['#ead98f', '#c8321f'], kakaolikoer: ['#4b2816', '#e8c04a'], brombaerlikoer: ['#3b1433', '#ffffff'], hindbaerlikoer: ['#7c1739', '#e8c04a'], kirsebaerlikoer: ['#7a1420', '#ffffff'], 'irsk-whiskey': ['#c07a2c', '#2e6b45'], 'skotsk-whisky': ['#b56d22', '#ffffff'], 'roeget-whisky': ['#8f5a1d', '#1c1c1c'], pisco: ['#e9ecdf', '#c8321f'], roedvin: ['#4d1020', '#ffffff'],
  jaegermeister: ['#24452c', '#e07b2a'], karamelvodka: ['#c98f3f', '#ffffff'], 'pisang-ambon': ['#3f9a45', '#ffffff'], 'blaa-curacao': ['#2a7fd0', '#ffffff'], pernod: ['#dfe3a0', '#1f3f7a'], sambuca: ['#e4ecdf', '#1c3f8a'], galliano: ['#f3d440', ROED],
  'irsk-floedelikoer': ['#4a2a1a', GUL],
  peychaud: ['#8c2a2a', HVID], angostura: ['#4a2412', GUL], benedictine: ['#5b6b2c', ROED], 'alkoholfri-bobler': ['#2e5b3c', HVID], 'alkoholfri-bitter': [ROED, GUL],
};
/** De flasker, der skal i drinken. Højst tre, så der er plads på gulvet. */
export const flaskerI = (v: Version) =>
  v.ingredienser.filter((i) => !i.valgfri && (varer[i.vare]?.gruppe === 'flaske' || i.vare in flaskefarve)).slice(0, 3).map((i) => flaskefarve[i.vare] ?? klar);

const hold: Gaest[] = [gaester.baret, gaester.bowler, gaester.gul, gaester.graa, gaester.prik, gaester.jakke, gaester.roed];
const pladser: [number, number][] = [[34, 268], [86, 290], [142, 312]];

/** Plakaten på en opskrift: et kæmpestort glas, og én gæst for hver flaske, der skal i. */
export function DrinkScene({ id, version, navn }: { id?: string; version: Version; navn: string }) {
  const flasker = flaskerI(version);
  const foerst = [...navn].reduce((n, c) => n + c.charCodeAt(0), 0) % hold.length;
  const sted = flasker.length === 1 || !flasker.length ? [pladser[1]!] : pladser;
  return (
    <Ramme h={330} navn={billedtekst(version, navn)} klasse="scene drinkscene">
      <Streg d="M0 306 C90 284 110 204 230 168 S 372 104 390 50" w={0.9} />
      <Streg d="M164 322 C230 322 290 290 390 288" w={0.9} />
      <g transform="translate(158 6) scale(1.82)">
        <Drik id={id} version={version} />
      </g>
      {flasker.map((f, i) => (
        <Person key={i} g={hold[(foerst + i) % hold.length]!} x={sted[i]![0]} y={sted[i]![1]} s={1.16} arm="frem" flaske={f} />
      ))}
      {!flasker.length && <Person g={hold[foerst]!} x={92} y={296} s={1.2} arm="hofte" />}
      <Gravhund x={282} y={304} s={0.8} vend />
    </Ramme>
  );
}

/** Til Mette: hendes glas og en ven med korte ben. */
export const MetteScene = ({ version, id }: { version: Version; id: string }) => (
  <Ramme h={196}>
    <Streg d="M0 172 C120 140 220 200 390 156" w={0.9} />
    <g transform="translate(176 0) scale(1.38)">
      <Drik id={id} version={version} />
    </g>
    <Person g={gaester.gul} x={122} y={178} s={1.42} arm="skaal" skaal="#dbe5a0" venstre="hofte" />
    <Gravhund x={332} y={186} s={0.8} vend />
  </Ramme>
);
