import type { Opskrift } from './typer';

/**
 * Hvornår en drink var på mode. Alt er læst på Difford's Guide den 29. december 2026.
 * mode: kilden siger selv, at den var populær dengang. Ellers er året, hvor drinken opstod eller først kendes fra.
 * Drinks uden en kilde, vi har læst, står ikke her og ender under "Uden årstal". Skriv aldrig et årstal efter hukommelsen.
 */
export interface Tid {
  aar: number;
  mode?: true;
  tekst: string;
  kilde: string;
}

const D = 'https://www.diffordsguide.com';
const HALVFJERDS = `${D}/encyclopedia/1277/cocktails/1970s-cocktails-and-disco-drinks`;
const FIRS = `${D}/encyclopedia/1280/cocktails/1980s-cocktails`;
const HALVFEMS = `${D}/encyclopedia/1282/cocktails/1990s-cocktails`;
const paaMode = (aar: number, tekst: string, kilde: string): Tid => ({ aar, mode: true, tekst, kilde });
const fra = (aar: number, tekst: string, kilde: string): Tid => ({ aar, tekst, kilde });
const side = (sti: string) => `${D}/cocktails/recipe/${sti}`;

export const tider: Record<string, Tid> = {
  'mint-julep': fra(1803, 'En julep med mynte og spiritus er beskrevet i en rejsebog fra 1803. Ordet er meget ældre.', side('1330/mint-julep')),
  'gin-tonic': fra(1870, 'Regnes for at være opstået i Indien i anden halvdel af 1800-tallet.', side('835/gin-and-tonic')),
  'whiskey-sour': paaMode(1870, 'Nævnt i en avis i 1870, og allerede da så kendt, at ingen behøvede at forklare den.', `${D}/g/1133/sour-cocktails/history`),
  'old-fashioned': paaMode(1880, 'Whiskey, sukker og bitter var på mode i 1800-tallet. I midten af 1990\'erne blev den hentet frem igen i London.', `${D}/g/1198/old-fashioned-cocktail/history`),
  manhattan: paaMode(1882, 'En avis skrev i 1882, at den var kommet på mode for nylig. To år senere stod den i flere barbøger.', `${D}/g/1221/manhattan-cocktail`),
  'new-york-sour': paaMode(1883, 'I 1883 fortalte en bartender i Chicago, at gæsterne ventede rødvin på deres sour. Navnet kom på tryk i 1934.', `${D}/g/1133/sour-cocktails/whiskey-sour`),
  'john-collins': fra(1890, 'Knyttes til en tjener på et hotel i London i 1800-tallet. Året er usikkert.', side('1069/john-collins')),
  'gin-fizz': paaMode(1890, 'Stod i en barbog i 1876. Drinks af den slags var mest populære i 1890\'erne.', side('2584/south-side-fizz')),
  'south-side': fra(1890, 'Udviklet på Long Island i 1890\'erne ifølge Difford\'s. Historien om gangstere i Chicago holder nok ikke.', side('2584/south-side-fizz')),
  'clover-club': fra(1901, 'Først nævnt i en avis i New York i 1901. Navnet kommer fra en klub i Philadelphia.', side('2344/clover-club')),
  'dry-martini': paaMode(1904, 'Overtog pladsen fra sine sødere forgængere omkring år 1900. Første opskrift under navnet er fra 1904.', `${D}/g/1121/martini/martini-history`),
  aviation: fra(1916, 'Trykt i Hugo Ensslins barbog fra 1916.', side('127/aviation-cocktail-diffords-recipe')),
  'last-word': fra(1916, 'Stod på et menukort fra Detroit Athletic Club i 1916.', side('1133/the-last-word-cocktail')),
  'pisco-sour': fra(1916, 'Kendt fra Morris\' Bar i Lima, der åbnede i 1916.', side('1563/pisco-sour')),
  sidecar: paaMode(1922, 'Første opskrift er fra 1922. Bogen skriver, at den er meget populær i Frankrig.', side('4791/sidecar')),
  'french-75': fra(1926, 'Trykt i en af Harry MacElhones barbøger i 1920\'erne. Det høje, smalle glas kom først til i 1980\'erne.', `${D}/encyclopedia/1267/cocktails/french-75-cocktail-history`),
  boulevardier: fra(1927, 'Først beskrevet i Harry MacElhones bog fra 1927.', side('2955/boulevardier-cocktail')),
  'white-lady': fra(1928, 'Udgaven med gin er fra slutningen af 1920\'erne og blev kendt gennem en barbog fra Savoy i 1930.', side('2091/white-lady-cocktail')),
  'bees-knees': fra(1929, 'Kendt fra Paris i 1929.', side('2144/bees-knees')),
  americano: paaMode(1936, 'Opskrifter kendes fra 1920. En italiensk barbog fra 1936 har en hel stribe udgaver.', side('61/americano')),
  mimosa: fra(1936, 'Trykt i en barbog fra Ritz i Paris i 1936. Den er nok fra 1920\'erne.', side('1324/mimosa')),
  'vieux-carre': fra(1938, 'Trykt i en bog om drinks fra New Orleans i 1938.', side('2048/vieux-carre-cocktail')),
  bellini: fra(1945, 'Skabt på Harry\'s Bar i Venedig i 1945.', side('202/bellini-diffords-recipe')),
  'irish-coffee': fra(1945, 'Skabt i Irland i vinteren 1944 til 1945.', side('1021/irish-coffee')),
  'black-russian': fra(1949, 'Skabt på et hotel i Bruxelles i 1949.', side('236/black-russian')),
  negroni: fra(1949, 'Historien siger Firenze i 1919. Den ældste opskrift, Difford\'s har fundet, er fra 1949.', `${D}/g/1078/negroni-cocktail/history`),
  'moscow-mule': paaMode(1950, 'Skabt i begyndelsen af 1940\'erne og populær i 1950\'erne, 1960\'erne og 1970\'erne.', HALVFJERDS),
  paloma: fra(1950, 'Oprindelsen er ukendt. Den siges at være fra 1950\'erne.', side('1456/paloma')),
  kir: paaMode(1951, 'Drinken er nok fra 1904. Omkring 1951 blev den for alvor kendt, takket være borgmesteren i Dijon.', side('1107/kir')),
  margarita: fra(1953, 'Først nævnt under det navn i 1953. Mange har taget æren for den.', `${D}/g/1138/margarita-cocktail/origins-and-history`),
  vesper: fra(1953, 'Fra den første bog om James Bond, udgivet i 1953.', side('2597/vesper-dry-martini')),
  'cuba-libre': paaMode(1970, 'Opstået omkring 1900. Difford\'s har den med blandt 1970\'ernes store drinks.', HALVFJERDS),
  alexander: paaMode(1970, 'Udgaven med cognac er fra 1920\'erne. Difford\'s har den med blandt 1970\'ernes store drinks.', HALVFJERDS),
  'pina-colada': paaMode(1970, 'Nok fra 1950\'erne, men på toppen i 1970\'erne og ind i 1980\'erne.', HALVFJERDS),
  'white-russian': paaMode(1970, 'Kendt på tryk fra 1965 og en af 1970\'ernes største drinks.', HALVFJERDS),
  'tequila-sunrise': paaMode(1972, 'Udgaven her er fra omkring 1970 og blev kendt, da Rolling Stones tog den med på turné i 1972.', side('1935/tequila-sunrise')),
  'long-island-iced-tea': paaMode(1980, 'Fra 1970\'erne og på toppen i begyndelsen af 1980\'erne.', side('1190/long-island-iced-tea')),
  'singapore-sling': paaMode(1980, 'Fra begyndelsen af 1900-tallet, men havde sin storhedstid i 1980\'erne.', FIRS),
  'jungle-bird': paaMode(1980, 'Fra et hotel i Kuala Lumpur i 1970\'erne. Difford\'s har den med blandt 1980\'ernes populære drinks.', FIRS),
  'sex-on-the-beach': paaMode(1980, 'En af 1980\'ernes populære drinks. Den hang ved i 1990\'erne.', FIRS),
  'b-52': paaMode(1980, 'Skabt omkring 1977. Det mest populære shot i 1980\'erne.', FIRS),
  'slippery-nipple': paaMode(1980, 'Et af 1980\'ernes populære shots. Navnet er også fra dengang.', FIRS),
  'hot-shot': paaMode(1987, 'Skabt i Sverige i 1987 og hurtigt populær på skisportsstederne.', side('986/hot-shot')),
  'bloody-mary': paaMode(1990, 'Meget ældre, men voksede i 1990\'erne sammen med brunch.', HALVFEMS),
  bramble: paaMode(1990, 'Skabt i London i midten af 1980\'erne og meget populær i 1990\'erne.', HALVFEMS),
  cosmopolitan: paaMode(1990, 'Drinken, der mere end nogen anden tegner 1990\'erne. Sex and the City hjalp til.', HALVFEMS),
  'espresso-martini': paaMode(1990, 'Skabt i London omkring 1983. Den fik sit martini-navn i 1990\'erne.', HALVFEMS),
  'french-martini': paaMode(1990, 'Nok fra slutningen af 1980\'erne og et hit i 1990\'erne.', HALVFEMS),
  'lemon-drop-martini': paaMode(1990, 'Kom frem og blev populær i 1990\'erne.', side('1144/lemon-drop-martini')),
  'mai-tai': paaMode(1990, 'Skabt i 1944. Den nåede ud til alle i 1990\'erne.', HALVFEMS),
  'sea-breeze': paaMode(1990, 'Populær i 1990\'erne, godt hjulpet af reklamer for vodka og tranebærsaft.', HALVFEMS),
  'tommys-margarita': paaMode(1990, 'Skabt i San Francisco omkring 1987. Difford\'s regner den til 1990\'erne.', HALVFEMS),
  'baby-woo-woo': paaMode(1990, 'Den store Woo Woo er nok fra slutningen af 1980\'erne og hang ved i 1990\'erne. Her er den som shot.', HALVFEMS),
  daiquiri: paaMode(1997, 'Knyttes til Cuba omkring 1898. I slutningen af 1990\'erne kom den klassiske udgave tilbage på barerne i England.', HALVFEMS),
  mojito: paaMode(1998, 'Ældre, men blev meget populær sidst i 1990\'erne.', HALVFEMS),
  caipirinha: paaMode(1998, 'Ældre i Brasilien. Sidst i 1990\'erne nåede den barerne i London.', HALVFEMS),
  'old-cuban': fra(2004, 'Skabt i New York i 2004.', side('2529/old-cuban')),
  penicillin: fra(2005, 'Skabt i New York i 2005.', side('2539/penicillin')),
  'hugo-spritz': fra(2005, 'Skabt i Sydtyrol i 2005.', side('5039/hugo-spritz')),
  pickleback: fra(2006, 'Skabt på en bar i Brooklyn i 2006.', side('2894/pickleback')),
  'gin-basil-smash': fra(2008, 'Skabt i Hamborg i 2008. Den blev hurtigt kendt.', side('3282/gin-basil-smash')),
  'porn-star-martini': paaMode(2010, 'Skabt i London i 2002, men først et kæmpe hit i 2010\'erne.', HALVFJERDS),
};

/** Overskriften, drinken hører under. 1800-tallet er samlet, resten er årtier. "1900'erne" ville lyde som hele århundredet. */
export const periode = (aar: number) => (aar < 1900 ? '1800-tallet' : aar < 1910 ? '1900-1909' : `${Math.floor(aar / 10) * 10}'erne`);

/** Den korte linje i listen, fx "På mode i 1980'erne" eller "Fra 1938". */
export const tidMaerke = (id: string) => {
  const t = Object.hasOwn(tider, id) ? tider[id]! : undefined;
  if (!t) return null;
  return t.mode ? `På mode i ${periode(t.aar)}` : `Fra ${periode(t.aar)}`;
};

export const UDEN = 'Uden årstal';

/** Ældste først. Drinks uden kilde ligger samlet til sidst. */
export function efterTid(os: Opskrift[]): { navn: string; drinks: Opskrift[] }[] {
  const aar = (o: Opskrift) => (Object.hasOwn(tider, o.id) ? tider[o.id]!.aar : Infinity);
  const grupper = new Map<string, Opskrift[]>();
  const sorteret = [...os].sort((a, b) => (aar(a) === aar(b) ? a.navn.localeCompare(b.navn, 'da') : aar(a) - aar(b)));
  for (const o of sorteret) {
    const navn = aar(o) === Infinity ? UDEN : periode(aar(o));
    grupper.set(navn, [...(grupper.get(navn) ?? []), o]);
  }
  return [...grupper].map(([navn, drinks]) => ({ navn, drinks }));
}
