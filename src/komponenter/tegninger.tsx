import type { ComponentChildren } from 'preact';
import type { Glas, Metode } from '../indhold/typer';

const Tegning = ({ children, titel, str = 24, boks = 24 }: { children: ComponentChildren; titel?: string; str?: number; boks?: number }) => (
  <svg
    viewBox={`0 0 ${boks} ${boks}`}
    width={str}
    height={str}
    fill="none"
    stroke="currentColor"
    stroke-width={boks === 24 ? 1.6 : 2}
    stroke-linecap="round"
    stroke-linejoin="round"
    role={titel ? 'img' : undefined}
    aria-label={titel}
    aria-hidden={titel ? undefined : 'true'}
  >
    {children}
  </svg>
);

export const glasNavn: Record<Glas, string> = {
  lavt: 'Lavt glas',
  hoejt: 'Højt glas',
  coupe: 'Cocktailglas',
  martini: 'Martiniglas',
  vin: 'Vinglas',
  cobbler: 'Cobblerglas',
  floejte: 'Champagneglas',
  shot: 'Shotglas',
  kande: 'Kande',
};

export const metodeNavn: Record<Metode, string> = { ryst: 'Rystes', roer: 'Røres', byg: 'Bygges i glasset' };

const metodeStreger: Record<Metode, string> = {
  // Shaker med bevægelsesstreger
  ryst: 'M24 24 L27 54 H37 L40 24 Z M25 24 L27 14 H37 L39 24 M29 14 V9 H35 V14 M14 22 L10 28 L14 34 M50 22 L54 28 L50 34',
  // Røreglas med barske
  roer: 'M16 22 L18 54 H44 L46 22 M16 22 L12 18 M30 48 L46 6 M27 50 a3.5 2.5 -30 1 0 5 -3 M17 32 H45',
  // Lavt glas med is og en dråbe på vej ned
  byg: 'M14 26 L17 54 H47 L50 26 M23 38 h9 v9 h-9 z M35 36 l7 2 l-2 7 l-7 -2 z M32 6 C28 12 27 14 27 16 a5 5 0 0 0 10 0 C37 14 36 12 32 6 Z',
};

export const MetodeTegning = ({ metode, str = 40 }: { metode: Metode; str?: number }) => (
  <Tegning boks={64} str={str}>
    <path d={metodeStreger[metode]} />
  </Tegning>
);

const ikoner = {
  skole: 'M3 6 C6 4.5 9 4.5 12 6.5 C15 4.5 18 4.5 21 6 V18.5 C18 17 15 17 12 19 C9 17 6 17 3 18.5 Z M12 6.5 V19',
  opskrifter: 'M4 4 H20 L12 12.5 Z M12 12.5 V20 M8 20 H16',
  barskab: 'M4 3 H20 V21 H4 Z M4 13 H20 M8 13 V9.5 L9 8.5 V6 M11 13 V9.5 L10 8.5 V6 M15 13 V8 M17.5 13 V8 M9 17 H15',
  vaerktoej: 'M6 3 H18 L13.5 11.5 H10.5 Z M10.5 11.5 L7.5 21 H16.5 L13.5 11.5',
  logbog: 'M6 3 H19 V21 H6 Z M6 3 V21 M9.5 8 H15.5 M9.5 12 H15.5 M9.5 16 H13',
  tilbage: 'M15 5 L8 12 L15 19',
  ned: 'M6 9 L12 15 L18 9',
  luk: 'M6 6 L18 18 M18 6 L6 18',
  soeg: 'M10.5 4 a6.5 6.5 0 1 0 0 13 a6.5 6.5 0 1 0 0 -13 M15.3 15.3 L20 20',
  link: 'M9 6 H5 V19 H18 V15 M13 5 H19 V11 M19 5 L11 13',
  minus: 'M6 12 H18',
  plus: 'M6 12 H18 M12 6 V18',
  flueben: 'M5 12.5 L10 17.5 L19 7',
} as const;

export type IkonNavn = keyof typeof ikoner;
export const Ikon = ({ navn, str = 24 }: { navn: IkonNavn; str?: number }) => (
  <Tegning str={str}>
    <path d={ikoner[navn]} />
  </Tegning>
);
