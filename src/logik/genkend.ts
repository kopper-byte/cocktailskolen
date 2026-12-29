import { varer } from '../indhold/varer';

const ogsaa: Record<string, string> = {
  rom: 'lys-rom', 'hvid rom': 'lys-rom', 'hvid cubansk rom': 'lys-rom',
  whiskey: 'bourbon', 'bourbon whiskey': 'bourbon', rye: 'rye', rug: 'rye',
  'london dry gin': 'gin', 'dry gin': 'gin',
  angostura: 'angostura', 'aromatisk bitters': 'angostura', bitters: 'angostura',
  'rød vermouth': 'soed-vermouth', 'sød rød vermouth': 'soed-vermouth', 'hvid tør vermouth': 'toer-vermouth',
  tequila: 'tequila', 'tequila blanco': 'tequila', cointreau: 'triple-sec', appelsinlikør: 'triple-sec',
  brandy: 'cognac', kahlúa: 'kaffelikoer', kahlua: 'kaffelikoer', champagne: 'prosecco', cava: 'prosecco',
  hvidvin: 'hvidvin', agurk: 'agurk', fersken: 'fersken', 'mørk rom': 'moerk-rom', 'gylden rom': 'lagret-rom', absinthe: 'absint', peychauds: 'peychaud', "peychaud's bitters": 'peychaud',
  ingefærøl: 'ingefaeroel', 'grape soda': 'grapesodavand', tranebærsaft: 'tranebaerjuice', orgeat: 'mandelsirup', 'cream of coconut': 'kokoscreme', ananassaft: 'ananasjuice', citronvodka: 'vodka', curaçao: 'triple-sec', 'orange curaçao': 'triple-sec',
  lime: 'lime', limejuice: 'lime', citron: 'citron', citronjuice: 'citron',
  myntekviste: 'mynte', mynteblade: 'mynte', æg: 'aeg', 'pasteuriseret æggehvide': 'aeg', kaffe: 'espresso', 'stærk espresso': 'espresso', 'stærk kaffe': 'espresso',
  sukker: 'sukker', rørsukker: 'sukker', sukkerknald: 'sukker', 'hvidt rørsukker': 'sukker',
  sirup: 'sirup', sukkersirup: 'sirup', 'simpel sirup': 'sirup', 'sukkersirup 1:1': 'sirup', 'sukkersirup 2:1': 'sirup-2-1',
  cachaça: 'cachaca', cachaca: 'cachaca', 'crème de cassis': 'solbaerlikoer', cassis: 'solbaerlikoer', fløde: 'floede', honning: 'honningsirup', 'granatæblesirup': 'grenadine', hindbærsaft: 'hindbaersirup', agavenektar: 'agavesirup', grapefrugtjuice: 'grapejuice', grapefrugtsaft: 'grapejuice', appelsinsaft: 'appelsinjuice',
  'peach schnapps': 'ferskenlikoer', 'maraschinolikør': 'maraschino', 'crème de violette': 'violetlikoer', 'green chartreuse': 'chartreuse', 'grøn chartreuse': 'chartreuse', 'lillet blanc': 'lillet', 'crème de cacao': 'kakaolikoer', 'crème de mûre': 'brombaerlikoer', chambord: 'hindbaerlikoer', 'cherry heering': 'kirsebaerlikoer', 'irish whiskey': 'irsk-whiskey', 'scotch': 'skotsk-whisky', 'skotsk whisky': 'skotsk-whisky', 'coca-cola': 'cola', tomatsaft: 'tomatjuice', 'worcestershire sauce': 'worcestersauce', ingefær: 'ingefaer', passionsfrugt: 'passionsfrugt', basilikumblade: 'basilikum', filterkaffe: 'kaffe',
  jägermeister: 'jaegermeister', galliano: 'galliano', 'red bull': 'energidrik',
  'blue curacao': 'blaa-curacao', 'blue curaçao': 'blaa-curacao', 'blå curacao': 'blaa-curacao', mangosaft: 'mangosirup',
  'cuba caramel': 'karamelvodka', cocio: 'kakaomaelk', chokolademælk: 'kakaomaelk', bananlikør: 'pisang-ambon', fanta: 'appelsinsodavand',
  isterninger: 'is', is: 'is', isterning: 'is', 'knust is': 'is', 'røget whisky': 'roeget-whisky', agurkelage: 'agurkelage', 'espresso eller stærk kaffe': 'espresso',
  pastis: 'pernod', ricard: 'pernod', 'rød sodavand': 'roed-sodavand', hindbærsodavand: 'roed-sodavand', 'faxe kondi': 'citronsodavand',
  'vildbrus ribs': 'ribsbrus', 'vildbrus havtorn': 'havtornbrus', ribsbrus: 'ribsbrus', havtornbrus: 'havtornbrus',
  baileys: 'irsk-floedelikoer', flødelikør: 'irsk-floedelikoer', sprite: 'citronsodavand', '7up': 'citronsodavand', 'grand marnier': 'triple-sec', æble: 'aeble', hindbær: 'hindbaer',
  sodavand: 'danskvand', soda: 'danskvand', 'mousserende vand': 'danskvand', 'tonic water': 'tonic', tonicvand: 'tonic',
  appelsinjuice: 'appelsinjuice', 'sort te': 'sort-te', 'alkoholfri mousserende': 'alkoholfri-bobler',
};

const rens = (s: string) =>
  s
    .toLocaleLowerCase('da')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\b(friskpresset|frisk|iskold|kold|koldt)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const opslag = new Map<string, string>([
  ...Object.entries(varer).map(([id, v]) => [rens(v.navn), id] as const),
  ...Object.entries(ogsaa).map(([navn, id]) => [rens(navn), id] as const),
]);

/** Finder varen bag et frit skrevet navn. Kræver, at hele navnet passer, så der ikke gættes. */
export const genkend = (navn: string): string | undefined => opslag.get(rens(navn));
