import type { Enhed, Ingrediens, Trin } from './typer';

// Små hjælpere, så opskrifterne kan skrives kort.

export const ml = (vare: string, maengde: number, mere: Partial<Ingrediens> = {}): Ingrediens => ({
  vare,
  maengde,
  enhed: 'ml',
  ...mere,
});
export const i = (vare: string, maengde: number | null, enhed: Enhed, mere: Partial<Ingrediens> = {}): Ingrediens => ({
  vare,
  maengde,
  enhed,
  ...mere,
});

export const iba = (side: string) => ({ kilde: `https://iba-world.com/iba-cocktail/${side}/`, verificeret: true });
export const skolen = { kilde: null, verificeret: false };

export const SIRUP_NOTE = 'IBA skriver ikke, hvor stærk sirupen er. Vi bruger 1:1. Det er appens antagelse.';
export const AEG_NOTE = 'Brug pasteuriseret æggehvide. Den skummer fint, og risikoen for salmonella er lille.';
export const BITTERS_NOTE = 'Angostura er udeladt her, fordi den selv er spiritus. Et par stænk er lidt, men lidt er ikke nul.';

export const koelGlas: Trin = { tekst: 'Sæt glasset i fryseren, eller fyld det med is og vand. En kold drink i et lunt glas er en lunken drink om lidt.' };
export const ryst = (sek = 12): Trin => ({
  tekst: 'Fyld shakeren med is, luk den, og ryst hårdt. Stop, når metallet er så koldt, at det er ubehageligt at holde på.',
  timer: { sek, navn: 'Ryst' },
});
export const roer = (sek = 30): Trin => ({
  tekst: 'Fyld op med is, og rør roligt rundt langs kanten. Du vil have kulde og lidt vand, ikke luft.',
  timer: { sek, navn: 'Rør' },
});
export const siOp: Trin = { tekst: 'Hæld isen ud af glasset, hvis du kølede det med is. Si drinken op.' };
export const lavTe: Trin = {
  tekst: 'Bryg teen dobbelt så stærk, som du ville drikke den, og lad den blive helt kold. Teen giver den tørhed, som spiritussen ellers står for.',
};
export const ENEBAER_NOTE = 'Er du gravid, eller har du en nyresygdom, så spørg din læge, før du bruger enebær.';
export const NUL_NOTE = 'Nogle alkoholfri vine og bittere indeholder op til cirka 0,5 % alkohol. Kig på etiketten, hvis det skal være helt nul.';
