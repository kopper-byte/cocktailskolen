import { BITTERS_NOTE, ENEBAER_NOTE, NUL_NOTE, i, iba, koelGlas, lavTe, ml, roer, ryst, siOp, skolen } from './skriv';
import type { Opskrift } from './typer';

// Drinks uden for de 13 kernedrinks. IBA-udgaverne er kontrolleret mod iba-world.com den 24. december 2026.
// Facit til målene står i tests/flere.test.ts.

const GINGER_NOTE = 'Ginger beer er en stærk ingefærsodavand. Den er skarpere end ginger ale. Kig på etiketten, for enkelte har alkohol i.';
const KOKOS_NOTE = 'Kokoscreme til drinks er tyk og sød. Det er ikke det samme som kokosmælk, som er usødet.';
const MANDEL_NOTE = 'Mandelsirup kaldes også orgeat. Den er lavet på mandler, så spørg gæsterne om nøddeallergi.';

export const flere: Opskrift[] = [
  /* ---------- Kendte klassikere ---------- */
  {
    id: 'moscow-mule', navn: 'Moscow Mule', ogsaa: ['Mule', 'Vodka og ginger beer'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 2, soed: 3, bitter: 0, staerk: 2, frisk: 5 },
    kort: 'Vodka, lime og ingefær med bid.',
    hvorfor: 'Vodkaen smager ikke af ret meget, og det er meningen. Ingefæren gør arbejdet. Limen skærer gennem sukkeret i sodavanden.',
    smagEfter: 'Ingefæren skal brænde lidt bag i halsen. Er den bare sød, så giv den 5 ml mere lime.',
    versioner: {
      iba: {
        ...iba('moscow-mule'), metode: 'byg', glas: 'lavt', garniture: 'Limeskive',
        ingredienser: [ml('vodka', 45), ml('ingefaeroel', 120, { top: true }), ml('lime', 10)],
        noter: [GINGER_NOTE, 'Har du et kobberkrus, så brug det. Drinken smager ens i et almindeligt glas.'],
        trin: [
          { tekst: 'Fyld glasset med is, og hæld vodkaen over.', brug: ['vodka'] },
          { tekst: 'Hæld kold ginger beer i langs kanten.', brug: ['ingefaeroel'] },
          { tekst: 'Hæld limesaften i, og rør én rolig omgang.', brug: ['lime'] },
          { tekst: 'Læg limeskiven i.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'lavt', garniture: 'Limeskive og en myntekvist',
        ingredienser: [ml('lime', 15), ml('ingefaeroel', 150, { top: true })],
        noter: [GINGER_NOTE],
        trin: [
          { tekst: 'Fyld glasset med is, og hæld limesaften over.', brug: ['lime'] },
          { tekst: 'Hæld kold ginger beer i langs kanten, og rør én rolig omgang.', brug: ['ingefaeroel'] },
          { tekst: 'Læg limeskiven i. Klap mynten, og sæt den ved siden af.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'vodka', til: 'gin', tekst: 'Mere krydderi. Samme mål.', skab: 'gin' }],
    pynt: ['lime'], lektion: '6.1',
  },
  {
    id: 'cosmopolitan', navn: 'Cosmopolitan', ogsaa: ['Cosmo'], ekstra: true, familie: 'Sour', svaerhed: 2,
    smag: { sur: 3, soed: 3, bitter: 0, staerk: 3, frisk: 4 },
    kort: 'En vodkasour med tranebær og pæn farve.',
    hvorfor: 'Triple sec giver sødmen, og lime giver syren. Tranebærret er mest farve og lidt tørhed. Hælder du mere i, får du saftevand med vodka.',
    smagEfter: 'Den skal være sprød og kun lige sød. Er den for skarp, så giv den 5 ml mere triple sec.',
    versioner: {
      iba: {
        ...iba('cosmopolitan'), metode: 'ryst', glas: 'coupe', garniture: 'Citronskal',
        ingredienser: [ml('vodka', 40, { navn: 'citronvodka' }), ml('triple-sec', 15), ml('lime', 15), ml('tranebaerjuice', 30)],
        noter: ['IBA bruger citronvodka og Cointreau. Med almindelig vodka klemmer du bare lidt mere citronskal over.'],
        trin: [
          koelGlas,
          { tekst: 'Mål det hele op i shakeren.', brug: ['vodka', 'triple-sec', 'lime', 'tranebaerjuice'] },
          ryst(), siOp,
          { tekst: 'Klem citronskallen over glasset, og læg den i.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'coupe', garniture: 'Appelsinskal',
        ingredienser: [ml('tranebaerjuice', 60), ml('lime', 15), ml('sirup', 15), ml('sort-te', 20)],
        noter: ['Er tranebærjuicen sødet, så begynd med 5 ml sirup.'],
        trin: [
          lavTe,
          { tekst: 'Mål det hele op i shakeren.', brug: ['tranebaerjuice', 'lime', 'sirup', 'sort-te'] },
          ryst(), siOp,
          { tekst: 'Klem appelsinskallen over glasset, og læg den i.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'vodka', til: 'gin', tekst: 'Mere urter og mindre glat. Samme mål.', skab: 'gin' }],
    pynt: ['citron'], lektion: '2.1',
  },
  {
    id: 'pina-colada', navn: 'Piña Colada', ogsaa: ['Pina Colada'], ekstra: true, familie: 'Sour', svaerhed: 2,
    smag: { sur: 1, soed: 4, bitter: 0, staerk: 2, frisk: 3 },
    kort: 'Rom, ananas og kokos. Ferie uden kuffert.',
    hvorfor: 'Ananassen giver både sødme og en blid syre, og kokoscremen gør den rund og tyk. Der er ingen citrussaft i, så den er mildere end andre sours.',
    smagEfter: 'Den skal være cremet, men ikke tung. Klistrer den, så giv den 20 ml mere ananas.',
    versioner: {
      skole: {
        kilde: 'https://iba-world.com/iba-cocktail/pina-colada/', verificeret: false, metode: 'ryst', glas: 'hoejt', garniture: 'Ananas og et cocktailkirsebær',
        ingredienser: [ml('lys-rom', 50), ml('kokoscreme', 30), ml('ananasjuice', 50)],
        noter: ['Målene er de samme som hos IBA. IBA blender den med is. Vi ryster den, så du kan nøjes med en shaker.', 'Vil du blende, så brug en stor håndfuld is, og kør, til den er glat.', KOKOS_NOTE],
        trin: [
          { tekst: 'Ryst dåsen med kokoscreme, eller rør den glat. Den skiller, når den står.' },
          { tekst: 'Mål det hele op i shakeren.', brug: ['lys-rom', 'kokoscreme', 'ananasjuice'] },
          { ...ryst(15), tekst: 'Fyld shakeren med is, luk den, og ryst hårdt. Kokoscremen skal blandes helt ud.' },
          { tekst: 'Fyld glasset med frisk is, og si drinken over.' },
          { tekst: 'Sæt ananas og kirsebær på kanten.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'hoejt', garniture: 'Ananas',
        ingredienser: [ml('ananasjuice', 100), ml('kokoscreme', 30)],
        noter: [KOKOS_NOTE],
        trin: [
          { tekst: 'Mål ananasjuice og kokoscreme op i shakeren.', brug: ['ananasjuice', 'kokoscreme'] },
          { ...ryst(15), tekst: 'Fyld shakeren med is, luk den, og ryst hårdt. Kokoscremen skal blandes helt ud.' },
          { tekst: 'Fyld glasset med frisk is, og si drinken over.' },
          { tekst: 'Sæt ananas på kanten.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'lys-rom', til: 'mørk rom', tekst: 'Mere karamel. Samme mål.', skab: 'moerk-rom' }],
    pynt: ['kirsebaer'], lektion: '3.1',
  },
  {
    id: 'paloma', navn: 'Paloma', ogsaa: ['Tequila og grape'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 2, soed: 2, bitter: 2, staerk: 2, frisk: 5 },
    kort: 'Tequila og grape med et nip salt.',
    hvorfor: 'Grapen er sur, sød og bitter på én gang. Saltet dæmper det bitre, så frugten træder frem. Et nip er nok.',
    smagEfter: 'Den skal være tør og frisk. Smager den af salt, var det ikke et nip.',
    versioner: {
      iba: {
        ...iba('paloma'), metode: 'byg', glas: 'hoejt', garniture: 'Limeskive',
        ingredienser: [ml('tequila', 50), ml('lime', 5), i('salt', null, 'top op', { omtrent: 'et nip' }), ml('grapesodavand', 100, { top: true })],
        noter: ['Grape kan ændre virkningen af en del slags medicin. Tager du medicin, så spørg på apoteket først.'],
        trin: [
          { tekst: 'Hæld tequila og limesaft i glasset.', brug: ['tequila', 'lime'] },
          { tekst: 'Fyld op med is, og drys salt over.', brug: ['salt'] },
          { tekst: 'Hæld kold grapesodavand i langs kanten, og rør roligt.', brug: ['grapesodavand'] },
          { tekst: 'Læg limeskiven i.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Limeskive',
        ingredienser: [ml('lime', 10), i('salt', null, 'top op', { omtrent: 'et nip' }), ml('grapesodavand', 150, { top: true })],
        noter: ['Grape kan ændre virkningen af en del slags medicin. Tager du medicin, så spørg på apoteket først.'],
        trin: [
          { tekst: 'Fyld glasset med is. Hæld limesaft over, og drys salt på.', brug: ['lime', 'salt'] },
          { tekst: 'Hæld kold grapesodavand i langs kanten, og rør roligt.', brug: ['grapesodavand'] },
          { tekst: 'Læg limeskiven i.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'tequila', til: 'mezcal', tekst: 'Giver røg. Byt kun en fjerdedel første gang.' }],
    pynt: ['lime'], lektion: '6.1',
  },
  {
    id: 'mai-tai', navn: 'Mai Tai', ekstra: true, familie: 'Sour', svaerhed: 3,
    smag: { sur: 4, soed: 3, bitter: 1, staerk: 4, frisk: 3 },
    kort: 'To slags rom, lime og mandel.',
    hvorfor: 'To rom giver mere dybde end én. Mandelsiruppen gør den rund, og limen holder det hele oprejst. Der hører ikke ananasjuice i, selv om mange tror det.',
    smagEfter: 'Først lime, så rom, så mandel til sidst. Er mandlen forrest, har du målt siruppen for højt.',
    versioner: {
      iba: {
        ...iba('mai-tai'), metode: 'ryst', glas: 'lavt', garniture: 'Ananas, mynte og limeskal',
        ingredienser: [
          ml('lagret-rom', 30, { navn: 'lagret rom fra Jamaica' }), ml('moerk-rom', 30, { navn: 'mørk melasserom fra Martinique' }),
          ml('triple-sec', 15, { navn: 'orange curaçao' }), ml('mandelsirup', 15), ml('lime', 30), ml('sirup', 7.5),
        ],
        noter: [MANDEL_NOTE, 'Romtyperne er svære at finde. En lagret og en mørk rom, du kan lide, er et godt sted at begynde.', 'Triple sec går fint i stedet for orange curaçao.'],
        trin: [
          { tekst: 'Mål det hele op i shakeren.', brug: ['lagret-rom', 'moerk-rom', 'triple-sec', 'mandelsirup', 'lime', 'sirup'] },
          ryst(),
          { tekst: 'Hæld det hele i glasset med isen.' },
          { tekst: 'Pynt med ananas og limeskal. Klap mynten, og sæt den ved kanten.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'lavt', garniture: 'Myntekvist',
        ingredienser: [ml('sort-te', 50), ml('ananasjuice', 40), ml('lime', 20), ml('mandelsirup', 20)],
        noter: [MANDEL_NOTE],
        trin: [
          lavTe,
          { tekst: 'Mål det hele op i shakeren.', brug: ['sort-te', 'ananasjuice', 'lime', 'mandelsirup'] },
          ryst(),
          { tekst: 'Hæld det hele i glasset med isen. Klap mynten, og sæt den ved kanten.' },
        ],
      },
    },
    udskiftninger: [
      { fra: 'lagret-rom', til: 'mørk rom', tekst: 'Så bruger du 60 ml af den samme. Mindre dybde, men stadig god.', skab: 'moerk-rom' },
      { fra: 'moerk-rom', til: 'lagret rom', tekst: 'Så bruger du 60 ml af den samme. Lettere drink.', skab: 'lagret-rom' },
    ],
    pynt: ['mynte', 'lime'], lektion: '7.3',
  },
  {
    id: 'dark-n-stormy', navn: 'Dark ’n’ Stormy', ogsaa: ["Dark 'n' Stormy", 'Dark and Stormy', 'Dark n Stormy'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 0, soed: 3, bitter: 1, staerk: 3, frisk: 4 },
    kort: 'Mørk rom, der flyder på ginger beer.',
    hvorfor: 'Rommen er lettere end sodavanden og bliver liggende øverst, hvis du hælder roligt. Den første slurk er mest rom, og den sidste er mest ingefær.',
    smagEfter: 'Karamel først, ingefær bagefter. Er den for sød, så klem limebåden over.',
    versioner: {
      iba: {
        ...iba('dark-n-stormy'), metode: 'byg', glas: 'hoejt', garniture: 'Limebåd eller limeskive',
        ingredienser: [ml('ingefaeroel', 100, { top: true }), ml('moerk-rom', 60)],
        noter: [GINGER_NOTE, 'IBA nævner Goslings, en mørk rom fra Bermuda. En anden mørk rom kan også flyde.'],
        trin: [
          { tekst: 'Fyld glasset med is, og hæld kold ginger beer i.', brug: ['ingefaeroel'] },
          { tekst: 'Hæld rommen langsomt over bagsiden af en ske, så den lægger sig øverst.', brug: ['moerk-rom'] },
          { tekst: 'Sæt limen på kanten. Servér den lagdelt, og rør først, når du drikker.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Limebåd',
        ingredienser: [ml('ingefaeroel', 120, { top: true }), ml('sort-te', 40)],
        noter: ['Teen giver farve og tørhed. Den lægger sig øverst, hvis du hælder roligt.', GINGER_NOTE],
        trin: [
          lavTe,
          { tekst: 'Fyld glasset med is, og hæld kold ginger beer i.', brug: ['ingefaeroel'] },
          { tekst: 'Hæld teen langsomt over bagsiden af en ske.', brug: ['sort-te'] },
          { tekst: 'Sæt limebåden på kanten.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'moerk-rom', til: 'lagret rom', tekst: 'Lettere og mindre karamel. Samme mål.', skab: 'lagret-rom' }],
    pynt: ['lime'], lektion: '6.1',
  },

  /* ---------- Stærke og bitre ---------- */
  {
    id: 'boulevardier', navn: 'Boulevardier', ogsaa: ['Negroni med whiskey'], ekstra: true, familie: 'Old Fashioned', svaerhed: 2,
    smag: { sur: 0, soed: 3, bitter: 4, staerk: 4, frisk: 1 },
    kort: 'En Negroni, der har fået whiskey og en varm frakke.',
    hvorfor: 'Whiskeyen er rundere og sødere end gin, så der skal mere af den for at holde Campari i ørerne. Derfor er delene ikke lige store her.',
    smagEfter: 'Vanilje først, bitter bagefter. Er den for bitter, så rør ti sekunder mere.',
    versioner: {
      iba: {
        ...iba('boulevardier'), metode: 'roer', glas: 'coupe', garniture: 'Appelsinskal, evt. også citronskal',
        ingredienser: [ml('bourbon', 45, { navn: 'bourbon eller rye' }), ml('campari', 30), ml('soed-vermouth', 30)],
        trin: [
          koelGlas,
          { tekst: 'Mål det hele op i røreglasset.', brug: ['bourbon', 'campari', 'soed-vermouth'] },
          roer(), siOp,
          { tekst: 'Klem appelsinskallen over glasset, og læg den i.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'roer', glas: 'coupe', garniture: 'Appelsinskal',
        ingredienser: [ml('sort-te', 45), ml('alkoholfri-bitter', 45), ml('kirsebaersaft', 15)],
        noter: [NUL_NOTE],
        trin: [
          lavTe,
          { tekst: 'Mål det hele op i røreglasset.', brug: ['sort-te', 'alkoholfri-bitter', 'kirsebaersaft'] },
          roer(20), siOp,
          { tekst: 'Klem appelsinskallen over glasset, og læg den i.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'bourbon', til: 'rye', tekst: 'Tørrere og mere krydret. Samme mål.', skab: 'rye' }],
    pynt: ['appelsin', 'citron'], lektion: '7.2',
  },
  {
    id: 'americano', navn: 'Americano', ogsaa: ['Campari og vermouth'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 0, soed: 3, bitter: 4, staerk: 1, frisk: 4 },
    kort: 'Bitter, let og god før maden. Har intet med kaffe at gøre.',
    hvorfor: 'Campari og sød vermouth er bittert og sødt i lige dele. Danskvandet gør den lang og let. Det er en Negroni uden gin.',
    smagEfter: 'Bitter, men sprød. Er den tung, mangler der danskvand.',
    versioner: {
      iba: {
        ...iba('americano'), metode: 'byg', glas: 'lavt', garniture: 'Halv appelsinskive og citronskal',
        ingredienser: [ml('campari', 30), ml('soed-vermouth', 30), i('danskvand', null, 'top op', { omtrent: 'et skvæt', top: true, skoenMl: 30 })],
        noter: ['Styrken er regnet med cirka 30 ml danskvand. Vil du have den lang, så brug et højt glas og 90 ml.'],
        trin: [
          { tekst: 'Fyld glasset med is, og hæld Campari og vermouth over.', brug: ['campari', 'soed-vermouth'] },
          { tekst: 'Giv den et skvæt kold danskvand, og rør roligt.', brug: ['danskvand'] },
          { tekst: 'Læg appelsinskiven i, og klem citronskallen over.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'lavt', garniture: 'Halv appelsinskive',
        ingredienser: [ml('alkoholfri-bitter', 45), ml('druesaft', 15), ml('danskvand', 60, { top: true })],
        noter: ['Er din alkoholfri bitter meget sød, så udelad druesaften.', NUL_NOTE],
        trin: [
          { tekst: 'Fyld glasset med is, og hæld alkoholfri bitter og druesaft over.', brug: ['alkoholfri-bitter', 'druesaft'] },
          { tekst: 'Top op med kold danskvand, og rør roligt.', brug: ['danskvand'] },
          { tekst: 'Læg appelsinskiven i.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'campari', til: 'Aperol', tekst: 'Mildere og sødere. Samme mål.', skab: 'aperol' }],
    pynt: ['appelsin', 'citron'], lektion: '7.1',
  },
  {
    id: 'sazerac', navn: 'Sazerac', ekstra: true, familie: 'Old Fashioned', svaerhed: 3,
    smag: { sur: 0, soed: 2, bitter: 2, staerk: 5, frisk: 1 },
    kort: 'Cognac i et glas, der dufter af anis.',
    hvorfor: 'Absinten skal ikke drikkes. Den skyller glasset og bliver til duft. Resten er en rørt drink med cognac, sukker og bitters.',
    smagEfter: 'Anis i næsen, cognac i munden. Smager den mest af lakrids, har du ikke hældt absinten ud.',
    versioner: {
      iba: {
        ...iba('sazerac'), metode: 'roer', glas: 'lavt', garniture: 'Citronskal',
        ingredienser: [ml('cognac', 50), ml('absint', 10), i('sukker', 1, 'stk', { navn: 'sukkerknald', navnFlertal: 'sukkerknalder' }), i('peychaud', 2, 'stænk', { skoenMl: 2 })],
        noter: ['Det meste af absinten hældes ud. Appen regner den med, så den rigtige styrke er lavere end tallet ovenfor.', 'Rye er en kendt udgave. Brug samme mål.'],
        trin: [
          { tekst: 'Skyl et koldt glas med absinten, fyld det med knust is, og stil det til side.', brug: ['absint'] },
          { tekst: 'Læg sukkerknalden i røreglasset, dryp bitters på, og mas den.', brug: ['sukker', 'peychaud'] },
          { tekst: 'Hæld cognacen i, og rør, til sukkeret er væk.', brug: ['cognac'] },
          roer(),
          { tekst: 'Smid isen og den overskydende absint ud af glasset. Si drinken op uden is.' },
          { tekst: 'Klem citronskallen over glasset.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'roer', glas: 'lavt', garniture: 'Citronskal',
        ingredienser: [ml('sort-te', 70), ml('sirup', 10), i('stjerneanis', 1, 'stk')],
        noter: [BITTERS_NOTE.replace('Angostura', 'Bitters').replace('den selv', 'det selv'), 'Køb stjerneanis som krydderi i et supermarked. Den er kun til at give smag, ikke til at spise.'],
        trin: [
          { tekst: 'Bryg sort te dobbelt så stærk som normalt. Læg stjerneanis i, mens den trækker, og tag den op igen.', brug: ['stjerneanis'] },
          { tekst: 'Lad teen blive helt kold. Hæld te og sirup i røreglasset.', brug: ['sort-te', 'sirup'] },
          roer(20),
          { tekst: 'Si op i et koldt glas uden is, og klem citronskallen over.' },
        ],
      },
    },
    udskiftninger: [
      { fra: 'cognac', til: 'rye', tekst: 'Tørrere og mere krydret. Samme mål.', skab: 'rye' },
      { fra: 'peychaud', til: 'Angostura', tekst: 'Mere kanel, mindre anis. Brug ét stænk.', skab: 'angostura' },
    ],
    pynt: ['citron'], lektion: '5.2',
  },
  {
    id: 'vieux-carre', navn: 'Vieux Carré', ogsaa: ['Vieux Carre'], ekstra: true, familie: 'Martini', svaerhed: 3,
    smag: { sur: 0, soed: 3, bitter: 2, staerk: 5, frisk: 1 },
    kort: 'Rye og cognac deler scenen.',
    hvorfor: 'Rye giver krydderi, og cognac giver frugt. Vermouthen binder dem, og en enkelt barske urtelikør gør resten. Det er split base i ét glas.',
    smagEfter: 'Ingen af de tre store må stikke ud. Smager du kun rye, så tag en blødere næste gang.',
    versioner: {
      iba: {
        ...iba('vieux-carre'), metode: 'roer', glas: 'coupe', garniture: 'Appelsinskal og et cocktailkirsebær',
        ingredienser: [ml('rye', 30), ml('cognac', 30), ml('soed-vermouth', 30), i('benedictine', 1, 'barske', { skoenMl: 5 }), i('peychaud', 2, 'stænk', { skoenMl: 2 })],
        trin: [
          koelGlas,
          { tekst: 'Mål det hele op i røreglasset.', brug: ['rye', 'cognac', 'soed-vermouth', 'benedictine', 'peychaud'] },
          roer(), siOp,
          { tekst: 'Klem appelsinskallen over glasset, og læg den i sammen med kirsebærret.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'roer', glas: 'coupe', garniture: 'Appelsinskal',
        ingredienser: [ml('sort-te', 60), ml('kirsebaersaft', 25), ml('sirup', 5)],
        trin: [
          lavTe,
          { tekst: 'Mål det hele op i røreglasset.', brug: ['sort-te', 'kirsebaersaft', 'sirup'] },
          roer(20), siOp,
          { tekst: 'Klem appelsinskallen over glasset, og læg den i.' },
        ],
      },
    },
    udskiftninger: [
      { fra: 'rye', til: 'bourbon', tekst: 'Rundere og sødere. Samme mål.', skab: 'bourbon' },
      { fra: 'peychaud', til: 'Angostura', tekst: 'Mere kanel, mindre anis. Brug ét stænk.', skab: 'angostura' },
    ],
    pynt: ['appelsin', 'kirsebaer'], lektion: '7.3',
  },

  /* ---------- Milde ---------- */
  {
    id: 'bellini', navn: 'Bellini', ogsaa: ['Fersken og prosecco'], ekstra: true, familie: 'Spritz', svaerhed: 1,
    smag: { sur: 1, soed: 3, bitter: 0, staerk: 1, frisk: 4 },
    kort: 'Fersken og bobler. To ting, ingen numre.',
    hvorfor: 'Ferskenen giver sødme og fylde, og proseccoen giver bobler og lidt syre. Der er ingen spiritus i, så frugten skal være god.',
    smagEfter: 'Den skal smage af moden fersken. Er den flad, var frugten ikke moden, eller også har du rørt for meget.',
    versioner: {
      iba: {
        ...iba('bellini'), metode: 'byg', glas: 'floejte', garniture: 'Ingen',
        ingredienser: [ml('prosecco', 100, { top: true }), ml('fersken', 50, { navn: 'puré af hvid fersken' })],
        noter: ['Blend en moden, flået fersken, og si den. Dåsefersken uden lage kan også bruges.', 'Skummer det op, så vent lidt, og hæld resten i.'],
        trin: [
          { tekst: 'Stil champagneglasset i fryseren. Prosecco og puré skal være kolde.' },
          { tekst: 'Hæld ferskenpuréen i røreglasset med is.', brug: ['fersken'] },
          { tekst: 'Hæld proseccoen langsomt i, og rør kun et par rolige omgange.', brug: ['prosecco'] },
          { tekst: 'Hæld op i det kolde glas uden isen.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'floejte', garniture: 'Ingen',
        ingredienser: [ml('fersken', 50), ml('alkoholfri-bobler', 100, { top: true })],
        noter: [NUL_NOTE],
        trin: [
          { tekst: 'Hæld kold ferskenpuré i glasset.', brug: ['fersken'] },
          { tekst: 'Hæld de kolde bobler langsomt i, og løft én gang fra bunden.', brug: ['alkoholfri-bobler'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'fersken', til: 'jordbærpuré', tekst: 'Så hedder den Rossini. Samme mål.' }],
    lektion: '7.1',
  },
  {
    id: 'rom-hyld', navn: 'Rom & Hyld', ogsaa: ['Hugo med rom', 'Rom, mynte og hyldeblomst'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 0, soed: 3, bitter: 0, staerk: 2, frisk: 5 },
    kort: 'Rom og mynte møder en Hugo.',
    hvorfor: 'Hyldeblomsten giver sødmen, så der skal ingen sirup i. Mynten giver friskheden, som limen ellers står for. Den er lang, mild og nem at lave flere af.',
    smagEfter: 'Den skal dufte af hyld og mynte. Er den for sød, så giv den mere danskvand, ikke citrus.',
    versioner: {
      skole: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Myntekvist',
        ingredienser: [i('mynte', 8, 'blade', { ca: true }), ml('hyldeblomst', 20), ml('lys-rom', 40), ml('danskvand', 110, { top: true, ca: true })],
        noter: ['Målene er til koncentreret saft. Smag, før du giver den mere.', 'Hyldeblomstsaft er ofte tilsat citronsyre. Skal drinken være mild, så læs etiketten.'],
        trin: [
          { tekst: 'Læg mynte og hyldeblomst i glasset, og tryk let fire gange. Bladene skal blive hele.', brug: ['mynte', 'hyldeblomst'] },
          { tekst: 'Fyld glasset med is, og hæld rommen over.', brug: ['lys-rom'] },
          { tekst: 'Top op med kold danskvand, og løft én gang fra bunden.', brug: ['danskvand'] },
          { tekst: 'Klap en myntekvist, og sæt den ved kanten.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Myntekvist',
        ingredienser: [i('mynte', 8, 'blade', { ca: true }), ml('hyldeblomst', 25), ml('danskvand', 150, { top: true, ca: true })],
        trin: [
          { tekst: 'Læg mynte og hyldeblomst i glasset, og tryk let fire gange.', brug: ['mynte', 'hyldeblomst'] },
          { tekst: 'Fyld med is, top op med kold danskvand, og løft én gang fra bunden.', brug: ['danskvand'] },
          { tekst: 'Klap en myntekvist, og sæt den ved kanten.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'lys-rom', til: 'vodka', tekst: 'Så er det hyld og mynte, der fører ordet. Samme mål.', skab: 'vodka' }],
    lektion: '6.2',
  },
  {
    id: 'gin-hyld', navn: 'Gin & Hyld', ogsaa: ['Gin, agurk og hyldeblomst'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 0, soed: 2, bitter: 1, staerk: 2, frisk: 5 },
    kort: 'Gin, agurk og hyldeblomst. En have i et glas.',
    hvorfor: 'Agurk og hyldeblomst dufter begge grønt, og ginen giver krydderi. Uden citrus skal sødmen holdes nede, ellers bliver den til saft.',
    smagEfter: 'Kølig og let krydret. Er den for sød, så giv den 30 ml mere danskvand.',
    versioner: {
      skole: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Agurkeskive',
        ingredienser: [i('agurk', 5, 'stk'), ml('gin', 40), ml('hyldeblomst', 20), ml('danskvand', 110, { top: true, ca: true })],
        noter: ['Hyldeblomstsaft er ofte tilsat citronsyre. Skal drinken være mild, så læs etiketten.'],
        trin: [
          { tekst: 'Læg agurkeskiverne i glasset, og fyld op med is imellem dem.', brug: ['agurk'] },
          { tekst: 'Hæld gin og hyldeblomst over.', brug: ['gin', 'hyldeblomst'] },
          { tekst: 'Top op med kold danskvand, og løft én gang fra bunden.', brug: ['danskvand'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Agurkeskive',
        ingredienser: [i('agurk', 5, 'stk'), i('enebaer', 5, 'stk'), ml('hyldeblomst', 20), ml('danskvand', 150, { top: true, ca: true })],
        noter: ['Enebær er det, der får gin til at smage af gin.', ENEBAER_NOTE],
        trin: [
          { tekst: 'Knus enebærrene let, og læg dem i glasset med hyldeblomst. Lad dem trække i fem minutter.', brug: ['enebaer', 'hyldeblomst'] },
          { tekst: 'Læg agurk i, og fyld op med is.', brug: ['agurk'] },
          { tekst: 'Top op med kold danskvand, og løft én gang fra bunden.', brug: ['danskvand'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'gin', til: 'vodka', tekst: 'Mildere og uden enebær. Samme mål.', skab: 'vodka' }],
    lektion: '6.3',
  },

  /* ---------- Uden alkohol fra starten ---------- */
  {
    id: 'fersken-mynte', navn: 'Fersken & Mynte', ogsaa: ['Ferskencooler'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 0, soed: 3, bitter: 0, staerk: 0, frisk: 5 },
    kort: 'Fersken, mynte og bobler. Mild og uden alkohol.',
    hvorfor: 'Puréen giver fylde, som spiritus ellers står for. Mynten giver duft, og danskvandet holder den let.',
    smagEfter: 'Rund og frisk. Er ferskenen ikke sød nok, så giv den 5 ml sirup.',
    versioner: {
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Myntekvist',
        ingredienser: [i('mynte', 6, 'blade', { ca: true }), ml('fersken', 60), ml('danskvand', 120, { top: true, ca: true })],
        noter: ['Blend en moden, flået fersken, og si den. Dåsefersken uden lage kan også bruges.'],
        trin: [
          { tekst: 'Klap mynten mellem hænderne, og læg den i glasset med ferskenpuréen.', brug: ['mynte', 'fersken'] },
          { tekst: 'Fyld glasset med is.' },
          { tekst: 'Hæld kold danskvand langsomt i, og løft fra bunden, til den er ens hele vejen.', brug: ['danskvand'] },
          { tekst: 'Klap en myntekvist, og sæt den ved kanten.' },
        ],
      },
    },
    udskiftninger: [], lektion: '6.2',
  },
  {
    id: 'agurk-lime', navn: 'Agurk & Lime', ogsaa: ['Agurkecooler'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 3, soed: 2, bitter: 0, staerk: 0, frisk: 5 },
    kort: 'En sour, der har taget fri fra spiritussen.',
    hvorfor: 'Lime og sirup er bygget som i en Daiquiri. Agurken giver en kølig smag, og et nip salt gør den mindre tynd.',
    smagEfter: 'Først syre, så agurk. Trækker det i kæberne, så giv den 5 ml mere sirup.',
    versioner: {
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Agurkeskive',
        ingredienser: [i('agurk', 6, 'stk'), ml('lime', 20), ml('sirup', 20), i('salt', null, 'top op', { omtrent: 'et nip' }), ml('danskvand', 120, { top: true, ca: true })],
        trin: [
          { tekst: 'Læg agurkeskiverne i glasset, og tryk dem godt, så de giver saft.', brug: ['agurk'] },
          { tekst: 'Hæld lime og sirup i, og drys salt over.', brug: ['lime', 'sirup', 'salt'] },
          { tekst: 'Fyld med is, top op med kold danskvand, og løft fra bunden.', brug: ['danskvand'] },
        ],
      },
    },
    udskiftninger: [], lektion: '2.1',
  },
  {
    id: 'tranebaer-tonic', navn: 'Tranebær & Tonic', ogsaa: ['Tranebærtonic'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 2, soed: 2, bitter: 3, staerk: 0, frisk: 4 },
    kort: 'Tør og let bitter. En voksen drink uden promille.',
    hvorfor: 'Tranebær snerper lidt, og kininen i tonic er bitter. Tilsammen giver de det bid, man ellers savner uden alkohol.',
    smagEfter: 'Den skal være tør. Er den for sød, er tranebærjuicen sødet. Brug 10 ml mere lime.',
    versioner: {
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'vin', garniture: 'Limeskive',
        ingredienser: [ml('tranebaerjuice', 50), ml('lime', 10), ml('tonic', 120, { top: true, ca: true })],
        trin: [
          { tekst: 'Fyld glasset helt op med is, og hæld tranebær og lime over.', brug: ['tranebaerjuice', 'lime'] },
          { tekst: 'Hæld kold tonic i langs kanten, og løft én gang fra bunden.', brug: ['tonic'] },
          { tekst: 'Læg limeskiven i.' },
        ],
      },
    },
    udskiftninger: [], lektion: '6.1',
  },
];
