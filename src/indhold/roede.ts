import { i, ml, skolen } from './skriv';
import type { Opskrift } from './typer';

// Søde, danske highballs uden citrussaft: Kongen af Danmark, Astronaut, Rom & Cola og en i samme stil.
// De to første er kendte danske drinks uden en officiel opskrift. Opskrifterne på nettet er ikke enige om målene.

const BUD_NOTE = 'Der findes ingen officiel opskrift, og målene svinger fra bar til bar. Det her er skolens bud.';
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
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Citronskal',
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
];
