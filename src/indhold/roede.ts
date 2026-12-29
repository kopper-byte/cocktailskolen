import { i, ml, skolen } from './skriv';
import type { Opskrift } from './typer';

// Søde, danske highballs uden citrussaft: Kongen af Danmark, Astronaut, Rom & Cola og flere i samme stil.
// Kongen af Danmark, Astronaut, Brandbil, Isbjørn, Gin Hass, Filur, Champagnebrus, Laber Larve, Kung Fu, Cuba Dumle og Lumumba er kendte danske drinks uden en officiel opskrift. Opskrifterne på nettet er ikke enige om målene.

const BUD_NOTE = 'Der findes ingen officiel opskrift, og målene svinger fra bar til bar. Det her er skolens bud.';
/** Danske klassikere, som Madens Verden også har. Læst den 29. december 2026. Målene her er skolens egne. */
const MV = (sti: string) => `https://madensverden.dk/${sti}/`;
const EGEN_NOTE = 'Skolens egen blanding. Den er ikke smagt til endnu.';
const is = 'Fyld et højt glas med is';

export const roede: Opskrift[] = [
  {
    id: 'kongen-af-danmark', navn: 'Kongen af Danmark', ogsaa: ['Pernod og rød sodavand', 'Pernod og hindbærsodavand', 'Red Devil'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 5, bitter: 0, staerk: 2, frisk: 3 },
    kort: 'Pernod og rød sodavand. Smager som bolsjet.',
    hvorfor: 'Anis og hindbær er det samme par som i bolsjet Kongen af Danmark. Sodavanden er så sød, at Pernod ikke får lov at bestemme alt.',
    smagEfter: 'Anis først, hindbær bagefter. Fylder anisen for meget, så hæld mere sodavand i.',
    versioner: {
      skole: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('pernod', 30), ml('roed-sodavand', 120, { top: true })],
        noter: [BUD_NOTE, 'Den bliver uklar, når sodavanden rammer. Det er anisen, og sådan skal det være.'],
        trin: [
          { tekst: `${is}, og hæld Pernod over.`, brug: ['pernod'] },
          { tekst: 'Fyld op med kold, rød sodavand, og løft én gang fra bunden.', brug: ['roed-sodavand'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Stjerneanis',
        ingredienser: [i('stjerneanis', 1, 'stk'), ml('roed-sodavand', 150, { top: true })],
        noter: ['Stjerneanis giver mest duft. Den skal ikke spises.'],
        trin: [
          { tekst: `${is}, og hæld kold, rød sodavand i.`, brug: ['roed-sodavand'] },
          { tekst: 'Læg stjerneanis på toppen.', brug: ['stjerneanis'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'pernod', til: 'en anden pastis', tekst: 'Fx Ricard. Den smager lidt mere af lakrids. Samme mål.' }],
    lektion: '6.1',
  },
  {
    id: 'astronaut', navn: 'Astronaut', ogsaa: ['Vodka, grenadine og citronsodavand', 'Vodka og Sprite'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 5, bitter: 0, staerk: 2, frisk: 4 },
    kort: 'Vodka, grenadine og citronsodavand. Rød, sød og ligetil.',
    hvorfor: 'Grenadine giver farve og bær, og sodavanden giver bobler. Vodkaen siger ikke så meget, så mål den af.',
    smagEfter: 'Den skal være sød, men ikke klistret. Er den for sød, så brug 5 ml mindre grenadine.',
    versioner: {
      skole: {
        ...skolen, kilde: MV('astronaut-drink'), metode: 'byg', glas: 'hoejt', garniture: 'Citronskal',
        ingredienser: [ml('vodka', 40), ml('grenadine', 25), ml('citronsodavand', 120, { top: true })],
        noter: [BUD_NOTE, 'Mange kommer lidt lime- eller citronsaft i. Her er den uden, så den er mild.'],
        trin: [
          { tekst: `${is}, og hæld vodka og grenadine over.`, brug: ['vodka', 'grenadine'] },
          { tekst: 'Fyld op med kold citronsodavand, og løft én gang fra bunden.', brug: ['citronsodavand'] },
          { tekst: 'Læg en citronskal på toppen.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Citronskal',
        ingredienser: [ml('grenadine', 20), ml('citronsodavand', 150, { top: true })],
        trin: [
          { tekst: `${is}, og hæld grenadine over.`, brug: ['grenadine'] },
          { tekst: 'Fyld op med kold citronsodavand, og løft én gang fra bunden.', brug: ['citronsodavand'] },
          { tekst: 'Læg en citronskal på toppen.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'grenadine', til: 'hindbærsirup', tekst: 'Mere bær. Samme mål.', skab: 'hindbaersirup' }],
    varianter: [{ navn: 'Med lime', tekst: 'Kom 10 ml limesaft i sammen med vodkaen. Så bliver den friskere, men også mere syrlig.' }],
    pynt: ['citron'], lektion: '6.1',
  },
  {
    id: 'rom-cola', navn: 'Rom & Cola', ogsaa: ['Rom og cola', 'Rum and coke'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 5, bitter: 1, staerk: 2, frisk: 3 },
    kort: 'To ting og is. En Cuba Libre uden lime.',
    hvorfor: 'Lagret rom smager af vanilje og karamel, og det gør cola også. Derfor går de sammen uden hjælp.',
    smagEfter: 'Du skal kunne smage rommen. Kan du ikke det, så brug mindre cola.',
    versioner: {
      skole: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Appelsinskal',
        ingredienser: [ml('lagret-rom', 40), ml('cola', 120, { top: true })],
        noter: ['Vil du have den med lime, hedder den Cuba Libre. Den har sin egen opskrift.'],
        trin: [
          { tekst: `${is}, og hæld rommen over.`, brug: ['lagret-rom'] },
          { tekst: 'Fyld op med kold cola, og løft én gang fra bunden.', brug: ['cola'] },
          { tekst: 'Læg en appelsinskal på toppen.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Appelsinskal',
        ingredienser: [ml('cola', 180, { top: true })],
        noter: ['Det er cola. Is til kanten og en appelsinskal gør mere, end man tror.'],
        trin: [
          { tekst: `${is}, og fyld op med kold cola.`, brug: ['cola'] },
          { tekst: 'Læg en appelsinskal på toppen.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'lagret-rom', til: 'lys rom', tekst: 'Lettere og mindre karamel. Samme mål.', skab: 'lys-rom' }],
    pynt: ['appelsin'], lektion: '6.1',
  },
  {
    id: 'rom-hindbaer', navn: 'Rom & Hindbær', ogsaa: ['Rom og rød sodavand'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 5, bitter: 0, staerk: 2, frisk: 4 },
    kort: 'Lys rom, mynte og rød sodavand.',
    hvorfor: 'Mynten holder den røde sodavand frisk, så den ikke kun er sød. Lys rom lægger sig bagved.',
    smagEfter: 'Mynte i næsen og hindbær i munden. Er den for sød, så byt lidt af sodavanden ud med danskvand.',
    versioner: {
      skole: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Myntekvist',
        ingredienser: [i('mynte', 6, 'blade'), ml('lys-rom', 40), ml('roed-sodavand', 120, { top: true })],
        noter: ['Skolens egen drink. Den er ikke smagt til endnu.'],
        trin: [
          { tekst: 'Klap mynten mellem hænderne, og læg den i et højt glas.', brug: ['mynte'] },
          { tekst: 'Fyld glasset med is, og hæld rommen over.', brug: ['lys-rom'] },
          { tekst: 'Fyld op med kold, rød sodavand, og løft én gang fra bunden.', brug: ['roed-sodavand'] },
          { tekst: 'Sæt en myntekvist i.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Myntekvist',
        ingredienser: [i('mynte', 6, 'blade'), ml('roed-sodavand', 150, { top: true })],
        trin: [
          { tekst: 'Klap mynten mellem hænderne, og læg den i et højt glas.', brug: ['mynte'] },
          { tekst: 'Fyld glasset med is, og hæld kold, rød sodavand i.', brug: ['roed-sodavand'] },
          { tekst: 'Sæt en myntekvist i.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'lys-rom', til: 'vodka', tekst: 'Mere neutral. Samme mål.', skab: 'vodka' }],
    pynt: ['mynte'], lektion: '6.1',
  },
  {
    id: 'brandbil', navn: 'Brandbil', ogsaa: ['Jägermeister og rød sodavand'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 5, bitter: 1, staerk: 2, frisk: 3 },
    kort: 'Jägermeister og rød sodavand. Kører stærkt.',
    hvorfor: 'Urterne i Jägermeister smager lidt af anis og lakrids. Den røde sodavand tager det bitre og giver bær.',
    smagEfter: 'Sød først, urter bagefter. Er den for skarp, så hæld mere sodavand i.',
    versioner: {
      skole: {
        ...skolen, kilde: MV('brandbil-drink'), metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('jaegermeister', 30), ml('roed-sodavand', 120, { top: true })],
        noter: [BUD_NOTE, 'Nogle kommer også vodka i. Det gør den stærkere, ikke bedre.'],
        trin: [
          { tekst: `${is}, og hæld Jägermeister over.`, brug: ['jaegermeister'] },
          { tekst: 'Fyld op med kold rød sodavand, og løft én gang fra bunden.', brug: ['roed-sodavand'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('sort-te', 40), ml('roed-sodavand', 120, { top: true })],
        noter: ['Kold te giver lidt bid i stedet for urterne.'],
        trin: [
          { tekst: `${is}, og hæld kold te over.`, brug: ['sort-te'] },
          { tekst: 'Fyld op med kold rød sodavand, og løft én gang fra bunden.', brug: ['roed-sodavand'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'jaegermeister', til: 'Pernod', tekst: 'Så er det en Kongen af Danmark. Samme mål.', skab: 'pernod' }],
    lektion: '6.1',
  },
  {
    id: 'isbjoern', navn: 'Isbjørn', ogsaa: ['Vodka, blå curaçao og citronsodavand'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 5, bitter: 0, staerk: 2, frisk: 4 },
    kort: 'Blå, sød og kold. Smager af appelsin.',
    hvorfor: 'Blå curaçao er appelsinlikør med farve i. Citronsodavanden er sød nok til at bære vodkaen.',
    smagEfter: 'Den skal smage af appelsin og sodavand. Er den for sød, så brug 5 ml mindre likør.',
    versioner: {
      skole: {
        ...skolen, kilde: MV('isbjoern'), metode: 'byg', glas: 'hoejt', garniture: 'Citronskal',
        ingredienser: [ml('vodka', 30), ml('blaa-curacao', 20), ml('citronsodavand', 120, { top: true })],
        noter: [BUD_NOTE],
        trin: [
          { tekst: `${is}, og hæld vodka og blå curaçao over.`, brug: ['vodka', 'blaa-curacao'] },
          { tekst: 'Fyld op med kold citronsodavand, og løft én gang fra bunden.', brug: ['citronsodavand'] },
          { tekst: 'Læg en citronskal på toppen.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Citronskal',
        ingredienser: [ml('appelsinjuice', 30), ml('citronsodavand', 130, { top: true })],
        noter: ['Uden likøren er den ikke blå. Appelsinen er til gengæld ægte, men den giver lidt syre.'],
        trin: [
          { tekst: `${is}, og hæld appelsinjuice over.`, brug: ['appelsinjuice'] },
          { tekst: 'Fyld op med kold citronsodavand, og løft én gang fra bunden.', brug: ['citronsodavand'] },
          { tekst: 'Læg en citronskal på toppen.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'blaa-curacao', til: 'triple sec', tekst: 'Samme smag af appelsin, men ingen farve. Samme mål.', skab: 'triple-sec' }],
    pynt: ['citron'], lektion: '6.1',
  },
  {
    id: 'mild-gin-hass', navn: 'Mild Gin Hass', ogsaa: ['Gin Hass', 'Gin, mango og citronsodavand'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 5, bitter: 0, staerk: 2, frisk: 4 },
    kort: 'Gin, mango og citronsodavand. Uden lime.',
    hvorfor: 'Mango er rund og sød, og sodavanden holder den let. Ginens enebær gør, at den ikke kun smager af frugt.',
    smagEfter: 'Mango først, gin til sidst. Er den for sød, så brug 5 ml mindre sirup.',
    versioner: {
      skole: {
        ...skolen, kilde: MV('gin-hass'), metode: 'byg', glas: 'hoejt', garniture: 'Citronskal',
        ingredienser: [ml('gin', 40), ml('mangosirup', 20), ml('citronsodavand', 120, { top: true })],
        noter: [BUD_NOTE, 'Den almindelige Gin Hass har limesaft i. Her er den uden, så den er mild.'],
        trin: [
          { tekst: `${is}, og hæld gin og mangosirup over.`, brug: ['gin', 'mangosirup'] },
          { tekst: 'Fyld op med kold citronsodavand, og løft én gang fra bunden.', brug: ['citronsodavand'] },
          { tekst: 'Læg en citronskal på toppen.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Citronskal',
        ingredienser: [ml('mangosirup', 20), ml('citronsodavand', 150, { top: true })],
        trin: [
          { tekst: `${is}, og hæld mangosirup over.`, brug: ['mangosirup'] },
          { tekst: 'Fyld op med kold citronsodavand, og løft én gang fra bunden.', brug: ['citronsodavand'] },
          { tekst: 'Læg en citronskal på toppen.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'gin', til: 'vodka', tekst: 'Mildere og mere mango. Samme mål.', skab: 'vodka' }],
    varianter: [{ navn: 'Med lime', tekst: 'Kom 15 ml limesaft i sammen med ginen. Så er det en almindelig Gin Hass, og den er mere syrlig.' }],
    pynt: ['citron'], lektion: '6.1',
  },
  {
    id: 'vanilje-cola', navn: 'Vanilje & Cola', ogsaa: ['Vaniljevodka og cola'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 5, bitter: 1, staerk: 2, frisk: 2 },
    kort: 'Vaniljevodka og cola. Dessert med is i.',
    hvorfor: 'Cola smager i forvejen lidt af vanilje og karamel. Vodkaen skruer bare op for det.',
    smagEfter: 'Rund og sød. Er den for tung, så giv den mere is.',
    versioner: {
      skole: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('vaniljevodka', 40), ml('cola', 120, { top: true })],
        noter: [EGEN_NOTE],
        trin: [
          { tekst: `${is}, og hæld vaniljevodka over.`, brug: ['vaniljevodka'] },
          { tekst: 'Fyld op med kold cola, og løft én gang fra bunden.', brug: ['cola'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('hyldeblomst', 20), ml('cola', 150, { top: true })],
        noter: ['Hyldeblomst giver den duft, vaniljen ellers gav.'],
        trin: [
          { tekst: `${is}, og hæld hyldeblomstsaft over.`, brug: ['hyldeblomst'] },
          { tekst: 'Fyld op med kold cola, og løft én gang fra bunden.', brug: ['cola'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'vaniljevodka', til: 'lagret rom', tekst: 'Så er det en Rom & Cola. Samme mål.', skab: 'lagret-rom' }],
    lektion: '6.1',
  },
  {
    id: 'pernod-citron', navn: 'Pernod & Citronsodavand', ogsaa: ['Pernod og Sprite'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 4, bitter: 0, staerk: 2, frisk: 4 },
    kort: 'Kongen af Danmark i en lysere frakke.',
    hvorfor: 'Anis er kraftig, og citronsodavand er let og sød. Sammen bliver det mere friskt end med den røde.',
    smagEfter: 'Anis i næsen og sødme bagefter. Fylder anisen for meget, så hæld mere sodavand i.',
    versioner: {
      skole: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Citronskal',
        ingredienser: [ml('pernod', 30), ml('citronsodavand', 130, { top: true })],
        noter: [EGEN_NOTE, 'Den bliver uklar, når sodavanden rammer. Det er anisen, og sådan skal det være.'],
        trin: [
          { tekst: `${is}, og hæld Pernod over.`, brug: ['pernod'] },
          { tekst: 'Fyld op med kold citronsodavand, og løft én gang fra bunden.', brug: ['citronsodavand'] },
          { tekst: 'Læg en citronskal på toppen.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Citronskal',
        ingredienser: [ml('hyldeblomst', 20), ml('citronsodavand', 140, { top: true })],
        noter: ['Uden anis. Hyldeblomst giver duften i stedet.'],
        trin: [
          { tekst: `${is}, og hæld hyldeblomstsaft over.`, brug: ['hyldeblomst'] },
          { tekst: 'Fyld op med kold citronsodavand, og løft én gang fra bunden.', brug: ['citronsodavand'] },
          { tekst: 'Læg en citronskal på toppen.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'pernod', til: 'en anden pastis', tekst: 'Fx Ricard. Samme mål.' }],
    pynt: ['citron'], lektion: '6.1',
  },
  {
    id: 'limoncello-hindbaer', navn: 'Limoncello & Hindbær', ogsaa: ['Limoncello og rød sodavand'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 5, bitter: 0, staerk: 2, frisk: 4 },
    kort: 'Limoncello og rød sodavand.',
    hvorfor: 'Limoncello smager af citronskal og ikke af saft. Derfor bliver den frisk uden at blive syrlig.',
    smagEfter: 'Citron i næsen og hindbær i munden. Er den for sød, så byt lidt af sodavanden ud med danskvand.',
    versioner: {
      skole: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Citronskal',
        ingredienser: [ml('limoncello', 40), ml('roed-sodavand', 120, { top: true })],
        noter: [EGEN_NOTE],
        trin: [
          { tekst: `${is}, og hæld limoncello over.`, brug: ['limoncello'] },
          { tekst: 'Fyld op med kold rød sodavand, og løft én gang fra bunden.', brug: ['roed-sodavand'] },
          { tekst: 'Læg en citronskal på toppen.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Citronskal',
        ingredienser: [ml('citronsodavand', 80), ml('roed-sodavand', 80, { top: true })],
        trin: [
          { tekst: `${is}, og hæld citronsodavand over.`, brug: ['citronsodavand'] },
          { tekst: 'Fyld op med kold rød sodavand, og løft én gang fra bunden.', brug: ['roed-sodavand'] },
          { tekst: 'Læg en citronskal på toppen.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'limoncello', til: 'vodka', tekst: 'Mindre sød og uden citron. Brug 30 ml.', skab: 'vodka' }],
    pynt: ['citron'], lektion: '6.1',
  },
  {
    id: 'fersken-hindbaer', navn: 'Fersken & Hindbær', ogsaa: ['Ferskenlikør og rød sodavand'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 5, bitter: 0, staerk: 1, frisk: 3 },
    kort: 'Ferskenlikør og rød sodavand. Let i procenter.',
    hvorfor: 'Fersken og hindbær er gamle venner fra desserten. Likøren er svag, så drinken er let.',
    smagEfter: 'Den skal smage af frugt og ikke af spiritus. Er den for sød, så giv den mere is.',
    versioner: {
      skole: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('ferskenlikoer', 50), ml('roed-sodavand', 120, { top: true })],
        noter: [EGEN_NOTE],
        trin: [
          { tekst: `${is}, og hæld ferskenlikør over.`, brug: ['ferskenlikoer'] },
          { tekst: 'Fyld op med kold rød sodavand, og løft én gang fra bunden.', brug: ['roed-sodavand'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('ferskenjuice', 60), ml('roed-sodavand', 100, { top: true })],
        trin: [
          { tekst: `${is}, og hæld ferskenjuice over.`, brug: ['ferskenjuice'] },
          { tekst: 'Fyld op med kold rød sodavand, og løft én gang fra bunden.', brug: ['roed-sodavand'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'ferskenlikoer', til: 'hindbærlikør', tekst: 'Mere bær og mindre fersken. Samme mål.', skab: 'hindbaerlikoer' }],
    lektion: '6.1',
  },
  {
    id: 'mild-filur', navn: 'Mild Filur', ogsaa: ['Filur', 'Vodka, appelsin og rød sodavand'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 5, bitter: 0, staerk: 2, frisk: 4 },
    kort: 'Gul forneden og rød foroven. Opkaldt efter isen.',
    hvorfor: 'Appelsinsodavand smager af appelsin uden at være syrlig. Den røde sodavand gør resten.',
    smagEfter: 'Appelsin og hindbær, som isen. Er den for sød, så giv den mere is.',
    versioner: {
      skole: {
        ...skolen, kilde: MV('filur'), metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('vodka', 30), ml('appelsinsodavand', 70), ml('roed-sodavand', 70, { top: true })],
        noter: [BUD_NOTE, 'Den almindelige Filur har appelsinsaft i. Her er det sodavand, så den er mild.'],
        trin: [
          { tekst: `${is}, og hæld vodka og kold appelsinsodavand over.`, brug: ['vodka', 'appelsinsodavand'] },
          { tekst: 'Hæld kold, rød sodavand meget langsomt i, så den røde farve bliver øverst.', brug: ['roed-sodavand'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('appelsinsodavand', 90), ml('roed-sodavand', 90, { top: true })],
        trin: [
          { tekst: `${is}, og hæld kold appelsinsodavand over.`, brug: ['appelsinsodavand'] },
          { tekst: 'Hæld kold, rød sodavand meget langsomt i, så den røde farve bliver øverst.', brug: ['roed-sodavand'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'vodka', til: 'lys rom', tekst: 'Rundere. Samme mål.', skab: 'lys-rom' }],
    varianter: [{ navn: 'Den almindelige Filur', tekst: 'Brug 60 ml appelsinsaft i stedet for appelsinsodavanden. Den er friskere, men også mere syrlig.' }],
    lektion: '6.1',
  },
  {
    id: 'champagnebrus', navn: 'Champagnebrus', ogsaa: ['Karamelvodka og citronsodavand', 'Cuba Caramel'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 5, bitter: 0, staerk: 1, frisk: 4 },
    kort: 'Karamelvodka og citronsodavand. Smager som isen.',
    hvorfor: 'Karamel og citronsodavand lyder forkert og smager som en ispind. Der er ingen champagne i.',
    smagEfter: 'Karamel først, citron bagefter. Er den for sød, så brug 10 ml mindre vodka.',
    versioner: {
      skole: {
        ...skolen, kilde: MV('champagnebrus-drink'), metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('karamelvodka', 30), ml('citronsodavand', 130, { top: true })],
        noter: [BUD_NOTE, 'Mange kommer lidt sød limesirup og grøn farve i. Her er den uden, så den er mild, men ikke grøn.'],
        trin: [
          { tekst: `${is}, og hæld karamelvodka over.`, brug: ['karamelvodka'] },
          { tekst: 'Fyld op med kold citronsodavand, og løft én gang fra bunden.', brug: ['citronsodavand'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('ferskenjuice', 30), ml('citronsodavand', 130, { top: true })],
        noter: ['Karamellen sidder i vodkaen. Fersken giver sødmen i stedet.'],
        trin: [
          { tekst: `${is}, og hæld ferskenjuice over.`, brug: ['ferskenjuice'] },
          { tekst: 'Fyld op med kold citronsodavand, og løft én gang fra bunden.', brug: ['citronsodavand'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'karamelvodka', til: 'vaniljevodka', tekst: 'Vanilje i stedet for karamel. Samme mål.', skab: 'vaniljevodka' }],
    lektion: '6.1',
  },
  {
    id: 'laber-larve', navn: 'Laber Larve', ogsaa: ['Karamelvodka, abrikos og cola'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 1, soed: 5, bitter: 1, staerk: 1, frisk: 2 },
    kort: 'Karamelvodka, abrikos og cola. Smager af slik.',
    hvorfor: 'Abrikos og karamel er begge runde, og cola binder dem sammen. Det er slik i flydende form.',
    smagEfter: 'Abrikos i næsen og cola bagefter. Er den for sød, så brug 5 ml mindre sirup.',
    versioner: {
      skole: {
        ...skolen, kilde: MV('laber-larve'), metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('karamelvodka', 30), ml('abrikossirup', 15), ml('cola', 120, { top: true })],
        noter: [BUD_NOTE],
        trin: [
          { tekst: `${is}, og hæld karamelvodka og abrikossirup over.`, brug: ['karamelvodka', 'abrikossirup'] },
          { tekst: 'Fyld op med kold cola, og løft én gang fra bunden.', brug: ['cola'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('abrikossirup', 20), ml('cola', 150, { top: true })],
        trin: [
          { tekst: `${is}, og hæld abrikossirup over.`, brug: ['abrikossirup'] },
          { tekst: 'Fyld op med kold cola, og løft én gang fra bunden.', brug: ['cola'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'karamelvodka', til: 'vaniljevodka', tekst: 'Lidt mindre slik og lidt mere vanilje. Samme mål.', skab: 'vaniljevodka' }],
    lektion: '6.1',
  },
  {
    id: 'kung-fu', navn: 'Kung Fu', ogsaa: ['Jägermeister, Pisang Ambon og cola'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 0, soed: 5, bitter: 1, staerk: 2, frisk: 2 },
    kort: 'Jägermeister, bananlikør og cola. Også en is.',
    hvorfor: 'Urter og banan burde ikke kunne sammen. Cola er det eneste, der kan mægle.',
    smagEfter: 'Lakrids og banan. Fylder urterne for meget, så hæld mere cola i.',
    versioner: {
      skole: {
        ...skolen, kilde: MV('kung-fu-drink'), metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('jaegermeister', 20), ml('pisang-ambon', 20), ml('cola', 100, { top: true })],
        noter: [BUD_NOTE],
        trin: [
          { tekst: `${is}, og hæld Jägermeister og Pisang Ambon over.`, brug: ['jaegermeister', 'pisang-ambon'] },
          { tekst: 'Fyld op med kold cola, og løft én gang fra bunden.', brug: ['cola'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('sort-te', 40), ml('cola', 130, { top: true })],
        noter: ['Kold te giver lidt bid. Bananen må du tænke dig til.'],
        trin: [
          { tekst: `${is}, og hæld kold te over.`, brug: ['sort-te'] },
          { tekst: 'Fyld op med kold cola, og løft én gang fra bunden.', brug: ['cola'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'jaegermeister', til: 'lagret rom', tekst: 'Mildere og uden urter. Samme mål.', skab: 'lagret-rom' }],
    lektion: '6.1',
  },
  {
    id: 'cuba-dumle', navn: 'Cuba Dumle', ogsaa: ['Karamelvodka og kakaomælk'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 0, soed: 5, bitter: 0, staerk: 1, frisk: 1 },
    kort: 'Karamelvodka og kakaomælk. En karamel i et glas.',
    hvorfor: 'Karamel, kakao og mælk er opskriften på en Dumle. Vodkaen gemmer sig godt, så mål den af.',
    smagEfter: 'Blød og sød. Er den for tung, så giv den mere is.',
    versioner: {
      skole: {
        ...skolen, kilde: MV('cuba-dumle'), metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('karamelvodka', 30), ml('kakaomaelk', 120, { top: true })],
        noter: [BUD_NOTE, 'Madens Verden river lidt mørk chokolade over.'],
        trin: [
          { tekst: `${is}, og hæld karamelvodka over.`, brug: ['karamelvodka'] },
          { tekst: 'Fyld op med kold kakaomælk, og rør en enkelt gang.', brug: ['kakaomaelk'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('floede', 20), ml('kakaomaelk', 140, { top: true })],
        trin: [
          { tekst: `${is}, og hæld kold fløde over.`, brug: ['floede'] },
          { tekst: 'Fyld op med kold kakaomælk, og rør en enkelt gang.', brug: ['kakaomaelk'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'karamelvodka', til: 'irsk flødelikør', tekst: 'Endnu blødere. Samme mål.', skab: 'irsk-floedelikoer' }],
    lektion: '6.1',
  },
  {
    id: 'lumumba', navn: 'Lumumba', ogsaa: ['Rom og kakao', 'Død tante'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 0, soed: 4, bitter: 1, staerk: 2, frisk: 1 },
    kort: 'Rom og kold kakaomælk.',
    hvorfor: 'Lagret rom smager af vanilje og karamel, og det er lige det, kakao mangler.',
    smagEfter: 'Du skal kunne smage rommen bag kakaoen. Kan du ikke det, så brug 10 ml mere.',
    versioner: {
      skole: {
        ...skolen, kilde: MV('lumumba'), metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('lagret-rom', 40), ml('kakaomaelk', 150, { top: true })],
        noter: [BUD_NOTE, 'I Sønderjylland og ved Vestkysten kaldes den også død tante.'],
        trin: [
          { tekst: `${is}, og hæld rommen over.`, brug: ['lagret-rom'] },
          { tekst: 'Fyld op med kold kakaomælk, og rør en enkelt gang.', brug: ['kakaomaelk'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('espresso', 30), ml('kakaomaelk', 150, { top: true })],
        noter: ['Kaffe giver den dybde, rommen ellers gav.'],
        trin: [
          { tekst: `${is}, og hæld kold espresso over.`, brug: ['espresso'] },
          { tekst: 'Fyld op med kold kakaomælk, og rør en enkelt gang.', brug: ['kakaomaelk'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'lagret-rom', til: 'mørk rom', tekst: 'Tungere og mere melasse. Samme mål.', skab: 'moerk-rom' }],
    varianter: [{ navn: 'Varm', tekst: 'Varm kakaoen, uden at den koger, og hæld den over rommen i et krus uden is. Læg let pisket fløde på toppen.' }],
    lektion: '6.1',
  },
];
