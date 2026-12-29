import type { Opskrift } from './typer';

/**
 * Årgang: hvornår en drink blev opfundet. Læst på Difford's Guide den 29. december 2026 og holdt op mod Wikipedia, hvor den har et årstal.
 * Er kilderne uenige, viser maerke hele spændet, eller teksten siger det.
 * aar bruges til at sortere. maerke siger, hvor sikkert det er: "Opfundet" (kilden giver tid og sted), "Opstået" (et tidsrum),
 * "Først kendt fra" (ældste skriftlige spor) og "Siges at være fra" (en historie uden bevis). aar er null, når kilden ikke ved det.
 * Drinks uden en kilde, vi har læst, står ikke her og ender under "Uden årstal". Skriv aldrig et årstal efter hukommelsen.
 */
export interface Tid {
  aar: number | null;
  maerke: string | null;
  tekst: string;
  kilde: string;
  /** En anden kilde, vi har holdt den op mod, og om de siger det samme. */
  ogsaa?: string;
  enige?: boolean;
}

const D = 'https://www.diffordsguide.com';
const HALVFJERDS = `${D}/encyclopedia/1277/cocktails/1970s-cocktails-and-disco-drinks`;
const FIRS = `${D}/encyclopedia/1280/cocktails/1980s-cocktails`;
const HALVFEMS = `${D}/encyclopedia/1282/cocktails/1990s-cocktails`;
const wiki = (navn: string) => `https://en.wikipedia.org/wiki/${encodeURI(decodeURI(navn)).replace(/'/g, '%27')}`;
const side = (sti: string) => `${D}/cocktails/recipe/${sti}`;

export const tider: Record<string, Tid> = {
  'mint-julep': { aar: 1803, maerke: 'Først kendt fra 1803', tekst: 'Mynte og spiritus er beskrevet i en rejsebog fra 1803. Ordet julep dukker op allerede omkring 1770.', kilde: side('1330/mint-julep'), ogsaa: wiki('Mint_julep'), enige: false },
  'gin-tonic': { aar: 1870, maerke: 'Opstået sidst i 1800-tallet', tekst: 'Regnes for at være opstået i Indien i anden halvdel af 1800-tallet.', kilde: side('835/gin-and-tonic') },
  'whiskey-sour': { aar: 1870, maerke: 'Først kendt fra 1870', tekst: 'Nævnt i en avis i 1870, og allerede da så kendt, at ingen behøvede at forklare den.', kilde: `${D}/g/1133/sour-cocktails/history`, ogsaa: wiki('Whiskey_sour'), enige: true },
  'gin-fizz': { aar: 1876, maerke: 'Først kendt fra 1876', tekst: 'Stod i en barbog fra 1876.', kilde: side('840/gin-fizz') },
  'old-fashioned': { aar: 1880, maerke: 'Opfundet i 1800-tallet', tekst: 'Whiskey, sukker og bitter blev drukket fra begyndelsen af 1800-tallet. Den form, vi kender, er fra 1880\'erne.', kilde: `${D}/g/1198/old-fashioned-cocktail/history` },
  manhattan: { aar: 1882, maerke: 'Først kendt fra 1882', tekst: 'En avis skrev i 1882, at blandingen var ny og på mode. To år senere stod den i flere barbøger.', kilde: `${D}/g/1221/manhattan-cocktail`, ogsaa: wiki('Manhattan_(cocktail)'), enige: true },
  'new-york-sour': { aar: 1883, maerke: 'Opstået i 1880\'erne', tekst: 'Regnes for at være fra Chicago. Navnet kom først på tryk i 1934.', kilde: side('3398/new-york-sour') },
  'john-collins': { aar: 1869, maerke: 'Først kendt fra 1869', tekst: 'Opskriften stod i en barbog fra 1869. Navnet knyttes til en tjener på et hotel i London.', kilde: wiki('John_Collins_(cocktail)') },
  'south-side': { aar: 1891, maerke: 'Opstået i 1890\'erne', tekst: 'Udviklet på Long Island ifølge Difford\'s. Historien om gangstere i Chicago holder nok ikke.', kilde: side('2584/south-side-fizz') },
  daiquiri: { aar: 1898, maerke: 'Siges at være fra cirka 1898', tekst: 'Knyttes til en amerikansk ingeniør ved minerne i Daiquirí på Cuba.', kilde: `${D}/g/1083/daiquiri-cocktail/story`, ogsaa: wiki('Daiquiri'), enige: true },
  'cuba-libre': { aar: 1900, maerke: 'Opstået omkring 1900', tekst: 'Året er cirka. Ingen ved med sikkerhed, hvem der var først.', kilde: HALVFJERDS, ogsaa: wiki('Rum_and_Coke'), enige: true },
  'clover-club': { aar: 1901, maerke: 'Først kendt fra 1901', tekst: 'Difford\'s har fundet den i en avis fra 1901, Wikipedia først i 1908. Navnet kommer fra en klub i Philadelphia.', kilde: side('2344/clover-club'), ogsaa: wiki('Clover_Club_Cocktail'), enige: false },
  'dry-martini': { aar: 1904, maerke: 'Først kendt fra 1904', tekst: 'Første opskrift under navnet er fra 1904. De sødere forgængere er fra 1880\'erne.', kilde: `${D}/g/1121/martini/martini-history` },
  kir: { aar: 1904, maerke: 'Siges at være fra 1904', tekst: 'Skal være blandet af en tjener i Dijon. Wikipedia fører hvidvin med solbær helt tilbage til 1800-tallet.', kilde: side('1107/kir'), ogsaa: wiki('Kir_(cocktail)'), enige: false },
  'french-75': { aar: 1915, maerke: 'Først kendt fra 1915', tekst: 'En drink med det navn stod i en avis i 1915. Opskriften med gin og bobler kom til i 1920\'erne.', kilde: side('790/french-75-cocktail'), ogsaa: wiki('French_75_(cocktail)'), enige: false },
  'singapore-sling': { aar: 1915, maerke: 'Opfundet mellem 1899 og 1915', tekst: 'Fra Raffles Hotel, siger man. En drinkshistoriker mener, at den er fra 1890\'erne og et andet sted.', kilde: FIRS, ogsaa: wiki('Singapore_sling'), enige: true },
  aviation: { aar: 1916, maerke: 'Først kendt fra 1916', tekst: 'Trykt i Hugo Ensslins barbog fra 1916.', kilde: side('127/aviation-cocktail-diffords-recipe'), ogsaa: wiki('Aviation_(cocktail)'), enige: true },
  'last-word': { aar: 1916, maerke: 'Først kendt fra 1916', tekst: 'Stod på et menukort fra Detroit Athletic Club i 1916.', kilde: side('1133/the-last-word-cocktail'), ogsaa: wiki('Last_Word_(cocktail)'), enige: true },
  'pisco-sour': { aar: 1916, maerke: 'Opstået mellem 1916 og 1920\'erne', tekst: 'Fra Morris\' Bar i Lima, der åbnede i 1916. Wikipedia siger begyndelsen af 1920\'erne.', kilde: side('1563/pisco-sour'), ogsaa: wiki('Pisco_sour'), enige: false },
  negroni: { aar: 1919, maerke: 'Siges at være fra 1919', tekst: 'Historien siger Firenze i 1919, men den er omstridt. Den ældste opskrift, Difford\'s har fundet, er fra 1949.', kilde: `${D}/g/1078/negroni-cocktail/history`, ogsaa: wiki('Negroni'), enige: false },
  americano: { aar: 1920, maerke: 'Først kendt fra 1920', tekst: 'Opskrifter kendes fra en italiensk barbog fra 1920. Drinken er nok ældre.', kilde: side('61/americano') },
  'bloody-mary': { aar: 1920, maerke: 'Siges at være fra 1920\'erne', tekst: 'Flere har taget æren for den, både i Paris og i Florida.', kilde: `${D}/encyclopedia/496/cocktails/bloody-mary-cocktails-how-to-make-and-history`, ogsaa: wiki('Bloody_Mary_(cocktail)'), enige: true },
  mimosa: { aar: 1921, maerke: 'Opstået i 1920\'erne', tekst: 'Nogle siger Ritz i Paris, men det er omstridt. Buck\'s Fizz, der er næsten den samme, er fra 1921.', kilde: side('1324/mimosa'), ogsaa: wiki('Mimosa_(cocktail)'), enige: false },
  sidecar: { aar: 1922, maerke: 'Først kendt fra 1922', tekst: 'Første opskrift er fra 1922. Den er nok et par år ældre.', kilde: side('4791/sidecar'), ogsaa: wiki('Sidecar_(cocktail)'), enige: true },
  alexander: { aar: 1923, maerke: 'Først kendt fra 1923', tekst: 'Udgaven med cognac stod i en barbog fra 1923. Den ældre med gin er kendt fra 1915.', kilde: side('307/brandy-alexander'), ogsaa: wiki('Alexander_(cocktail)'), enige: true },
  boulevardier: { aar: 1927, maerke: 'Først kendt fra 1927', tekst: 'Først beskrevet i Harry MacElhones bog fra 1927.', kilde: side('2955/boulevardier-cocktail'), ogsaa: wiki('Boulevardier_(cocktail)'), enige: true },
  'white-lady': { aar: 1928, maerke: 'Opstået sidst i 1920\'erne', tekst: 'Udgaven med gin er nok fra London. Den stod i en barbog fra Savoy i 1930.', kilde: side('2091/white-lady-cocktail'), ogsaa: wiki('White_lady_(cocktail)'), enige: true },
  'bees-knees': { aar: 1929, maerke: 'Først kendt fra 1929', tekst: 'Nævnt både i en avis og i en barbog i 1929. Begge peger på Paris.', kilde: side('2144/bees-knees'), ogsaa: wiki('Bee%27s_Knees_(cocktail)'), enige: true },
  'vieux-carre': { aar: 1938, maerke: 'Opfundet i 1938', tekst: 'Opfundet på et hotel i New Orleans.', kilde: side('2048/vieux-carre-cocktail') },
  'moscow-mule': { aar: 1941, maerke: 'Opfundet mellem 1941 og 1946', tekst: 'Sted og år er omstridt.', kilde: side('1366/moscow-mule'), ogsaa: wiki('Moscow_mule'), enige: true },
  'mai-tai': { aar: 1944, maerke: 'Opfundet i 1944', tekst: 'Opfundet af Trader Vic i Californien. En konkurrent sagde, at han lavede den allerede i 1933.', kilde: side('1219/mai-tai-trader-vics-cocktail'), ogsaa: wiki('Mai_Tai'), enige: true },
  bellini: { aar: 1945, maerke: 'Opfundet mellem 1934 og 1948', tekst: 'Fra Harry\'s Bar i Venedig. Difford\'s siger 1945, Wikipedia tør kun give et spænd.', kilde: side('202/bellini-diffords-recipe'), ogsaa: wiki('Bellini_(cocktail)'), enige: false },
  'irish-coffee': { aar: 1944, maerke: 'Opfundet mellem 1942 og 1945', tekst: 'Lavet i Irland til kolde flypassagerer. Kilderne er uenige om, hvilken vinter det var.', kilde: side('1021/irish-coffee'), ogsaa: wiki('Irish_coffee'), enige: false },
  'black-russian': { aar: 1949, maerke: 'Opfundet i 1949', tekst: 'Opfundet på et hotel i Bruxelles.', kilde: side('236/black-russian'), ogsaa: wiki('Black_Russian'), enige: true },
  paloma: { aar: 1950, maerke: 'Siges at være fra 1950\'erne', tekst: 'Hvem der fandt på den, vides ikke.', kilde: side('1456/paloma') },
  'pina-colada': { aar: 1952, maerke: 'Opfundet mellem 1952 og 1954', tekst: 'Difford\'s siger nok 1952. Et hotel på Puerto Rico siger 1954.', kilde: HALVFJERDS, ogsaa: wiki('Piña_colada'), enige: false },
  margarita: { aar: 1953, maerke: 'Først kendt fra 1953', tekst: 'Først nævnt under det navn i 1953. Flere siger, at de lavede den i 1930\'erne.', kilde: `${D}/g/1138/margarita-cocktail/origins-and-history`, ogsaa: wiki('Margarita'), enige: false },
  vesper: { aar: 1953, maerke: 'Opfundet i 1953', tekst: 'Fra den første bog om James Bond, udgivet i 1953.', kilde: side('2597/vesper-dry-martini'), ogsaa: wiki('Vesper_(cocktail)'), enige: true },
  'white-russian': { aar: 1965, maerke: 'Først kendt fra 1965', tekst: 'Nævnt i avisreklamer i 1965. Ingen ved, hvem der kom fløde i.', kilde: side('2093/white-russian'), ogsaa: wiki('White_Russian_(cocktail)'), enige: true },
  'tequila-sunrise': { aar: 1970, maerke: 'Opfundet i 1970', tekst: 'Udgaven her er fra Californien. En ældre drink med samme navn er fra 1930\'erne.', kilde: side('1935/tequila-sunrise'), ogsaa: wiki('Tequila_sunrise'), enige: true },
  'long-island-iced-tea': { aar: 1972, maerke: 'Opfundet omkring 1972', tekst: 'Det mest troværdige bud er en bar på Long Island.', kilde: side('1190/long-island-iced-tea'), ogsaa: wiki('Long_Island_iced_tea'), enige: true },
  'jungle-bird': { aar: 1973, maerke: 'Opfundet i 1973', tekst: 'Velkomstdrink, da et hotel i Kuala Lumpur åbnede.', kilde: side('1082/jungle-bird'), ogsaa: wiki('Jungle_Bird'), enige: true },
  'b-52': { aar: 1977, maerke: 'Opfundet i 1977', tekst: 'En bartender på et hotel i Canada får som regel æren.', kilde: side('133/b-52-shot'), ogsaa: wiki('B-52_(cocktail)'), enige: true },
  'sea-breeze': { aar: 1980, maerke: 'Siges at være fra 1980\'erne', tekst: 'Udgaven med vodka og tranebær. Den kan være helt fra 1960\'erne. Navnet er ældre og hørte i 1930\'erne til en drink med gin.', kilde: side('1763/seabreeze'), ogsaa: wiki('Sea_Breeze_(cocktail)'), enige: false },
  'sex-on-the-beach': { aar: 1980, maerke: 'Opstået i 1980\'erne', tekst: 'Hvem der fandt på den, siger kilden ikke.', kilde: side('4266/sex-on-the-beach') },
  'espresso-martini': { aar: 1983, maerke: 'Opfundet omkring 1983', tekst: 'Opfundet af Dick Bradsell i London. Den hed først Vodka Espresso.', kilde: side('725/espresso-martini'), ogsaa: wiki('Espresso_martini'), enige: true },
  bramble: { aar: 1984, maerke: 'Opfundet omkring 1984', tekst: 'Opfundet af Dick Bradsell i London.', kilde: side('305/bramble'), ogsaa: wiki('Bramble_(cocktail)'), enige: true },
  'slippery-nipple': { aar: 1987, maerke: 'Først kendt fra 1987', tekst: 'Stod i en barbog fra 1987. Den kan være lidt ældre.', kilde: FIRS },
  'hot-shot': { aar: 1987, maerke: 'Opfundet i 1987', tekst: 'Opfundet af en svensk bartender til en konkurrence i Stockholm.', kilde: side('986/hot-shot') },
  'tommys-margarita': { aar: 1987, maerke: 'Opfundet mellem 1987 og 1990', tekst: 'Opfundet på en restaurant i San Francisco. Difford\'s siger omkring 1987, Wikipedia 1990.', kilde: side('1975/tommys-margarita'), ogsaa: wiki('Tommy%27s_margarita'), enige: false },
  cosmopolitan: { aar: 1988, maerke: 'Opfundet i 1988', tekst: 'Udgaven, vi kender, er fra New York. Lignende drinks er kendt fra andre amerikanske byer i 1970\'erne.', kilde: HALVFEMS, ogsaa: wiki('Cosmopolitan_(cocktail)'), enige: true },
  'french-martini': { aar: 1988, maerke: 'Opstået sidst i 1980\'erne', tekst: 'Året er cirka.', kilde: HALVFEMS, ogsaa: wiki('French_martini'), enige: true },
  'baby-woo-woo': { aar: 1989, maerke: 'Opstået sidst i 1980\'erne', tekst: 'Det gælder den store Woo Woo. Her er den som shot.', kilde: FIRS },
  'lemon-drop-martini': { aar: 1990, maerke: 'Opstået i 1990\'erne', tekst: 'Bygget over en drink fra San Francisco i 1970\'erne.', kilde: side('1144/lemon-drop-martini'), ogsaa: wiki('Lemon_drop_(cocktail)'), enige: true },
  'porn-star-martini': { aar: 2002, maerke: 'Opfundet i 2002', tekst: 'Opfundet af Douglas Ankrah i London.', kilde: side('2883/porn-star-martini'), ogsaa: wiki('Pornstar_martini'), enige: true },
  'old-cuban': { aar: 2002, maerke: 'Opfundet mellem 2001 og 2004', tekst: 'Af Audrey Saunders i New York. Wikipedia siger 2001, Imbibe 2002 og Difford\'s 2004.', kilde: side('2529/old-cuban'), ogsaa: wiki('Old_Cuban'), enige: false },
  'hugo-spritz': { aar: 2005, maerke: 'Opfundet i 2005', tekst: 'Opfundet på en bar i Sydtyrol.', kilde: side('5039/hugo-spritz'), ogsaa: wiki('Hugo_(cocktail)'), enige: true },
  penicillin: { aar: 2005, maerke: 'Opfundet i 2005', tekst: 'Opfundet af Sam Ross i New York.', kilde: side('2539/penicillin'), ogsaa: wiki('Penicillin_(cocktail)'), enige: true },
  pickleback: { aar: 2006, maerke: 'Opfundet i 2006', tekst: 'Opfundet på en bar i Brooklyn.', kilde: side('2894/pickleback') },
  'gin-basil-smash': { aar: 2008, maerke: 'Opfundet i 2008', tekst: 'Opfundet af Jörg Meyer i Hamborg.', kilde: side('3282/gin-basil-smash'), ogsaa: wiki('Gin_Basil_Smash'), enige: true },
  sazerac: { aar: 1908, maerke: 'Først kendt fra 1908', tekst: 'Opskriften kom på tryk i en barbog i 1908. Drinken er ældre, men hvor meget er omstridt.', kilde: wiki('Sazerac') },
  garibaldi: { aar: 1960, maerke: 'Kendt siden cirka 1960', tekst: 'Den blev kendt omkring 1960. Hvem der blandede den først, vides ikke.', kilde: wiki('Garibaldi_(cocktail)') },
  'aperol-spritz': { aar: 1970, maerke: 'Opstået i 1970\'erne', tekst: 'Udgaven med prosecco er fra 1970\'erne. Vin med vand fra samme egn er fra 1800-tallet, og Aperol er fra 1919.', kilde: wiki('Spritz_(cocktail)') },
  'lemon-drop-shot': { aar: 1970, maerke: 'Opstået i 1970\'erne', tekst: 'Drinken er fra en bar i San Francisco. Som shot kendes den fra begyndelsen af 1990\'erne.', kilde: wiki('Lemon_drop_(cocktail)') },
  jagerbomb: { aar: 1997, maerke: 'Siges at være fra 1997', tekst: 'Året er cirka, og ingen ved med sikkerhed, hvem der begyndte.', kilde: wiki('Jägerbomb') },
  'mild-gin-hass': { aar: 2007, maerke: 'Opfundet i 2007', tekst: 'Gin Hass er opfundet af bartender Kim Hass i Odense. Her er den uden lime.', kilde: 'https://madensverden.dk/gin-hass' },
  mojito: { aar: null, maerke: null, tekst: 'Oprindelsen er gået tabt. Nogle fører den tilbage til 1586, men det er en historie og ikke et bevis.', kilde: side('1341/mojito') },
  caipirinha: { aar: 1918, maerke: 'Siges at være fra 1918', tekst: 'Fra delstaten São Paulo i Brasilien. Difford\'s siger kun begyndelsen af 1900-tallet, og der er historier, der gør den ældre.', kilde: side('354/caipirinha'), ogsaa: wiki('Caipirinha'), enige: true },
  'dark-n-stormy': { aar: null, maerke: null, tekst: 'Fra Bermuda. Det siges, at britiske søfolk drak den efter Første Verdenskrig, men ingen ved det.', kilde: side('619/dark-n-stormy-diffords-recipe') },
};

/** Overskriften, drinken hører under. 1800-tallet er samlet, resten er årtier. "1900'erne" ville lyde som hele århundredet. */
export const periode = (aar: number) => (aar < 1900 ? '1800-tallet' : aar < 1910 ? '1900-1909' : `${Math.floor(aar / 10) * 10}'erne`);

/** Den korte linje i listen, fx "Opfundet i 1945" eller "Først kendt fra 1882". */
export const tidMaerke = (id: string) => (Object.hasOwn(tider, id) ? tider[id]!.maerke : null);

const kildenavne: Record<string, string> = { 'www.diffordsguide.com': "Difford's Guide", 'en.wikipedia.org': 'Wikipedia', 'madensverden.dk': 'Madens Verden' };
export const kildenavn = (url: string) => kildenavne[new URL(url).hostname] ?? new URL(url).hostname;

export const UDEN = 'Uden årstal';

/** Ældste først. Drinks uden kilde ligger samlet til sidst. */
export function efterTid(os: Opskrift[]): { navn: string; drinks: Opskrift[] }[] {
  const aar = (o: Opskrift) => (Object.hasOwn(tider, o.id) ? (tider[o.id]!.aar ?? Infinity) : Infinity);
  const grupper = new Map<string, Opskrift[]>();
  const sorteret = [...os].sort((a, b) => (aar(a) === aar(b) ? a.navn.localeCompare(b.navn, 'da') : aar(a) - aar(b)));
  for (const o of sorteret) {
    const navn = aar(o) === Infinity ? UDEN : periode(aar(o));
    grupper.set(navn, [...(grupper.get(navn) ?? []), o]);
  }
  return [...grupper].map(([navn, drinks]) => ({ navn, drinks }));
}
