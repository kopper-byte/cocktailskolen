import { i, ml, skolen } from './skriv';
import type { Opskrift } from './typer';

// Drinks fra en bars tavle, fotograferet i december 2026. Tavlen giver ingredienserne, men ingen mål.
// Resten af tavlen (Espresso Martini, White Russian, Gin & Tonic, Irish Coffee og Dark 'n' Stormy) var i appen i forvejen.

const TAVLE_NOTE = 'Ingredienserne er fra en bars tavle. Den skriver ikke mål, så målene er skolens bud og ikke smagt til.';
const IS_NOTE = 'Tavlen skriver "Vild is". Vi går ud fra, at det er en frugtis. En ispind eller en kugle sorbet kan begge bruges.';

export const tavlen: Opskrift[] = [
  {
    id: 'wild-wild-west', navn: 'Wild Wild West', ogsaa: ['Vodka, ribs og jordbær', 'Vildbrus Ribs'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 3, soed: 4, bitter: 0, staerk: 2, frisk: 5 },
    kort: 'Vodka, ribs og en jordbæris, der også er isterning.',
    hvorfor: 'Ribs er syrlige, og isen er sød. Mens den smelter, bliver drinken rundere for hver tår. Vodkaen blander sig ikke i det.',
    smagEfter: 'Syrlig først og sødere til sidst. Er den for sur, så rør lidt i isen.',
    versioner: {
      skole: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('vodka', 40), ml('ribsbrus', 150, { top: true }), i('jordbaeris', 1, 'stk', { skoenMl: 40 })],
        noter: [TAVLE_NOTE, 'Tavlen bruger Vildbrus Ribs.', IS_NOTE],
        trin: [
          { tekst: 'Læg et par isterninger i et højt glas, og hæld vodkaen over.', brug: ['vodka'] },
          { tekst: 'Hæld kold ribssodavand langsomt i, og løft én gang fra bunden.', brug: ['ribsbrus'] },
          { tekst: 'Sæt jordbærisen i til sidst. Den skummer lidt op, så lad der være plads.', brug: ['jordbaeris'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Ingen',
        ingredienser: [ml('ribsbrus', 180, { top: true }), i('jordbaeris', 1, 'stk', { skoenMl: 40 })],
        trin: [
          { tekst: 'Læg et par isterninger i et højt glas, og hæld kold ribssodavand i.', brug: ['ribsbrus'] },
          { tekst: 'Sæt jordbærisen i til sidst.', brug: ['jordbaeris'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'vodka', til: 'gin', tekst: 'Mere krydderi. Samme mål.', skab: 'gin' }],
    lektion: '6.1',
  },
  {
    id: 'havtorn', navn: 'Havtorn', ogsaa: ['Gin og havtorn', 'Vildbrus Havtorn'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 4, soed: 3, bitter: 1, staerk: 2, frisk: 5 },
    kort: 'Gin og havtorn. Smager af strand, også i januar.',
    hvorfor: 'Havtorn er så syrlig, at der ikke skal citrus i. Isen giver sødmen, og ginens enebær passer til det vilde bær.',
    smagEfter: 'Skarp, frugtig og kold. Er den for sur, så lad isen smelte lidt mere.',
    versioner: {
      skole: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Tørrede appelsinskiver og tørret havtorn',
        ingredienser: [ml('gin', 40), ml('havtornbrus', 150, { top: true }), i('havtornis', 1, 'stk', { skoenMl: 40 })],
        noter: [TAVLE_NOTE, 'Tavlen bruger Vildbrus Havtorn.', IS_NOTE],
        trin: [
          { tekst: 'Læg et par isterninger i et højt glas, og hæld ginen over.', brug: ['gin'] },
          { tekst: 'Hæld kold havtornsodavand langsomt i, og løft én gang fra bunden.', brug: ['havtornbrus'] },
          { tekst: 'Sæt havtornisen i til sidst. Den skummer lidt op, så lad der være plads.', brug: ['havtornis'] },
          { tekst: 'Pynt med tørret appelsin og tørret havtorn.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Tørrede appelsinskiver og tørret havtorn',
        ingredienser: [ml('havtornbrus', 180, { top: true }), i('havtornis', 1, 'stk', { skoenMl: 40 })],
        trin: [
          { tekst: 'Læg et par isterninger i et højt glas, og hæld kold havtornsodavand i.', brug: ['havtornbrus'] },
          { tekst: 'Sæt havtornisen i til sidst.', brug: ['havtornis'] },
          { tekst: 'Pynt med tørret appelsin og tørret havtorn.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'gin', til: 'vodka', tekst: 'Mildere. Så er det kun bærret, du smager.', skab: 'vodka' }],
    pynt: ['toerret-appelsin', 'toerret-havtorn'], lektion: '6.1',
  },
];
