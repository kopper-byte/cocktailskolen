import { AEG_NOTE, ENEBAER_NOTE, NUL_NOTE, SIRUP_NOTE, i, iba, koelGlas, lavTe, ml, ryst, siOp, skolen } from './skriv';
import type { Ingrediens, Opskrift, Trin } from './typer';

// Drinks uden for de 13 kernedrinks. IBA-udgaverne er kontrolleret mod iba-world.com den 26. december 2026.
// Facit til målene står i tests/flere.test.ts.

const HONNING_NOTE = 'Honningsirup er lige dele honning og varmt vand, rørt sammen. IBA skriver ikke forholdet. Det er appens antagelse.';
const CHAMPAGNE_NOTE = 'IBA bruger champagne. En tør prosecco eller cava går fint.';
const ENEBAERTE_NOTE = 'Enebærte: Knus 1 tsk tørrede enebær, hæld 1 dl kogende vand over, og si den efter ti minutter. Lad den blive kold.';
const maalOp = (brug: string[]): Trin => ({ tekst: 'Mål det hele op i shakeren.', brug });
const hvide = (tekst: string): Ingrediens => i('aeg', null, 'stk', { omtrent: tekst, valgfri: true, skoenMl: 1 });

export const nye: Opskrift[] = [
  /* ---------- Med gin ---------- */
  {
    id: 'french-75', navn: 'French 75', ogsaa: ['Gin og champagne'], ekstra: true, familie: 'Spritz', svaerhed: 2,
    smag: { sur: 3, soed: 2, bitter: 0, staerk: 3, frisk: 5 },
    kort: 'En ginsour, der er toppet med bobler.',
    hvorfor: 'Citron og sirup skal være i balance, før boblerne kommer i. Vinen er tør og gør det hele længere og lettere. Styrken er der stadig.',
    smagEfter: 'Sprød og tør. Er den for skarp, så giv den 5 ml mere sirup næste gang, før du ryster.',
    versioner: {
      iba: {
        ...iba('french-75'), metode: 'ryst', glas: 'floejte', garniture: 'Ingen',
        ingredienser: [ml('gin', 30), ml('citron', 15), ml('sirup', 15), ml('prosecco', 60, { navn: 'champagne', top: true })],
        noter: [CHAMPAGNE_NOTE, SIRUP_NOTE],
        trin: [
          koelGlas, maalOp(['gin', 'citron', 'sirup']), ryst(), siOp,
          { tekst: 'Hæld de kolde bobler langsomt i, og løft én gang fra bunden.', brug: ['prosecco'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'floejte', garniture: 'Citronskal',
        ingredienser: [ml('enebaer-te', 30), ml('citron', 15), ml('sirup', 15), ml('alkoholfri-bobler', 80, { top: true })],
        noter: [ENEBAERTE_NOTE, ENEBAER_NOTE, NUL_NOTE],
        trin: [
          maalOp(['enebaer-te', 'citron', 'sirup']), ryst(), siOp,
          { tekst: 'Hæld de kolde bobler langsomt i.', brug: ['alkoholfri-bobler'] },
          { tekst: 'Klem citronskallen over glasset, og læg den i.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'gin', til: 'cognac', tekst: 'Rundere og varmere. Samme mål.', skab: 'cognac' }],
    lektion: '7.1',
  },
  {
    id: 'white-lady', navn: 'White Lady', ogsaa: ['Gin og triple sec'], ekstra: true, familie: 'Sour', svaerhed: 2,
    smag: { sur: 3, soed: 3, bitter: 0, staerk: 4, frisk: 4 },
    kort: 'En Sidecar i hvidt. Gin i stedet for cognac.',
    hvorfor: 'Triple sec står for sødmen, så der skal ingen sirup i. Ginens krydderi holder den fra at blive til appelsinbolsje.',
    smagEfter: 'Ren og tør. Er den for sød, så giv den 5 ml mere citron.',
    versioner: {
      iba: {
        ...iba('white-lady'), metode: 'ryst', glas: 'coupe', garniture: 'Ingen',
        ingredienser: [ml('gin', 40), ml('triple-sec', 30), ml('citron', 20)],
        trin: [koelGlas, maalOp(['gin', 'triple-sec', 'citron']), ryst(), siOp],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'coupe', garniture: 'Appelsinskal',
        ingredienser: [ml('enebaer-te', 45), ml('appelsinjuice', 25), ml('citron', 20), ml('sirup', 15)],
        noter: [ENEBAERTE_NOTE, ENEBAER_NOTE],
        trin: [
          koelGlas, maalOp(['enebaer-te', 'appelsinjuice', 'citron', 'sirup']), ryst(), siOp,
          { tekst: 'Klem appelsinskallen over glasset, og læg den i.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'gin', til: 'vodka', tekst: 'Glattere og mindre krydret. Samme mål.', skab: 'vodka' }],
    lektion: '2.1',
  },
  {
    id: 'clover-club', navn: 'Clover Club', ogsaa: ['Gin og hindbær'], ekstra: true, familie: 'Sour', svaerhed: 2,
    smag: { sur: 3, soed: 3, bitter: 0, staerk: 3, frisk: 4 },
    kort: 'Gin, hindbær og en lyserød hat af skum.',
    hvorfor: 'Hindbærsiruppen giver både sødme og frugt. Æggehviden gør den blød og giver skum. Ginen sørger for, at den ikke bliver til saft.',
    smagEfter: 'Frugt først, gin bagefter. Smager den kun af hindbær, så skru 5 ml ned for siruppen.',
    versioner: {
      iba: {
        ...iba('clover-club'), metode: 'ryst', glas: 'coupe', garniture: 'Friske hindbær',
        ingredienser: [ml('gin', 45), ml('hindbaersirup', 15), ml('citron', 15), hvide('et par dråber')],
        noter: ['IBA har æggehviden med. Du kan undvære den, men så får du ikke skummet.', AEG_NOTE],
        trin: [
          koelGlas,
          { tekst: 'Mål det hele op i shakeren uden is, og ryst. Så skummer æggehviden bedre.', brug: ['gin', 'hindbaersirup', 'citron', 'aeg'], timer: { sek: 10, navn: 'Ryst uden is' } },
          ryst(), siOp,
          { tekst: 'Læg hindbærrene på skummet.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'coupe', garniture: 'Friske hindbær',
        ingredienser: [ml('enebaer-te', 50), ml('hindbaersirup', 20), ml('citron', 20), hvide('et par dråber')],
        noter: [ENEBAERTE_NOTE, ENEBAER_NOTE, AEG_NOTE],
        trin: [
          { tekst: 'Mål det hele op i shakeren uden is, og ryst.', brug: ['enebaer-te', 'hindbaersirup', 'citron', 'aeg'], timer: { sek: 10, navn: 'Ryst uden is' } },
          ryst(), siOp,
          { tekst: 'Læg hindbærrene på skummet.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'hindbaersirup', til: 'grenadine', tekst: 'Granatæble i stedet for hindbær. Samme mål.', skab: 'grenadine' }],
    pynt: ['hindbaer'], lektion: '2.1',
  },
  {
    id: 'bees-knees', navn: 'Bee’s Knees', ogsaa: ["Bee's Knees", 'Bees Knees', 'Gin og honning'], ekstra: true, familie: 'Sour', svaerhed: 2,
    smag: { sur: 3, soed: 3, bitter: 0, staerk: 3, frisk: 4 },
    kort: 'Gin, citrus og honning.',
    hvorfor: 'Honning smager af mere end sukker. Den giver blomst og fylde, og appelsinen runder citronen af.',
    smagEfter: 'Du skal kunne smage honningen til sidst. Kan du ikke det, så brug en kraftigere honning næste gang.',
    versioner: {
      iba: {
        ...iba('bees-knees'), metode: 'ryst', glas: 'coupe', garniture: 'Citronskal',
        ingredienser: [ml('gin', 52.5), i('honningsirup', 2, 'tsk'), ml('citron', 22.5), ml('appelsinjuice', 22.5)],
        noter: [HONNING_NOTE],
        trin: [
          koelGlas,
          { tekst: 'Rør honningsirup, citron og appelsin sammen i shakeren, til honningen er væk.', brug: ['honningsirup', 'citron', 'appelsinjuice'] },
          { tekst: 'Hæld ginen i.', brug: ['gin'] },
          ryst(), siOp,
          { tekst: 'Klem citronskallen over glasset, og læg den i.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'coupe', garniture: 'Citronskal',
        ingredienser: [ml('enebaer-te', 50), i('honningsirup', 3, 'tsk'), ml('citron', 20), ml('appelsinjuice', 25)],
        noter: [HONNING_NOTE, ENEBAERTE_NOTE, ENEBAER_NOTE],
        trin: [
          { tekst: 'Rør honningsirup, citron og appelsin sammen i shakeren, til honningen er væk.', brug: ['honningsirup', 'citron', 'appelsinjuice'] },
          { tekst: 'Hæld enebærteen i.', brug: ['enebaer-te'] },
          ryst(), siOp,
          { tekst: 'Klem citronskallen over glasset, og læg den i.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'gin', til: 'lys rom', tekst: 'Blødere og sødere. Samme mål.', skab: 'lys-rom' }],
    pynt: ['citron'], lektion: '2.1',
  },
  {
    id: 'south-side', navn: 'South Side', ogsaa: ['Southside', 'Gin og mynte'], ekstra: true, familie: 'Sour', svaerhed: 2,
    smag: { sur: 4, soed: 2, bitter: 0, staerk: 3, frisk: 5 },
    kort: 'En ginsour med mynte rystet i.',
    hvorfor: 'Mynten bliver slået af isen i shakeren, så du behøver ikke trykke den først. Si gennem en finmasket sigte, ellers får du have mellem tænderne.',
    smagEfter: 'Sur, grøn og kold. Er den for skarp, så giv den 5 ml mere sirup.',
    versioner: {
      iba: {
        ...iba('south-side'), metode: 'ryst', glas: 'coupe', garniture: 'Myntekvist',
        ingredienser: [ml('gin', 60), ml('citron', 30), ml('sirup', 15), i('mynte', 6, 'blade', { ca: true }), hvide('et par dråber')],
        noter: ['IBA skriver 5 eller 6 blade. Æggehviden er valgfri, også hos IBA.', SIRUP_NOTE, AEG_NOTE],
        trin: [
          koelGlas, maalOp(['gin', 'citron', 'sirup', 'mynte', 'aeg']), ryst(),
          { tekst: 'Si drinken op gennem en finmasket sigte.' },
          { tekst: 'Klap en myntekvist, og læg den på toppen.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'coupe', garniture: 'Myntekvist',
        ingredienser: [ml('enebaer-te', 60), ml('citron', 20), ml('sirup', 20), i('mynte', 6, 'blade', { ca: true })],
        noter: [ENEBAERTE_NOTE, ENEBAER_NOTE],
        trin: [
          maalOp(['enebaer-te', 'citron', 'sirup', 'mynte']), ryst(),
          { tekst: 'Si drinken op gennem en finmasket sigte.' },
          { tekst: 'Klap en myntekvist, og læg den på toppen.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'gin', til: 'lys rom', tekst: 'Så er du tæt på en Mojito uden bobler. Samme mål.', skab: 'lys-rom' }],
    lektion: '2.1',
  },
  {
    id: 'gin-fizz', navn: 'Gin Fizz', ekstra: true, familie: 'Highball', svaerhed: 2,
    smag: { sur: 4, soed: 2, bitter: 0, staerk: 2, frisk: 5 },
    kort: 'En rystet ginsour med et skvæt danskvand.',
    hvorfor: 'Den ligner en John Collins, men er rystet og serveres uden is. Derfor er den kortere, skarpere og skal drikkes, mens den er kold.',
    smagEfter: 'Sur og sprudlende. Er den for skarp, så giv den 5 ml mere sirup.',
    versioner: {
      iba: {
        ...iba('gin-fizz'), metode: 'ryst', glas: 'hoejt', garniture: 'Citronskive',
        ingredienser: [ml('gin', 45), ml('citron', 30), ml('sirup', 10), i('danskvand', null, 'top op', { omtrent: 'et skvæt', top: true, skoenMl: 60 })],
        noter: ['IBA serverer den uden is. Sæt glasset i fryseren først.', SIRUP_NOTE],
        trin: [
          koelGlas, maalOp(['gin', 'citron', 'sirup']), ryst(), siOp,
          { tekst: 'Top op med et skvæt kold danskvand.', brug: ['danskvand'] },
          { tekst: 'Sæt citronskiven på kanten.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'hoejt', garniture: 'Citronskive',
        ingredienser: [ml('enebaer-te', 45), ml('citron', 25), ml('sirup', 20), ml('danskvand', 80, { top: true })],
        noter: [ENEBAERTE_NOTE, ENEBAER_NOTE],
        trin: [
          maalOp(['enebaer-te', 'citron', 'sirup']), ryst(), siOp,
          { tekst: 'Top op med kold danskvand.', brug: ['danskvand'] },
          { tekst: 'Sæt citronskiven på kanten.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'gin', til: 'vodka', tekst: 'Mere citron, mindre krydderi. Samme mål.', skab: 'vodka' }],
    pynt: ['citron'], lektion: '6.1',
  },

  /* ---------- Med tequila, rom og cachaça ---------- */
  {
    id: 'tommys-margarita', navn: 'Tommy’s Margarita', ogsaa: ["Tommy's Margarita", 'Tommys Margarita', 'Margarita med agave'], ekstra: true, familie: 'Sour', svaerhed: 1,
    smag: { sur: 4, soed: 4, bitter: 0, staerk: 4, frisk: 3 },
    kort: 'Margarita med agavesirup og uden triple sec.',
    hvorfor: 'Agavesirup kommer fra samme slags plante som tequilaen, så smagen får lov at stå alene. Du sparer en flaske.',
    smagEfter: 'Tequilaen skal være tydelig. Agavesirup er sødere, end den ser ud. Er den for sød, så brug 15 ml næste gang.',
    versioner: {
      iba: {
        ...iba('tommys-margarita'), metode: 'ryst', glas: 'lavt', garniture: 'Limeskive',
        ingredienser: [ml('tequila', 60), ml('lime', 30), ml('agavesirup', 30)],
        noter: ['30 ml agavesirup er IBA\'s mål. Den bliver sød. Begynd med 15 ml, hvis du er i tvivl.'],
        trin: [
          maalOp(['tequila', 'lime', 'agavesirup']), ryst(),
          { tekst: 'Fyld glasset med frisk is, og si drinken over.' },
          { tekst: 'Sæt limeskiven på kanten.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'lavt', garniture: 'Limeskive og et nip salt',
        ingredienser: [ml('sort-te', 45), ml('lime', 30), ml('agavesirup', 20)],
        trin: [
          lavTe, maalOp(['sort-te', 'lime', 'agavesirup']), ryst(),
          { tekst: 'Fyld glasset med frisk is, og si drinken over.' },
          { tekst: 'Drys et nip salt over, og sæt limeskiven på kanten.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'agavesirup', til: 'honningsirup', tekst: 'Mere blomst. Samme mål.', skab: 'honning' }],
    pynt: ['lime'], lektion: '2.1',
  },
  {
    id: 'tequila-sunrise', navn: 'Tequila Sunrise', ogsaa: ['Tequila og appelsin'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 4, bitter: 0, staerk: 2, frisk: 4 },
    kort: 'Tequila og appelsin med rød bund.',
    hvorfor: 'Grenadine er tungere end juice og synker til bunds. Derfor får du to farver, helt uden kunstner. Du skal bare lade være med at røre.',
    smagEfter: 'Den bliver sødere, jo længere du kommer ned. Er det for meget, så brug den halve grenadine.',
    versioner: {
      iba: {
        ...iba('tequila-sunrise'), metode: 'byg', glas: 'hoejt', garniture: 'Appelsinskive',
        ingredienser: [ml('tequila', 45), ml('appelsinjuice', 90), ml('grenadine', 15)],
        trin: [
          { tekst: 'Fyld glasset med is, og hæld tequila og appelsinjuice over.', brug: ['tequila', 'appelsinjuice'] },
          { tekst: 'Hæld grenadinen langsomt i langs kanten. Rør ikke.', brug: ['grenadine'] },
          { tekst: 'Sæt appelsinskiven på kanten.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Appelsinskive',
        ingredienser: [ml('appelsinjuice', 110), ml('danskvand', 40), ml('grenadine', 10)],
        trin: [
          { tekst: 'Fyld glasset med is. Hæld appelsinjuice og danskvand over.', brug: ['appelsinjuice', 'danskvand'] },
          { tekst: 'Hæld grenadinen langsomt i langs kanten. Rør ikke.', brug: ['grenadine'] },
          { tekst: 'Sæt appelsinskiven på kanten.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'grenadine', til: 'hindbærsirup', tekst: 'Hindbær i stedet for granatæble. Samme mål.', skab: 'hindbaersirup' }],
    pynt: ['appelsin'], lektion: '6.1',
  },
  {
    id: 'jungle-bird', navn: 'Jungle Bird', ogsaa: ['Rom, Campari og ananas'], ekstra: true, familie: 'Sour', svaerhed: 2,
    smag: { sur: 2, soed: 3, bitter: 4, staerk: 3, frisk: 3 },
    kort: 'Mørk rom og ananas med bitter kant.',
    hvorfor: 'Ananas og rom er let at gøre for sødt. Campari trækker den anden vej. Det er en god begynderdrink, hvis du vil lære at kunne lide bittert.',
    smagEfter: 'Frugt først, bitterhed til sidst. Er den for bitter, så giv den 15 ml mere ananas.',
    versioner: {
      iba: {
        ...iba('jungle-bird'), metode: 'ryst', glas: 'lavt', garniture: 'Ananas',
        ingredienser: [ml('moerk-rom', 45, { navn: 'blackstrap rom' }), ml('campari', 22.5), ml('ananasjuice', 45), ml('lime', 15), ml('sirup', 15, { navn: 'sirup på demerarasukker' })],
        noter: ['Blackstrap er en meget mørk og tung rom. En almindelig mørk rom giver en lettere drink.', 'Demerara er et brunt rørsukker. Almindelig sirup kan bruges.'],
        trin: [
          maalOp(['moerk-rom', 'campari', 'ananasjuice', 'lime', 'sirup']), ryst(),
          { tekst: 'Fyld glasset med frisk is, og si drinken over.' },
          { tekst: 'Sæt ananas på kanten.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'lavt', garniture: 'Ananas',
        ingredienser: [ml('ananasjuice', 60), ml('alkoholfri-bitter', 30), ml('lime', 10), ml('sort-te', 20)],
        noter: [NUL_NOTE],
        trin: [
          lavTe, maalOp(['ananasjuice', 'alkoholfri-bitter', 'lime', 'sort-te']), ryst(),
          { tekst: 'Fyld glasset med frisk is, og si drinken over.' },
          { tekst: 'Sæt ananas på kanten.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'moerk-rom', til: 'lagret rom', tekst: 'Lettere og med mindre karamel. Samme mål.', skab: 'lagret-rom' }],
    lektion: '2.1',
  },
  {
    id: 'caipirinha', navn: 'Caipirinha', ogsaa: ['Cachaça og lime', 'Cachaca', 'Caipiroska', 'Caipirissima'], ekstra: true, familie: 'Sour', svaerhed: 1,
    smag: { sur: 4, soed: 3, bitter: 1, staerk: 4, frisk: 4 },
    kort: 'Lime, sukker og cachaça. Ingen shaker.',
    hvorfor: 'Når du trykker limen med sukker, får du både saft og olie fra skallen. Tryk let, for det hvide under skallen er bittert.',
    smagEfter: 'Den er stærk først og bliver bedre, når isen smelter lidt. Giv den to minutter.',
    versioner: {
      iba: {
        ...iba('caipirinha'), metode: 'byg', glas: 'lavt', garniture: 'Ingen',
        ingredienser: [ml('cachaca', 60), i('lime', 1, 'stk', { navn: 'lime i små både', navnFlertal: 'lime i små både', skoenMl: 25 }), i('sukker', 4, 'tsk', { navn: 'hvidt rørsukker' })],
        noter: ['Cachaça er en brasiliansk spiritus af sukkerrør. Med vodka hedder den Caipiroska, og med rom hedder den Caipirissima.'],
        trin: [
          { tekst: 'Vask limen, og skær den i små både. Læg dem i glasset med sukkeret, og tryk let.', brug: ['lime', 'sukker'] },
          { tekst: 'Fyld glasset med knust is. Slå isterninger i et rent viskestykke, hvis du ikke har knust.' },
          { tekst: 'Hæld cachaçaen over, og rør roligt fra bunden.', brug: ['cachaca'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'lavt', garniture: 'Ingen',
        ingredienser: [i('lime', 1, 'stk', { navn: 'lime i små både', navnFlertal: 'lime i små både', skoenMl: 25 }), i('sukker', 3, 'tsk'), ml('ingefaeroel', 90, { top: true })],
        noter: ['Ingefæren giver det bid, som spiritussen ellers står for.', 'Kig på etiketten, for enkelte ginger beers har alkohol i.'],
        trin: [
          { tekst: 'Vask limen, og skær den i små både. Læg dem i glasset med sukkeret, og tryk let.', brug: ['lime', 'sukker'] },
          { tekst: 'Fyld glasset med knust is.' },
          { tekst: 'Hæld kold ginger beer over, og rør roligt fra bunden.', brug: ['ingefaeroel'] },
        ],
      },
    },
    udskiftninger: [
      { fra: 'cachaca', til: 'lys rom', tekst: 'Så hedder den Caipirissima. Samme mål.', skab: 'lys-rom' },
      { fra: 'cachaca', til: 'vodka', tekst: 'Så hedder den Caipiroska. Samme mål.', skab: 'vodka' },
    ],
    lektion: '2.1',
  },

  /* ---------- Med vodka, whiskey og bitter ---------- */
  {
    id: 'sea-breeze', navn: 'Sea Breeze', ogsaa: ['Vodka, tranebær og grape'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 2, soed: 2, bitter: 2, staerk: 2, frisk: 5 },
    kort: 'Vodka, tranebær og grape på is.',
    hvorfor: 'Tranebær er tørt, og grape er bittert. Sammen smager de voksent, og vodkaen blander sig ikke.',
    smagEfter: 'Tør og frisk. Er den for sød, var det tranebærjuicen. Skift 30 ml af den ud med danskvand.',
    versioner: {
      iba: {
        ...iba('sea-breeze'), metode: 'byg', glas: 'hoejt', garniture: 'Appelsinskal og et cocktailkirsebær',
        ingredienser: [ml('vodka', 40), ml('tranebaerjuice', 120), ml('grapejuice', 30)],
        noter: ['Grapejuice kan ændre virkningen af en del slags medicin. Tager du medicin, så spørg på apoteket først.'],
        trin: [
          { tekst: 'Fyld glasset med is, og hæld vodkaen over.', brug: ['vodka'] },
          { tekst: 'Hæld juicerne i, og rør roligt.', brug: ['tranebaerjuice', 'grapejuice'] },
          { tekst: 'Klem appelsinskallen over, og læg den i sammen med kirsebærret.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Appelsinskal',
        ingredienser: [ml('tranebaerjuice', 100), ml('grapejuice', 40), ml('danskvand', 40, { top: true })],
        noter: ['Grapejuice kan ændre virkningen af en del slags medicin. Tager du medicin, så spørg på apoteket først.'],
        trin: [
          { tekst: 'Fyld glasset med is, og hæld juicerne over.', brug: ['tranebaerjuice', 'grapejuice'] },
          { tekst: 'Top op med kold danskvand, og løft én gang fra bunden.', brug: ['danskvand'] },
          { tekst: 'Klem appelsinskallen over, og læg den i.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'vodka', til: 'gin', tekst: 'Mere krydderi. Samme mål.', skab: 'gin' }],
    pynt: ['appelsin', 'kirsebaer'], lektion: '6.1',
  },
  {
    id: 'black-russian', navn: 'Black Russian', ogsaa: ['Vodka og kaffelikør'], ekstra: true, familie: 'Old Fashioned', svaerhed: 1,
    smag: { sur: 0, soed: 3, bitter: 2, staerk: 5, frisk: 0 },
    kort: 'Vodka og kaffelikør på is.',
    hvorfor: 'Likøren står for både smag og sødme. Vodkaen gør den tør nok til, at du gider drikke den ud.',
    smagEfter: 'Kaffe, karamel og varme. Er den for stærk, så lad isen arbejde lidt.',
    versioner: {
      iba: {
        ...iba('black-russian'), metode: 'byg', glas: 'lavt', garniture: 'Ingen',
        ingredienser: [ml('vodka', 50), ml('kaffelikoer', 20)],
        trin: [
          { tekst: 'Fyld glasset med is.' },
          { tekst: 'Hæld vodka og kaffelikør over, og rør roligt rundt langs kanten.', brug: ['vodka', 'kaffelikoer'], timer: { sek: 15, navn: 'Rør' } },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'lavt', garniture: 'Ingen',
        ingredienser: [ml('espresso', 40), ml('sirup-2-1', 15), ml('vand', 20)],
        trin: [
          { tekst: 'Rør varm espresso og sirup sammen, og lad det køle lidt af.', brug: ['espresso', 'sirup-2-1'] },
          { tekst: 'Fyld glasset med is. Hæld kaffen og det kolde vand over, og rør roligt.', brug: ['vand'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'vodka', til: 'lys rom', tekst: 'Rundere og sødere. Samme mål.', skab: 'lys-rom' }],
    lektion: '1.3',
  },
  {
    id: 'white-russian', navn: 'White Russian', ogsaa: ['Vodka, kaffe og fløde'], ekstra: true, familie: 'Old Fashioned', svaerhed: 1,
    smag: { sur: 0, soed: 4, bitter: 1, staerk: 4, frisk: 0 },
    kort: 'En Black Russian med fløde. Dessert med is i.',
    hvorfor: 'Fløden dæmper både styrken og kaffens bitterhed. Den lægger sig på toppen, hvis du hælder langsomt.',
    smagEfter: 'Rund og cremet. Er den for tung, så brug halvt mælk og halvt fløde.',
    versioner: {
      skole: {
        ...skolen, metode: 'byg', glas: 'lavt', garniture: 'Ingen',
        ingredienser: [ml('vodka', 50), ml('kaffelikoer', 20), ml('floede', 30)],
        noter: ['IBA nævner den som en Black Russian med fløde på toppen, men skriver ikke, hvor meget fløde. De 30 ml er skolens bud.'],
        trin: [
          { tekst: 'Fyld glasset med is.' },
          { tekst: 'Hæld vodka og kaffelikør over, og rør roligt rundt langs kanten.', brug: ['vodka', 'kaffelikoer'], timer: { sek: 15, navn: 'Rør' } },
          { tekst: 'Hæld kold fløde langsomt over bagsiden af en ske, så den bliver på toppen. Rør først, når du drikker.', brug: ['floede'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'lavt', garniture: 'Ingen',
        ingredienser: [ml('espresso', 40), ml('sirup-2-1', 15), ml('floede', 30)],
        trin: [
          { tekst: 'Rør varm espresso og sirup sammen, og lad det køle lidt af.', brug: ['espresso', 'sirup-2-1'] },
          { tekst: 'Fyld glasset med is, og hæld kaffen over.' },
          { tekst: 'Hæld kold fløde langsomt over bagsiden af en ske, så den bliver på toppen.', brug: ['floede'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'vodka', til: 'lys rom', tekst: 'Rundere og sødere. Samme mål.', skab: 'lys-rom' }],
    varianter: [{ navn: 'Med mælk', tekst: 'Brug sødmælk i stedet for fløde. Samme mål. Den bliver lettere, og mælken blander sig med det samme.' }],
    lektion: '1.3',
  },
  {
    id: 'mint-julep', navn: 'Mint Julep', ogsaa: ['Bourbon og mynte'], ekstra: true, familie: 'Old Fashioned', svaerhed: 2,
    smag: { sur: 0, soed: 2, bitter: 1, staerk: 5, frisk: 4 },
    kort: 'Bourbon, mynte og en bunke knust is.',
    hvorfor: 'Den knuste is gør to ting på én gang. Den køler hurtigt, og den smelter, så bourbonen bliver til at tale med.',
    smagEfter: 'Kold bourbon med mynte i næsen. Er den for skarp, så vent et par minutter.',
    versioner: {
      iba: {
        ...iba('mint-julep'), metode: 'byg', glas: 'lavt', garniture: 'Myntekvist',
        ingredienser: [ml('bourbon', 60), i('mynte', 4, 'kviste'), i('sukker', 1, 'tsk', { navn: 'flormelis' }), i('vand', 2, 'tsk')],
        noter: ['IBA bruger et stålbæger, der rimer udenpå. Et lavt glas virker også.'],
        trin: [
          { tekst: 'Læg mynte, flormelis og vand i glasset, og tryk let. Bladene skal blive hele.', brug: ['mynte', 'sukker', 'vand'] },
          { tekst: 'Fyld glasset med knust is, og hæld bourbonen over.', brug: ['bourbon'] },
          { tekst: 'Rør, til glasset er iskoldt udenpå.', timer: { sek: 20, navn: 'Rør' } },
          { tekst: 'Klap en myntekvist, og sæt den, hvor næsen er.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'lavt', garniture: 'Myntekvist',
        ingredienser: [i('mynte', 4, 'kviste'), ml('sirup', 15), ml('sort-te', 90)],
        trin: [
          lavTe,
          { tekst: 'Læg mynte og sirup i glasset, og tryk let.', brug: ['mynte', 'sirup'] },
          { tekst: 'Fyld med knust is, hæld teen over, og rør, til glasset er koldt.', brug: ['sort-te'] },
          { tekst: 'Klap en myntekvist, og sæt den ved kanten.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'bourbon', til: 'rye whiskey', tekst: 'Tørrere og mere krydret. Samme mål.', skab: 'rye' }],
    lektion: '4.1',
  },
  {
    id: 'garibaldi', navn: 'Garibaldi', ogsaa: ['Campari og appelsin', 'Campari Orange'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 3, bitter: 4, staerk: 1, frisk: 4 },
    kort: 'Campari og friskpresset appelsin.',
    hvorfor: 'Appelsinen gør Campari mildere uden at gemme den væk. Pres saften selv. Med karton bliver den flad.',
    smagEfter: 'Bitter og frugtig på samme tid. Er den for bitter, så giv den 30 ml mere appelsin.',
    versioner: {
      iba: {
        ...iba('garibaldi'), metode: 'byg', glas: 'hoejt', garniture: 'Appelsinskive',
        ingredienser: [ml('campari', 45), ml('appelsinjuice', 120)],
        trin: [
          { tekst: 'Fyld glasset med is, og hæld Campari over.', brug: ['campari'] },
          { tekst: 'Pisk eller ryst appelsinsaften, så den bliver luftig. Hæld den i, og rør roligt.', brug: ['appelsinjuice'] },
          { tekst: 'Sæt appelsinskiven på kanten.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Appelsinskive',
        ingredienser: [ml('alkoholfri-bitter', 45), ml('appelsinjuice', 120)],
        noter: [NUL_NOTE],
        trin: [
          { tekst: 'Fyld glasset med is, og hæld den alkoholfri bitter over.', brug: ['alkoholfri-bitter'] },
          { tekst: 'Hæld appelsinsaften i, og rør roligt.', brug: ['appelsinjuice'] },
          { tekst: 'Sæt appelsinskiven på kanten.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'campari', til: 'Aperol', tekst: 'Mildere og sødere. Samme mål.', skab: 'aperol' }],
    lektion: '6.1',
  },

  /* ---------- Med vin og bobler ---------- */
  {
    id: 'mimosa', navn: 'Mimosa', ogsaa: ['Buck’s Fizz', "Buck's Fizz", 'Appelsin og bobler'], ekstra: true, familie: 'Spritz', svaerhed: 1,
    smag: { sur: 1, soed: 3, bitter: 0, staerk: 1, frisk: 4 },
    kort: 'Appelsin og bobler, halvt af hver.',
    hvorfor: 'Der er kun to ting i, så saften skal være friskpresset og kold. Lun saft slår boblerne ihjel.',
    smagEfter: 'Let og frugtig. Vil du have den tørrere, så giv den mere vin end saft.',
    versioner: {
      iba: {
        ...iba('mimosa'), metode: 'byg', glas: 'floejte', garniture: 'Appelsinskal',
        ingredienser: [ml('appelsinjuice', 75), ml('prosecco', 75, { top: true })],
        trin: [
          { tekst: 'Hæld den kolde appelsinsaft i glasset.', brug: ['appelsinjuice'] },
          { tekst: 'Hæld kold prosecco langsomt i, og løft én gang fra bunden.', brug: ['prosecco'] },
          { tekst: 'Klem appelsinskallen over, hvis du har lyst.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'floejte', garniture: 'Appelsinskal',
        ingredienser: [ml('appelsinjuice', 75), ml('alkoholfri-bobler', 75, { top: true })],
        noter: [NUL_NOTE],
        trin: [
          { tekst: 'Hæld den kolde appelsinsaft i glasset.', brug: ['appelsinjuice'] },
          { tekst: 'Hæld de kolde bobler langsomt i, og løft én gang fra bunden.', brug: ['alkoholfri-bobler'] },
        ],
      },
    },
    udskiftninger: [], lektion: '7.1',
  },
  {
    id: 'kir', navn: 'Kir', ogsaa: ['Hvidvin og solbær', 'Kir Royal'], ekstra: true, familie: 'Spritz', svaerhed: 1,
    smag: { sur: 2, soed: 2, bitter: 0, staerk: 1, frisk: 3 },
    kort: 'Hvidvin med et skvæt solbærlikør.',
    hvorfor: 'En meget tør hvidvin kan være hård at drikke alene. Lidt solbærlikør giver frugt og tager det værste af syren.',
    smagEfter: 'Den skal stadig smage af vin. Ligner den saftevand, så brug mindre likør.',
    versioner: {
      iba: {
        ...iba('kir'), metode: 'byg', glas: 'vin', garniture: 'Ingen',
        ingredienser: [ml('hvidvin', 90), ml('solbaerlikoer', 10)],
        noter: ['Med champagne i stedet for hvidvin hedder den Kir Royal.', 'Den serveres uden is, så vinen skal være kold.'],
        trin: [
          { tekst: 'Hæld solbærlikøren i glasset.', brug: ['solbaerlikoer'] },
          { tekst: 'Hæld den kolde hvidvin over. Den blander sig selv.', brug: ['hvidvin'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'vin', garniture: 'Ingen',
        ingredienser: [ml('druesaft', 60), ml('danskvand', 40, { top: true }), ml('hindbaersirup', 5)],
        trin: [
          { tekst: 'Hæld hindbærsirup og kold druesaft i glasset.', brug: ['hindbaersirup', 'druesaft'] },
          { tekst: 'Top op med kold danskvand.', brug: ['danskvand'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'hvidvin', til: 'prosecco', tekst: 'Så er du tæt på en Kir Royal. Samme mål.', skab: 'prosecco' }],
    lektion: '7.1',
  },
  {
    id: 'hindbaer-spritz', navn: 'Hindbær Spritz', ogsaa: ['Hindbær og bobler'], ekstra: true, familie: 'Spritz', svaerhed: 1,
    smag: { sur: 1, soed: 3, bitter: 0, staerk: 1, frisk: 5 },
    kort: 'Hindbær, mynte og bobler. Mild og uden citrus.',
    hvorfor: 'Den er bygget som en Hugo, men med hindbær i stedet for hyldeblomst. Siruppen har sødme nok, så resten skal være tørt.',
    smagEfter: 'Let og frugtig. Er den for sød, så giv den 30 ml mere danskvand.',
    versioner: {
      skole: {
        ...skolen, metode: 'byg', glas: 'vin', garniture: 'Myntekvist og hindbær',
        ingredienser: [i('mynte', 6, 'blade', { ca: true }), ml('hindbaersirup', 15), ml('prosecco', 100, { top: true }), ml('danskvand', 40, { top: true })],
        noter: ['Hindbær og prosecco har selv lidt syre. Skal den være helt mild, så vælg en rund prosecco.'],
        trin: [
          { tekst: 'Klap mynten mellem hænderne, og læg den i glasset med hindbærsirup.', brug: ['mynte', 'hindbaersirup'] },
          { tekst: 'Fyld glasset med is, og hæld kold prosecco over.', brug: ['prosecco'] },
          { tekst: 'Top op med danskvand, og løft én gang fra bunden.', brug: ['danskvand'] },
          { tekst: 'Klap en myntekvist, og sæt den ved kanten med et par hindbær.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'vin', garniture: 'Myntekvist og hindbær',
        ingredienser: [i('mynte', 6, 'blade', { ca: true }), ml('hindbaersirup', 15), ml('danskvand', 140, { top: true })],
        trin: [
          { tekst: 'Klap mynten mellem hænderne, og læg den i glasset med hindbærsirup.', brug: ['mynte', 'hindbaersirup'] },
          { tekst: 'Fyld med is, top op med kold danskvand, og løft én gang fra bunden.', brug: ['danskvand'] },
          { tekst: 'Klap en myntekvist, og sæt den ved kanten med et par hindbær.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'hindbaersirup', til: 'hyldeblomstsaft', tekst: 'Så er det en Hugo. Brug 20 ml.', skab: 'hyldeblomst' }],
    pynt: ['hindbaer'], lektion: '7.1',
  },

  /* ---------- Uden alkohol fra starten ---------- */
  {
    id: 'appelsin-ingefaer', navn: 'Appelsin & Ingefær', ogsaa: ['Appelsin og ginger beer'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 3, bitter: 0, staerk: 0, frisk: 4 },
    kort: 'Appelsin med bid. Uden alkohol.',
    hvorfor: 'Ingefæren brænder lidt i halsen, og det er det, man ellers savner, når spiritussen mangler. Appelsinen gør den rund.',
    smagEfter: 'Der skal være varme til sidst. Er der ikke det, så køb en skarpere ginger beer.',
    versioner: {
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Appelsinskive og mynte',
        ingredienser: [ml('appelsinjuice', 80), ml('ingefaeroel', 100, { top: true })],
        noter: ['Kig på etiketten, for enkelte ginger beers har alkohol i.'],
        trin: [
          { tekst: 'Fyld glasset med is, og hæld appelsinsaften over.', brug: ['appelsinjuice'] },
          { tekst: 'Hæld kold ginger beer i langs kanten, og løft én gang fra bunden.', brug: ['ingefaeroel'] },
          { tekst: 'Sæt appelsinskiven på kanten, og klap mynten.' },
        ],
      },
    },
    udskiftninger: [], pynt: ['mynte'], lektion: '6.2',
  },
];
