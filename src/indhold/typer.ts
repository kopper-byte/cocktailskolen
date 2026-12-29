export type Gruppe = 'flaske' | 'frisk' | 'basis' | 'pynt' | 'ekstra';

export interface Vare {
  navn: string;
  gruppe: Gruppe;
  /** Trin i det anbefalede barskab. */
  trin?: 1 | 2 | 3 | 4 | 'ekstra';
  /** Typisk alkoholprocent. Et skøn; flasken har det rigtige tal. */
  procent?: number;
  allergener?: string[];
}

export type Enhed = 'ml' | 'stænk' | 'barske' | 'tsk' | 'stk' | 'blade' | 'kviste' | 'top op';

export interface Ingrediens {
  /** Nøgle i varer.ts */
  vare: string;
  maengde: number | null;
  enhed: Enhed;
  /** Bruges i stedet for varens navn, fx "sukkerknald". */
  navn?: string;
  navnFlertal?: string;
  /** Upræcist mål, som kilden skriver det, fx "et par stænk". */
  omtrent?: string;
  /** Skrives som "ca." */
  ca?: boolean;
  valgfri?: boolean;
  /** Boblerne: tæller med i drinken, men ikke i grundlaget for smeltevand. */
  top?: boolean;
  /** Volumen til beregneren, når målet ikke er i ml. Et skøn. */
  skoenMl?: number;
  /** Alkoholprocent for varer, der ikke står i varer.ts. */
  procent?: number;
  /** Ud over varens egne, fx selleri i sellerisalt. */
  allergener?: string[];
}

export type Metode = 'ryst' | 'roer' | 'byg';
export type Glas = 'lavt' | 'hoejt' | 'coupe' | 'martini' | 'vin' | 'cobbler' | 'floejte' | 'shot' | 'kande';

export interface Trin {
  tekst: string;
  /** Varer, der bruges i trinnet. Målene hentes fra ingredienslisten. */
  brug?: string[];
  timer?: { sek: number; navn: string };
}

export type VersionId = 'iba' | 'skole' | 'alkoholfri';

export interface Version {
  ingredienser: Ingrediens[];
  metode: Metode;
  glas: Glas;
  garniture: string;
  trin: Trin[];
  kilde: string | null;
  verificeret: boolean;
  noter?: string[];
  /** Kander: målene gælder hele kanden, og den rækker til så mange glas. */
  portioner?: number;
}

export type Familie = 'Sour' | 'Old Fashioned' | 'Martini' | 'Highball' | 'Spritz' | 'Shot' | 'Kande';

export interface Opskrift {
  id: string;
  navn: string;
  /** Andre navne, der skal kunne søges på. */
  ogsaa?: string[];
  familie: Familie;
  svaerhed: 1 | 2 | 3;
  smag: { sur: number; soed: number; bitter: number; staerk: number; frisk: number };
  kort: string;
  hvorfor: string;
  smagEfter: string;
  versioner: Partial<Record<VersionId, Version>>;
  /** `skab` peger på en vare, der kan bruges i stedet, når barskabet regnes ud. */
  udskiftninger: { fra: string; til: string; tekst: string; skab?: string }[];
  /** Pynt fra barskabet. Blokerer aldrig en drink. */
  pynt?: string[];
  varianter?: { navn: string; tekst: string }[];
  /** Modul og lektion, fx "2.1". */
  lektion: string;
  /** Ligger uden for de 13 kernedrinks og tæller ikke med i barskabet. */
  ekstra?: true;
}

export interface Spoergsmaal {
  tekst: string;
  svar: { tekst: string; rigtigt?: true; forklaring: string }[];
}

/** I alle tekster kan [[ord]] eller [[vist tekst|ord]] linke til ordbogen. */
export interface Lektion {
  id: string;
  titel: string;
  minutter: number;
  pointen: string;
  /** Højst 150 ord i alt. */
  hvorfor: string[];
  proev: { brug: string; trin: string[]; note?: string };
  smag: string[];
  fejl: { fejl: string; ret: string };
  quiz: [Spoergsmaal, Spoergsmaal, Spoergsmaal];
  /** Opskrifter, der linkes til. Udelades den, bruges modulets drinks, der hører til lektionen. */
  drinks?: string[];
  /** En knap til det sted i appen, hvor øvelsen fortsætter. */
  handling?: { tekst: string; link: string };
}

export interface Modul {
  nr: number;
  titel: string;
  kort: string;
  drinks: string[];
  lektioner: Lektion[];
  /** Uden opskrift er det brugerens egen drink. */
  proeve: { opgave: string; opskrift?: string; tjek: string[] };
}
