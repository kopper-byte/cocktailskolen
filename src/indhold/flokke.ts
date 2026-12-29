import { NUL_NOTE, i, ml, ryst, skolen } from './skriv';
import type { Opskrift, Trin } from './typer';

// Shots og kander. IBA har ingen af dem. Målene er omregnet til ml fra de sider, der står som kilde,
// og kontrolleret den 26. december 2026. Facit står i tests/flokke.test.ts. Uden kilde er det skolens eget bud.

const fra = (kilde: string) => ({ kilde, verificeret: false });
const difford = (sti: string) => fra(`https://www.diffordsguide.com/cocktails/recipe/${sti}`);
const siShot: Trin = { tekst: 'Si drinken op i kolde shotglas.' };
const HONNING_NOTE = 'Honningsirup er lige dele honning og varmt vand, rørt sammen.';
const maalOp = (brug: string[]): Trin => ({ tekst: 'Mål det hele op i shakeren.', brug });
const SKE = 'Hold en ske med bagsiden opad helt nede ved overfladen, og hæld langsomt.';
const kanden = { metode: 'byg', glas: 'kande' } as const;
const shot = { glas: 'shot' } as const;

export const flokke: Opskrift[] = [
  /* ---------- Shots ---------- */
  {
    id: 'b-52', navn: 'B-52', ogsaa: ['B52', 'Baileys, kaffe og appelsin'], ekstra: true, familie: 'Shot', svaerhed: 3,
    smag: { sur: 0, soed: 5, bitter: 1, staerk: 3, frisk: 0 },
    kort: 'Tre lag i et lille glas. Ser sværere ud, end det er.',
    hvorfor: 'Den sødeste likør er tungest og ligger nederst. Den stærkeste er lettest og ligger øverst. Derfor skal rækkefølgen passe.',
    smagEfter: 'Kaffe, fløde og appelsin. Flyder lagene sammen, har du hældt for hurtigt. Det smager ens.',
    versioner: {
      skole: {
        ...fra('https://www.acouplecooks.com/b-52-cocktail-shot/'), ...shot, metode: 'byg', garniture: 'Ingen',
        ingredienser: [ml('kaffelikoer', 15), ml('irsk-floedelikoer', 15), ml('triple-sec', 15, { navn: 'Grand Marnier eller triple sec' })],
        noter: ['Kilden bruger Grand Marnier. En triple sec på cirka 40 % kan også lægge sig øverst. En svagere kan synke.', 'Nogle sætter ild til den. Det skal du ikke gøre herhjemme.'],
        trin: [
          { tekst: 'Hæld kaffelikøren i glasset.', brug: ['kaffelikoer'] },
          { tekst: `Så flødelikøren. ${SKE}`, brug: ['irsk-floedelikoer'] },
          { tekst: 'Læg appelsinlikøren øverst på samme måde.', brug: ['triple-sec'] },
        ],
      },
      alkoholfri: {
        ...skolen, ...shot, metode: 'byg', garniture: 'Revet appelsinskal',
        ingredienser: [ml('espresso', 20), ml('sirup-2-1', 10), ml('floede', 15)],
        trin: [
          { tekst: 'Rør espresso og sirup sammen i glasset, og lad det blive koldt.', brug: ['espresso', 'sirup-2-1'] },
          { tekst: `Læg kold fløde øverst. ${SKE}`, brug: ['floede'] },
          { tekst: 'Riv lidt appelsinskal over.' },
        ],
      },
    },
    udskiftninger: [], lektion: '1.3',
  },
  {
    id: 'baby-guinness', navn: 'Baby Guinness', ogsaa: ['Kaffelikør og Baileys'], ekstra: true, familie: 'Shot', svaerhed: 2,
    smag: { sur: 0, soed: 5, bitter: 2, staerk: 2, frisk: 0 },
    kort: 'Ligner en lille fadøl. Der er ingen øl i.',
    hvorfor: 'Flødelikøren er lettere end kaffelikøren og bliver liggende som skum. Kolde flasker gør det nemmere.',
    smagEfter: 'Sød kaffe med fløde. Den er lettere at lide end at stoppe med.',
    versioner: {
      skole: {
        ...difford('141/baby-guinness'), ...shot, metode: 'byg', garniture: 'Ingen',
        ingredienser: [ml('kaffelikoer', 30), ml('irsk-floedelikoer', 15)],
        noter: ['Andre bruger tre dele kaffelikør til én del flødelikør.'],
        trin: [
          { tekst: 'Hæld kold kaffelikør i glasset.', brug: ['kaffelikoer'] },
          { tekst: `Læg flødelikøren øverst. ${SKE}`, brug: ['irsk-floedelikoer'] },
        ],
      },
      alkoholfri: {
        ...skolen, ...shot, metode: 'byg', garniture: 'Ingen',
        ingredienser: [ml('espresso', 25), ml('sirup-2-1', 10), ml('floede', 10)],
        trin: [
          { tekst: 'Rør espresso og sirup sammen i glasset, og lad det blive koldt.', brug: ['espresso', 'sirup-2-1'] },
          { tekst: `Læg kold fløde øverst. ${SKE}`, brug: ['floede'] },
        ],
      },
    },
    udskiftninger: [], lektion: '1.3',
  },
  {
    id: 'kamikaze', navn: 'Kamikaze', ogsaa: ['Vodka og lime'], ekstra: true, familie: 'Shot', svaerhed: 1,
    smag: { sur: 4, soed: 2, bitter: 0, staerk: 4, frisk: 4 },
    kort: 'En lille Margarita med vodka.',
    hvorfor: 'Stærkt, sødt og surt som i enhver sour. Den skal rystes, for i et shot er der ingen is til at redde den.',
    smagEfter: 'Skarp og kort. Er limen for hård, så giv den et par dråber sirup.',
    versioner: {
      skole: {
        ...difford('1087/kamikaze'), ...shot, metode: 'ryst', garniture: 'Limebåd',
        ingredienser: [ml('vodka', 30), ml('triple-sec', 15), ml('lime', 15)],
        noter: ['Med smeltevand fylder den cirka 7 cl. Er dine shotglas små, så rækker den til to.'],
        trin: [maalOp(['vodka', 'triple-sec', 'lime']), ryst(), siShot],
      },
      alkoholfri: {
        ...skolen, ...shot, metode: 'ryst', garniture: 'Limebåd',
        ingredienser: [ml('appelsinjuice', 20), ml('lime', 10), ml('sirup', 10)],
        trin: [maalOp(['appelsinjuice', 'lime', 'sirup']), ryst(), siShot],
      },
    },
    udskiftninger: [{ fra: 'vodka', til: 'tequila', tekst: 'Så er det en Margarita i et lille glas.', skab: 'tequila' }],
    lektion: '2.1',
  },
  {
    id: 'lemon-drop-shot', navn: 'Lemon Drop Shot', ogsaa: ['Vodka og citron'], ekstra: true, familie: 'Shot', svaerhed: 1,
    smag: { sur: 4, soed: 3, bitter: 0, staerk: 3, frisk: 4 },
    kort: 'Citron og sukker. Skiven er halvdelen af det.',
    hvorfor: 'Lige meget af hver. Du bider i den sukrede citron bagefter, og så bliver syren til bolsje.',
    smagEfter: 'Syrlig først, sød til sidst. Trækker den munden sammen, så brug mere sukker på skiven.',
    versioner: {
      skole: {
        ...difford('1143/lemon-drop-shot'), ...shot, metode: 'ryst', garniture: 'Citronskive med sukker',
        ingredienser: [ml('vodka', 15), ml('triple-sec', 15), ml('citron', 15)],
        noter: ['Med smeltevand fylder den mere end et almindeligt shotglas på 3 til 5 cl. Er dine glas små, så rækker den til to.'],
        trin: [maalOp(['vodka', 'triple-sec', 'citron']), ryst(), siShot, { tekst: 'Dyp en citronskive i sukker, og server den til.' }],
      },
      alkoholfri: {
        ...skolen, ...shot, metode: 'ryst', garniture: 'Citronskive med sukker',
        ingredienser: [ml('citron', 12), ml('appelsinjuice', 15), ml('sirup', 12)],
        trin: [maalOp(['citron', 'appelsinjuice', 'sirup']), ryst(), siShot, { tekst: 'Dyp en citronskive i sukker, og server den til.' }],
      },
    },
    udskiftninger: [], lektion: '2.1',
  },
  {
    id: 'green-tea-shot', navn: 'Green Tea Shot', ogsaa: ['Whiskey og fersken'], ekstra: true, familie: 'Shot', svaerhed: 1,
    smag: { sur: 3, soed: 4, bitter: 0, staerk: 2, frisk: 4 },
    kort: 'Whiskey, fersken og lime. Ingen te.',
    hvorfor: 'Ferskenlikøren gemmer whiskeyen, og limen holder den frisk. Den er grøn af navn og mest gul af udseende.',
    smagEfter: 'Fersken og lime. Er den for sød, så spring siruppen over.',
    versioner: {
      skole: {
        ...difford('15752/green-tea-shot'), ...shot, metode: 'ryst', garniture: 'Ingen',
        ingredienser: [ml('irsk-whiskey', 15), ml('ferskenlikoer', 15), ml('lime', 10), ml('sirup-2-1', 2.5), ml('citronsodavand', 15, { top: true })],
        noter: ['Med smeltevand fylder den mere end et almindeligt shotglas på 3 til 5 cl. Er dine glas små, så rækker den til to.'],
        trin: [maalOp(['irsk-whiskey', 'ferskenlikoer', 'lime', 'sirup-2-1']), ryst(), siShot, { tekst: 'Hæld lidt sodavand i hvert glas.', brug: ['citronsodavand'] }],
      },
      alkoholfri: {
        ...skolen, ...shot, metode: 'ryst', garniture: 'Ingen',
        ingredienser: [ml('groen-te', 20), ml('ferskenjuice', 15), ml('lime', 5), ml('citronsodavand', 10, { top: true })],
        noter: ['Her er der te i.'],
        trin: [maalOp(['groen-te', 'ferskenjuice', 'lime']), ryst(), siShot, { tekst: 'Hæld lidt sodavand i hvert glas.', brug: ['citronsodavand'] }],
      },
    },
    udskiftninger: [{ fra: 'irsk-whiskey', til: 'bourbon', tekst: 'Sødere og mere vanilje. Samme mål.', skab: 'bourbon' }],
    lektion: '2.1',
  },
  {
    id: 'mini-espresso', navn: 'Mini Espresso Martini', ogsaa: ['Espressoshot', 'Vodka og kaffe'], ekstra: true, familie: 'Shot', svaerhed: 2,
    smag: { sur: 0, soed: 3, bitter: 3, staerk: 3, frisk: 1 },
    kort: 'En tredjedel Espresso Martini. Godt efter maden.',
    hvorfor: 'Én espresso rækker til to eller tre shots. Ryst hårdt, så kommer skummet også i det lille glas.',
    smagEfter: 'Kaffe først, sødme bagefter. Er den for bitter, så giv den et par dråber sirup.',
    versioner: {
      skole: {
        ...skolen, ...shot, metode: 'ryst', garniture: 'Én kaffebønne',
        ingredienser: [ml('vodka', 15), ml('kaffelikoer', 10), ml('espresso', 12), ml('sirup', 3)],
        noter: ['Skåret ned fra appens egen Espresso Martini.'],
        trin: [{ tekst: 'Lav espressoen, og lad den stå i 5 minutter, så den ikke er rygende varm.' }, maalOp(['vodka', 'kaffelikoer', 'espresso', 'sirup']), { ...ryst(15), tekst: 'Fyld helt op med is. Luk, og ryst hårdt. Åbn forsigtigt bagefter. Brug en rigtig shaker her, ikke et syltetøjsglas. Glas kan revne, når lun kaffe møder is.' }, siShot, { tekst: 'Læg en kaffebønne på skummet.' }],
      },
      alkoholfri: {
        ...skolen, ...shot, metode: 'ryst', garniture: 'Én kaffebønne',
        ingredienser: [ml('espresso', 25), ml('sirup', 10)],
        trin: [{ tekst: 'Lav espressoen, og lad den stå i 5 minutter, så den ikke er rygende varm.' }, maalOp(['espresso', 'sirup']), { ...ryst(15), tekst: 'Fyld helt op med is. Luk, og ryst hårdt. Åbn forsigtigt bagefter. Brug en rigtig shaker her, ikke et syltetøjsglas. Glas kan revne, når lun kaffe møder is.' }, siShot],
      },
    },
    udskiftninger: [], pynt: ['kaffeboenner'], lektion: '1.3',
  },
  {
    id: 'jagerbomb', navn: 'Jägerbomb', ogsaa: ['Jagerbomb', 'Jägermeister og energidrik'], ekstra: true, familie: 'Shot', svaerhed: 1,
    smag: { sur: 2, soed: 5, bitter: 2, staerk: 2, frisk: 2 },
    kort: 'Urtelikør i energidrik. Ingen har kaldt den elegant.',
    hvorfor: 'Energidrikken er sød og syrlig nok til at dække likørens urter. Derfor går den hurtigere ned, end den burde.',
    smagEfter: 'Lakrids, urter og sodavand. Smager den for meget af sodavand, så brug mindre af den.',
    versioner: {
      skole: {
        ...difford('3060/jagerbomb'), ...shot, glas: 'lavt', metode: 'byg', garniture: 'Ingen',
        ingredienser: [ml('jaegermeister', 30), ml('energidrik', 90, { top: true })],
        noter: ['Koffein kan skjule, hvor fuld du er. Det gør dig ikke mindre fuld. Hold dig til én, og drik vand til.', 'Traditionen er at lade shotglasset falde ned i det andet glas. Hæld det hellere i. Så er der ingen glasskår eller tænder at samle op.'],
        trin: [
          { tekst: 'Hæld kold energidrik i et lavt glas.', brug: ['energidrik'] },
          { tekst: 'Hæld likøren i et shotglas ved siden af, og hæld den i, lige før du drikker.', brug: ['jaegermeister'] },
        ],
      },
      alkoholfri: {
        ...skolen, ...shot, glas: 'lavt', metode: 'byg', garniture: 'Ingen',
        ingredienser: [ml('sort-te', 25), ml('sirup', 5), ml('citronsodavand', 60, { top: true })],
        noter: ['Hverken alkohol eller energidrik. Teen har dog lidt koffein.'],
        trin: [
          { tekst: 'Rør te og sirup sammen i et lavt glas.', brug: ['sort-te', 'sirup'] },
          { tekst: 'Hæld kold sodavand i.', brug: ['citronsodavand'] },
        ],
      },
    },
    udskiftninger: [], lektion: '6.1',
  },
  {
    id: 'slippery-nipple', navn: 'Slippery Nipple', ogsaa: ['Sambuca og Baileys'], ekstra: true, familie: 'Shot', svaerhed: 3,
    smag: { sur: 0, soed: 5, bitter: 0, staerk: 3, frisk: 1 },
    kort: 'Anis og fløde med en rød prik i bunden.',
    hvorfor: 'Grenadinen er tungest og ligger nederst. Sambucaen lægger sig over, og flødelikøren flyder øverst.',
    smagEfter: 'Sød lakrids med fløde. Er den for sød, så spring grenadinen over.',
    versioner: {
      skole: {
        ...difford('1779/slippery-nipple'), ...shot, metode: 'byg', garniture: 'Ingen',
        ingredienser: [ml('grenadine', 7.5), ml('sambuca', 20), ml('irsk-floedelikoer', 20)],
        trin: [
          { tekst: 'Hæld grenadinen i bunden af glasset.', brug: ['grenadine'] },
          { tekst: `Så sambucaen. ${SKE}`, brug: ['sambuca'] },
          { tekst: 'Læg flødelikøren øverst på samme måde.', brug: ['irsk-floedelikoer'] },
        ],
      },
      alkoholfri: {
        ...skolen, ...shot, metode: 'byg', garniture: 'Ingen',
        ingredienser: [ml('grenadine', 10), ml('ananasjuice', 20), ml('floede', 10)],
        trin: [
          { tekst: 'Hæld grenadinen i bunden af glasset.', brug: ['grenadine'] },
          { tekst: `Så ananasjuicen. ${SKE}`, brug: ['ananasjuice'] },
          { tekst: 'Læg kold fløde øverst på samme måde.', brug: ['floede'] },
        ],
      },
    },
    udskiftninger: [], lektion: '1.3',
  },
  {
    id: 'hot-shot', navn: 'Hot Shot', ogsaa: ['Galliano, kaffe og fløde'], ekstra: true, familie: 'Shot', svaerhed: 3,
    smag: { sur: 0, soed: 4, bitter: 2, staerk: 1, frisk: 0 },
    kort: 'Vanilje, varm kaffe og kold fløde i ét lille glas.',
    hvorfor: 'Du får varmt og koldt i samme mundfuld. Likøren er sød og tung, så kaffen kan ligge ovenpå.',
    smagEfter: 'Kold fløde, varm kaffe og vanilje til sidst. Synker fløden, så pisk den lidt mere.',
    versioner: {
      skole: {
        ...difford('986/hot-shot'), ...shot, metode: 'byg', garniture: 'Ingen',
        ingredienser: [ml('galliano', 15), ml('kaffe', 15), ml('floede', 15)],
        noter: ['Kilden bruger Galliano Vanilla.', 'Brug et glas, der kan tåle varme, og varm det først. Drik forsigtigt, for kaffen er varm under fløden.'],
        trin: [
          { tekst: 'Pisk fløden let. Den skal være tyk, men stadig kunne hældes.' },
          { tekst: 'Varm glasset med varmt vand, og hæld vandet ud. Hæld likøren i.', brug: ['galliano'] },
          { tekst: `Læg den varme kaffe ovenpå. ${SKE}`, brug: ['kaffe'] },
          { tekst: 'Læg fløden øverst på samme måde.', brug: ['floede'] },
        ],
      },
      alkoholfri: {
        ...skolen, ...shot, metode: 'byg', garniture: 'Ingen',
        ingredienser: [i('vaniljesukker', 1, 'tsk'), ml('kaffe', 25), ml('floede', 15)],
        trin: [
          { tekst: 'Rør vaniljesukker og varm kaffe sammen i et varmt glas.', brug: ['vaniljesukker', 'kaffe'] },
          { tekst: `Læg letpisket fløde øverst. ${SKE}`, brug: ['floede'] },
        ],
      },
    },
    udskiftninger: [], lektion: '1.3',
  },
  {
    id: 'tequila-salt-lime', navn: 'Tequila, Salt & Lime', ogsaa: ['Tequilashot', 'Tequila shot'], ekstra: true, familie: 'Shot', svaerhed: 1,
    smag: { sur: 2, soed: 0, bitter: 1, staerk: 5, frisk: 2 },
    kort: 'Salt, tequila, lime. I den rækkefølge.',
    hvorfor: 'Saltet dæmper det bitre, og limen renser munden bagefter. Er tequilaen god, kan du undvære begge dele.',
    smagEfter: 'Den skal smage af agave og ikke kun af alkohol. Gør den ikke det, så køb en med 100 % agave.',
    versioner: {
      skole: {
        ...skolen, ...shot, metode: 'byg', garniture: 'Limebåd og salt',
        ingredienser: [i('salt', null, 'top op', { omtrent: 'et nip' }), ml('tequila', 30), i('lime', null, 'stk', { omtrent: 'en båd', navn: 'lime', skoenMl: 5 })],
        trin: [
          { tekst: 'Hæld tequilaen i glasset.', brug: ['tequila'] },
          { tekst: 'Læg et nip salt på håndryggen, og hav limebåden klar.', brug: ['salt', 'lime'] },
          { tekst: 'Slik saltet, drik, og bid i limen.' },
        ],
      },
      alkoholfri: {
        ...skolen, ...shot, metode: 'ryst', garniture: 'Saltkant',
        ingredienser: [ml('lime', 15), ml('agavesirup', 10), ml('vand', 15)],
        trin: [maalOp(['lime', 'agavesirup', 'vand']), ryst(), { tekst: 'Si drinken op i et shotglas med saltkant.' }],
      },
    },
    udskiftninger: [], lektion: '2.1',
  },
  {
    id: 'tequila-slammer', navn: 'Tequila Slammer', ogsaa: ['Tequila og bobler'], ekstra: true, familie: 'Shot', svaerhed: 1,
    smag: { sur: 1, soed: 1, bitter: 1, staerk: 4, frisk: 4 },
    kort: 'Tequila og bobler, der skal drikkes med det samme.',
    hvorfor: 'Boblerne skummer op og blander drinken for dig. Den er kun god i de første sekunder.',
    smagEfter: 'Agave og bobler. Er den flad, har du snakket for længe.',
    versioner: {
      skole: {
        ...difford('1932/tequila-slammer'), ...shot, metode: 'byg', garniture: 'Ingen',
        ingredienser: [ml('tequila', 30), ml('prosecco', 30, { navn: 'tør mousserende vin', top: true })],
        noter: ['Kilden bruger reposado og champagne. Blanco og prosecco virker også.', 'Man lægger traditionelt hånden over og banker glasset i bordet. Bank let, og brug et tykt glas. Det kan gå i stykker.'],
        trin: [
          { tekst: 'Hæld tequilaen i et tykt glas, der rummer mindst 8 cl.', brug: ['tequila'] },
          { tekst: 'Hæld kolde bobler langsomt over, og drik med det samme.', brug: ['prosecco'] },
        ],
      },
      alkoholfri: {
        ...skolen, ...shot, metode: 'byg', garniture: 'Ingen',
        ingredienser: [ml('lime', 8), ml('agavesirup', 5), ml('ingefaeroel', 40, { top: true })],
        noter: ['Kig på etiketten, for enkelte ginger beers har alkohol i.'],
        trin: [
          { tekst: 'Rør lime og agavesirup sammen i glasset.', brug: ['lime', 'agavesirup'] },
          { tekst: 'Hæld kold ginger beer i, og drik med det samme.', brug: ['ingefaeroel'] },
        ],
      },
    },
    udskiftninger: [], lektion: '7.1',
  },
  {
    id: 'pickleback', navn: 'Pickleback', ogsaa: ['Whiskey og agurkelage'], ekstra: true, familie: 'Shot', svaerhed: 1,
    smag: { sur: 3, soed: 1, bitter: 1, staerk: 4, frisk: 2 },
    kort: 'Et shot whiskey og et shot agurkelage. Bedre, end det lyder.',
    hvorfor: 'Lagen er salt og sur og fjerner brændet fra whiskeyen. Det er derfor, der er to glas.',
    smagEfter: 'Whiskeyen skal være væk, når lagen er drukket. Er lagen for sød, så prøv en fra syltede agurker med dild.',
    versioner: {
      skole: {
        ...difford('2894/pickleback'), ...shot, metode: 'byg', garniture: 'Grønne oliven på et spyd',
        ingredienser: [ml('irsk-whiskey', 30), ml('agurkelage', 30)],
        noter: ['Danske syltede agurker har ofte en sød lage. Vælg et glas, der er mere surt og salt.'],
        trin: [
          { tekst: 'Hæld whiskeyen i det ene glas.', brug: ['irsk-whiskey'] },
          { tekst: 'Hæld kold agurkelage i det andet.', brug: ['agurkelage'] },
          { tekst: 'Drik whiskeyen først og lagen lige efter.' },
        ],
      },
      alkoholfri: {
        ...skolen, ...shot, metode: 'byg', garniture: 'Grønne oliven på et spyd',
        ingredienser: [ml('sort-te', 30), ml('agurkelage', 30)],
        trin: [
          { tekst: 'Hæld kold, stærk te i det ene glas.', brug: ['sort-te'] },
          { tekst: 'Hæld kold agurkelage i det andet, og drik den til sidst.', brug: ['agurkelage'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'irsk-whiskey', til: 'bourbon', tekst: 'Sødere og mere vanilje. Samme mål.', skab: 'bourbon' }],
    pynt: ['oliven'], lektion: '1.3',
  },
  {
    id: 'flatliner', navn: 'Flatliner', ogsaa: ['Sambuca, tequila og Tabasco'], ekstra: true, familie: 'Shot', svaerhed: 3,
    smag: { sur: 0, soed: 3, bitter: 1, staerk: 5, frisk: 1 },
    kort: 'Anis, agave og chili. Til den, der har tabt et væddemål.',
    hvorfor: 'Tabascoen synker gennem tequilaen og lægger sig som en rød streg oven på den tungere sambuca.',
    smagEfter: 'Først stærk, så sød, så varm. Brug færre dråber næste gang, hvis du fortrød.',
    versioner: {
      skole: {
        ...difford('760/flatliner'), ...shot, metode: 'byg', garniture: 'Ingen',
        ingredienser: [ml('sambuca', 22.5), ml('tequila', 22.5), i('tabasco', null, 'stænk', { omtrent: '8 dråber', skoenMl: 0.5 })],
        noter: ['Kilden bruger reposado. Blanco virker også.'],
        trin: [
          { tekst: 'Hæld kold sambuca i glasset.', brug: ['sambuca'] },
          { tekst: `Læg tequilaen ovenpå. ${SKE}`, brug: ['tequila'] },
          { tekst: 'Dryp Tabasco i, og vent, til stregen har lagt sig.', brug: ['tabasco'] },
        ],
      },
      alkoholfri: {
        ...skolen, ...shot, metode: 'byg', garniture: 'Ingen',
        ingredienser: [ml('tomatjuice', 30), ml('lime', 8), i('tabasco', null, 'stænk', { omtrent: '4 dråber', skoenMl: 0.3 })],
        trin: [{ tekst: 'Rør det hele sammen i glasset. Server det koldt.', brug: ['tomatjuice', 'lime', 'tabasco'] }],
      },
    },
    udskiftninger: [], lektion: '1.3',
  },
  {
    id: 'baby-woo-woo', navn: 'Baby Woo Woo', ogsaa: ['Woo Woo', 'Vodka, fersken og tranebær'], ekstra: true, familie: 'Shot', svaerhed: 1,
    smag: { sur: 2, soed: 4, bitter: 0, staerk: 2, frisk: 3 },
    kort: 'Vodka, fersken og tranebær. Lige meget af hver.',
    hvorfor: 'Tranebæren er tør og holder ferskenlikøren på plads. Uden citrussaft og med mindre bid end de fleste shots.',
    smagEfter: 'Frugt først og næsten ingen alkohol. Er den for sød, så giv den lidt mere tranebær.',
    versioner: {
      skole: {
        ...difford('142/baby-woo-woo'), ...shot, metode: 'ryst', garniture: 'Limebåd',
        ingredienser: [ml('vodka', 15), ml('ferskenlikoer', 15), ml('tranebaerjuice', 15)],
        noter: ['Med smeltevand fylder den mere end et almindeligt shotglas på 3 til 5 cl. Er dine glas små, så rækker den til to.'],
        trin: [maalOp(['vodka', 'ferskenlikoer', 'tranebaerjuice']), ryst(), siShot],
      },
      alkoholfri: {
        ...skolen, ...shot, metode: 'ryst', garniture: 'Limebåd',
        ingredienser: [ml('ferskenjuice', 20), ml('tranebaerjuice', 20)],
        trin: [maalOp(['ferskenjuice', 'tranebaerjuice']), ryst(), siShot],
      },
    },
    udskiftninger: [], pynt: ['lime'], lektion: '2.1',
  },
  {
    id: 'ingefaer-shot', navn: 'Ingefær & Citron', ogsaa: ['Ingefærshot'], ekstra: true, familie: 'Shot', svaerhed: 1,
    smag: { sur: 3, soed: 3, bitter: 1, staerk: 0, frisk: 5 },
    kort: 'Varmer hele vejen ned. Helt uden alkohol.',
    hvorfor: 'Frisk ingefær giver den varme, som spiritus ellers står for. Honningen tager det værste af brodden.',
    smagEfter: 'Den skal bide lidt. Bider den for meget, så giv den mere appelsin.',
    versioner: {
      alkoholfri: {
        ...skolen, ...shot, metode: 'ryst', garniture: 'Ingen',
        ingredienser: [i('ingefaer', 1, 'stk', { navn: 'skive frisk ingefær', navnFlertal: 'skiver frisk ingefær' }), ml('appelsinjuice', 20), ml('citron', 8), ml('honningsirup', 8)],
        noter: [HONNING_NOTE],
        trin: [
          { tekst: 'Mos ingefæren i shakeren.', brug: ['ingefaer'] },
          { tekst: 'Hæld resten i.', brug: ['appelsinjuice', 'citron', 'honningsirup'] },
          ryst(), { tekst: 'Si drinken op gennem en finmasket sigte.' },
        ],
      },
    },
    udskiftninger: [], lektion: '2.1',
  },
  {
    id: 'hindbaer-shot', navn: 'Hindbær & Lime', ogsaa: ['Hindbærshot'], ekstra: true, familie: 'Shot', svaerhed: 1,
    smag: { sur: 3, soed: 4, bitter: 0, staerk: 0, frisk: 5 },
    kort: 'Rød, syrlig og uden alkohol.',
    hvorfor: 'Lime og hindbærsirup i lige mål er en sour uden spiritus. Danskvandet gør den let.',
    smagEfter: 'Frugt og syre. Er den for sød, så giv den lidt mere lime.',
    versioner: {
      alkoholfri: {
        ...skolen, ...shot, metode: 'ryst', garniture: 'Et hindbær',
        ingredienser: [ml('hindbaersirup', 12), ml('lime', 12), ml('danskvand', 15, { top: true })],
        trin: [maalOp(['hindbaersirup', 'lime']), ryst(), siShot, { tekst: 'Fyld op med danskvand, og læg et hindbær i.', brug: ['danskvand'] }],
      },
    },
    udskiftninger: [], pynt: ['hindbaer'], lektion: '2.1',
  },
  /* ---------- Kander ---------- */
  {
    id: 'sangria-kande', navn: 'Rød Sangria', ogsaa: ['Sangria', 'Rødvin og frugt'], ekstra: true, familie: 'Kande', svaerhed: 1,
    smag: { sur: 2, soed: 3, bitter: 1, staerk: 2, frisk: 3 },
    kort: 'Rødvin og frugt, der har fået lov at ligge.',
    hvorfor: 'Frugten giver sødme til vinen, og vinen giver smag til frugten. Det tager tid. Derfor er den bedst dagen efter.',
    smagEfter: 'Frugtig og rund. Er vinen for skarp, så giv kanden lidt mere appelsin.',
    versioner: {
      skole: {
        ...fra('https://www.loveandlemons.com/sangria-recipe/'), ...kanden, portioner: 8, garniture: 'Frugten fra kanden',
        ingredienser: [
          i('aeble', 1, 'stk', { navn: 'syrligt æble i tern' }), i('appelsin', 1, 'stk', { navn: 'appelsin i tynde skiver' }), i('citron', 1, 'stk', { navn: 'citron i tynde skiver' }),
          i('hindbaer', null, 'top op', { omtrent: 'en håndfuld', valgfri: true }), ml('roedvin', 750), ml('appelsinjuice', 120), ml('cognac', 60),
        ],
        noter: ['Dagen før: Bland det hele, og stil den på køl natten over.', 'Kilden bruger 60 til 120 ml cognac eller appelsinlikør. Vi har valgt den lave ende.', 'Vælg en frugtig vin, du også gerne drikker ren. Den behøver ikke være dyr.'],
        trin: [
          { tekst: 'Læg frugten i kanden.', brug: ['aeble', 'appelsin', 'citron', 'hindbaer'] },
          { tekst: 'Hæld vin, appelsinjuice og cognac over, og rør.', brug: ['roedvin', 'appelsinjuice', 'cognac'] },
          { tekst: 'Stil kanden på køl til dagen efter. Har du travlt, så giv den mindst to timer.' },
          { tekst: 'Server i glas med is, og kom lidt frugt i hvert.' },
        ],
      },
      alkoholfri: {
        ...skolen, ...kanden, portioner: 8, garniture: 'Frugten fra kanden',
        ingredienser: [
          i('aeble', 1, 'stk', { navn: 'syrligt æble i tern' }), i('appelsin', 1, 'stk', { navn: 'appelsin i tynde skiver' }), ml('kirsebaersaft', 400), ml('sort-te', 300), ml('appelsinjuice', 150), ml('sirup', 50), ml('danskvand', 300, { top: true }),
        ],
        noter: ['Teen giver den tørhed, som vinen ellers står for.'],
        trin: [
          { tekst: 'Læg frugten i kanden.', brug: ['aeble', 'appelsin'] },
          { tekst: 'Hæld saft, te, appelsinjuice og sirup over, og rør. Stil den på køl i mindst to timer.', brug: ['kirsebaersaft', 'sort-te', 'appelsinjuice', 'sirup'] },
          { tekst: 'Hæld danskvand i lige før servering, og hæld op i glas med is.', brug: ['danskvand'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'cognac', til: 'triple sec', tekst: 'Mere appelsin og lidt sødere. Samme mål.', skab: 'triple-sec' }],
    lektion: '7.1',
  },
  {
    id: 'fersken-kande', navn: 'Hvid Sangria', ogsaa: ['Ferskensangria', 'Hvidvin og fersken'], ekstra: true, familie: 'Kande', svaerhed: 1,
    smag: { sur: 1, soed: 4, bitter: 0, staerk: 2, frisk: 4 },
    kort: 'Hvidvin og fersken. Uden citrussaft.',
    hvorfor: 'Fersken er blid, så her er vinens egen syre nok. Danskvandet kommer i til sidst og gør den let.',
    smagEfter: 'Frisk og fersken hele vejen. Er den for sød, så giv den mere danskvand.',
    versioner: {
      skole: {
        ...fra('https://www.momontimeout.com/peach-sangria-recipe/'), ...kanden, portioner: 6, garniture: 'Ferskenskiver og mynte',
        ingredienser: [i('fersken', 4, 'stk', { navn: 'ferskner i skiver' }), ml('hvidvin', 750), ml('ferskenjuice', 240), ml('ferskenlikoer', 120), ml('danskvand', 240, { top: true })],
        noter: ['Samme dag: Den skal have en til to timer på køl og kan stå et døgn. Vent med danskvandet.'],
        trin: [
          { tekst: 'Læg ferskenskiverne i kanden.', brug: ['fersken'] },
          { tekst: 'Hæld vin, ferskenjuice og likør over, og rør. Stil den på køl i en til to timer.', brug: ['hvidvin', 'ferskenjuice', 'ferskenlikoer'] },
          { tekst: 'Hæld koldt danskvand i lige før servering.', brug: ['danskvand'] },
          { tekst: 'Server i glas med is, og pynt med fersken og mynte.' },
        ],
      },
      alkoholfri: {
        ...skolen, ...kanden, portioner: 6, garniture: 'Ferskenskiver og mynte',
        ingredienser: [i('fersken', 3, 'stk', { navn: 'ferskner i skiver' }), ml('druesaft', 500), ml('ferskenjuice', 240), ml('danskvand', 500, { top: true })],
        trin: [
          { tekst: 'Læg ferskenskiverne i kanden.', brug: ['fersken'] },
          { tekst: 'Hæld saft og juice over, og stil den på køl i en time.', brug: ['druesaft', 'ferskenjuice'] },
          { tekst: 'Hæld koldt danskvand i, og server i glas med is.', brug: ['danskvand'] },
        ],
      },
    },
    udskiftninger: [], lektion: '7.1',
  },
  {
    id: 'mojito-kande', navn: 'Mojito-kande', ogsaa: ['Mojito til flere', 'Rom, mynte og lime'], ekstra: true, familie: 'Kande', svaerhed: 2,
    smag: { sur: 3, soed: 3, bitter: 0, staerk: 3, frisk: 5 },
    kort: 'Mojito til otte, uden at du skal mose otte gange.',
    hvorfor: 'Mynten trækker i siruppen, så smagen er i hele kanden. Så slipper du for at trykke blade i hvert glas.',
    smagEfter: 'Mynte og lime foran, rom bagved. Er den for skarp, så giv kanden mere danskvand.',
    versioner: {
      skole: {
        ...fra('https://www.acouplecooks.com/mojito-pitcher-recipe/'), ...kanden, portioner: 8, garniture: 'Mynte og limeskiver',
        ingredienser: [ml('sirup', 180, { ca: true }), i('mynte', 40, 'blade', { ca: true }), ml('lime', 240), ml('lys-rom', 480), ml('danskvand', 480, { top: true })],
        noter: ['Kilden koger siruppen af 120 ml sukker, 120 ml vand og mynte. De 180 ml er vores skøn over, hvad det giver.', 'Dagen før: Lav siruppen med mynte. Samme dag: Bland lime og rom i. Vent med danskvandet.'],
        trin: [
          { tekst: 'Varm siruppen op med mynten, tag den af varmen, og lad den trække i fem minutter. Si den ned i kanden, og lad den blive kold.', brug: ['sirup', 'mynte'], timer: { sek: 300, navn: 'Træk' } },
          { tekst: 'Hæld limesaft og rom i, og rør.', brug: ['lime', 'lys-rom'] },
          { tekst: 'Hæld koldt danskvand i lige før servering, og løft fra bunden.', brug: ['danskvand'] },
          { tekst: 'Server i glas med is, og sæt mynte og en limeskive i hvert.' },
        ],
      },
      alkoholfri: {
        ...skolen, ...kanden, portioner: 8, garniture: 'Mynte og limeskiver',
        ingredienser: [ml('sirup', 180), i('mynte', 40, 'blade', { ca: true }), ml('lime', 200), ml('danskvand', 1000, { top: true })],
        trin: [
          { tekst: 'Varm siruppen op med mynten, lad den trække i fem minutter, og si den ned i kanden. Lad den blive kold.', brug: ['sirup', 'mynte'], timer: { sek: 300, navn: 'Træk' } },
          { tekst: 'Hæld limesaft i, og stil kanden på køl.', brug: ['lime'] },
          { tekst: 'Hæld koldt danskvand i, og server i glas med is.', brug: ['danskvand'] },
        ],
      },
    },
    udskiftninger: [], lektion: '6.2',
  },
  {
    id: 'aperol-kande', navn: 'Aperol-kande', ogsaa: ['Aperol Spritz til flere'], ekstra: true, familie: 'Kande', svaerhed: 1,
    smag: { sur: 1, soed: 3, bitter: 3, staerk: 2, frisk: 5 },
    kort: 'Tre dele bobler, to dele Aperol, én del danskvand.',
    hvorfor: 'Forholdet er det samme som i ét glas. Det eneste, du kan gøre galt, er at blande den for tidligt.',
    smagEfter: 'Bitter appelsin og bobler. Er den flad, har den stået for længe.',
    versioner: {
      skole: {
        ...fra('https://www.theendlessmeal.com/aperol-spritz/'), ...kanden, portioner: 8, garniture: 'Appelsinskiver',
        ingredienser: [ml('aperol', 480), ml('prosecco', 720), ml('danskvand', 240, { top: true })],
        noter: ['Bland den først, når gæsterne har sat sig. Alt skal være koldt på forhånd.', 'Kilden skriver ikke, hvor mange den rækker til. Otte glas er regnet ud fra målene i et almindeligt glas.'],
        trin: [
          { tekst: 'Hæld kold Aperol i kanden.', brug: ['aperol'] },
          { tekst: 'Hæld kold prosecco langs kanten.', brug: ['prosecco'] },
          { tekst: 'Hæld danskvand i, og løft én gang fra bunden.', brug: ['danskvand'] },
          { tekst: 'Server med det samme i glas med is og en appelsinskive.' },
        ],
      },
      alkoholfri: {
        ...skolen, ...kanden, portioner: 8, garniture: 'Appelsinskiver',
        ingredienser: [ml('alkoholfri-bitter', 360), ml('alkoholfri-bobler', 750), ml('danskvand', 240, { top: true })],
        noter: [NUL_NOTE],
        trin: [
          { tekst: 'Hæld kold bitter i kanden.', brug: ['alkoholfri-bitter'] },
          { tekst: 'Hæld kolde bobler langs kanten.', brug: ['alkoholfri-bobler'] },
          { tekst: 'Hæld danskvand i, og server i glas med is og en appelsinskive.', brug: ['danskvand'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'aperol', til: 'Campari', tekst: 'Mere bitter og stærkere. Brug cirka to tredjedele.', skab: 'campari' }],
    lektion: '7.1',
  },
  {
    id: 'hugo-kande', navn: 'Hugo-kande', ogsaa: ['Hugo til flere', 'Hyldeblomst og prosecco'], ekstra: true, familie: 'Kande', svaerhed: 1,
    smag: { sur: 1, soed: 3, bitter: 0, staerk: 1, frisk: 5 },
    kort: 'Hyldeblomst, mynte og bobler til otte. Uden citrussaft.',
    hvorfor: 'En flaske prosecco er næsten præcis otte glas Hugo. Resten er at holde det hele koldt.',
    smagEfter: 'Den skal dufte af hyld og mynte. Er den for sød, så giv kanden mere danskvand, ikke citron.',
    versioner: {
      skole: {
        ...skolen, ...kanden, portioner: 8, garniture: 'Myntekviste',
        ingredienser: [i('mynte', 40, 'blade', { ca: true }), ml('hyldeblomst', 240), ml('prosecco', 750), ml('danskvand', 240, { top: true })],
        noter: ['Regnet op fra appens egen Hugo Spritz.', 'Hyldeblomstsaft er ikke lige sød fra flaske til flaske. Begynd med 180 ml, og smag.', 'Hyldeblomstsaft er ofte tilsat citronsyre. Skal kanden være mild, så læs etiketten.'],
        trin: [
          { tekst: 'Klap mynten mellem hænderne, læg den i kanden, og hæld hyldeblomst over.', brug: ['mynte', 'hyldeblomst'] },
          { tekst: 'Hæld kold prosecco langs kanten.', brug: ['prosecco'] },
          { tekst: 'Hæld danskvand i, og løft én gang fra bunden.', brug: ['danskvand'] },
          { tekst: 'Server med det samme i glas med is og en myntekvist.' },
        ],
      },
      alkoholfri: {
        ...skolen, ...kanden, portioner: 8, garniture: 'Myntekviste',
        ingredienser: [i('mynte', 40, 'blade', { ca: true }), ml('hyldeblomst', 200), ml('alkoholfri-bobler', 750), ml('danskvand', 320, { top: true })],
        noter: [NUL_NOTE],
        trin: [
          { tekst: 'Klap mynten mellem hænderne, læg den i kanden, og hæld hyldeblomst over.', brug: ['mynte', 'hyldeblomst'] },
          { tekst: 'Hæld kolde bobler langs kanten.', brug: ['alkoholfri-bobler'] },
          { tekst: 'Hæld danskvand i, og server i glas med is.', brug: ['danskvand'] },
        ],
      },
    },
    udskiftninger: [], lektion: '7.1',
  },
  {
    id: 'margarita-kande', navn: 'Margarita-kande', ogsaa: ['Margarita til flere'], ekstra: true, familie: 'Kande', svaerhed: 2,
    smag: { sur: 4, soed: 2, bitter: 0, staerk: 4, frisk: 4 },
    kort: 'Margarita til otte. Røres med is i stedet for at rystes.',
    hvorfor: 'Du kan ikke ryste otte drinks på én gang. Rør dem med is i stedet, til kanden er iskold, og si isen fra.',
    smagEfter: 'Skarp, kold og salt på kanten. Er den for stærk, har den fået for lidt is.',
    versioner: {
      skole: {
        ...fra('https://www.acouplecooks.com/margarita-pitcher-recipe/'), metode: 'roer', glas: 'kande', portioner: 8, garniture: 'Saltkant og limebåd',
        ingredienser: [ml('lime', 120), ml('citron', 60), ml('triple-sec', 240), ml('tequila', 360)],
        noter: ['Den svarer til cirka to genstande pr. glas. Det er små glas af en grund.', 'Samme dag: Bland citrus og triple sec, og stil det på køl. Tequilaen kommer i til sidst.'],
        trin: [
          { tekst: 'Hæld lime, citron og triple sec i kanden.', brug: ['lime', 'citron', 'triple-sec'] },
          { tekst: 'Hæld tequilaen i.', brug: ['tequila'] },
          { tekst: 'Kom tre store håndfulde is i, og rør, til kanden er iskold.', timer: { sek: 45, navn: 'Rør' } },
          { tekst: 'Si drinken op i glas med saltkant og frisk is.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'roer', glas: 'kande', portioner: 8, garniture: 'Saltkant og limebåd',
        ingredienser: [ml('lime', 160), ml('appelsinjuice', 300), ml('agavesirup', 100), ml('danskvand', 400, { top: true })],
        trin: [
          { tekst: 'Rør lime, appelsin og agavesirup sammen i kanden, til siruppen er væk.', brug: ['lime', 'appelsinjuice', 'agavesirup'] },
          { tekst: 'Hæld koldt danskvand i, og server i glas med saltkant og is.', brug: ['danskvand'] },
        ],
      },
    },
    udskiftninger: [], lektion: '2.1',
  },
  {
    id: 'hyld-agurk-kande', navn: 'Hyldeblomst & Agurk', ogsaa: ['Hyldeblomstkande', 'Agurk og mynte'], ekstra: true, familie: 'Kande', svaerhed: 1,
    smag: { sur: 0, soed: 3, bitter: 0, staerk: 0, frisk: 5 },
    kort: 'Kold, grøn og mild. Uden alkohol og citrussaft.',
    hvorfor: 'Agurken giver friskhed uden syre. Den skal have en time i kanden, før den siger noget.',
    smagEfter: 'Let og duftende. Smager den af lidt, så giv den mere hyldeblomst, ikke mere tid.',
    versioner: {
      alkoholfri: {
        ...skolen, ...kanden, portioner: 8, garniture: 'Agurk og mynte',
        ingredienser: [i('agurk', 20, 'stk', { navn: 'tynde agurkeskiver' }), i('mynte', 20, 'blade', { ca: true }), ml('hyldeblomst', 200), ml('danskvand', 1200, { top: true })],
        noter: ['Hyldeblomstsaft er ofte tilsat citronsyre. Skal kanden være mild, så læs etiketten.'],
        trin: [
          { tekst: 'Læg agurk og mynte i kanden, hæld hyldeblomst over, og stil den på køl i en time.', brug: ['agurk', 'mynte', 'hyldeblomst'] },
          { tekst: 'Hæld koldt danskvand i lige før servering, og løft fra bunden.', brug: ['danskvand'] },
          { tekst: 'Server i glas med is.' },
        ],
      },
    },
    udskiftninger: [], lektion: '6.2',
  },
  {
    id: 'hindbaer-kande', navn: 'Hindbærlemonade', ogsaa: ['Hindbær og citron'], ekstra: true, familie: 'Kande', svaerhed: 1,
    smag: { sur: 3, soed: 3, bitter: 0, staerk: 0, frisk: 5 },
    kort: 'Lemonade med farve. Både børn og chauffører kan være med.',
    hvorfor: 'Lige meget citron og sirup holder balancen, uanset hvor stor kanden er. Danskvandet bestemmer styrken.',
    smagEfter: 'Syrlig og frugtig. Er den for tynd, så giv den lidt mere af begge dele.',
    versioner: {
      alkoholfri: {
        ...skolen, ...kanden, portioner: 8, garniture: 'Hindbær og citronskiver',
        ingredienser: [ml('hindbaersirup', 160), ml('citron', 160), ml('danskvand', 1000, { top: true })],
        trin: [
          { tekst: 'Rør hindbærsirup og citronsaft sammen i kanden, og stil den på køl.', brug: ['hindbaersirup', 'citron'] },
          { tekst: 'Hæld koldt danskvand i lige før servering.', brug: ['danskvand'] },
          { tekst: 'Server i glas med is, og kom hindbær i.' },
        ],
      },
    },
    udskiftninger: [], pynt: ['hindbaer'], lektion: '2.1',
  },
];
