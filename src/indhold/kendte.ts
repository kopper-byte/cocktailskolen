import { AEG_NOTE, ENEBAER_NOTE, NUL_NOTE, SIRUP_NOTE, i, iba, koelGlas, ml, roer, ryst, siOp, skolen } from './skriv';
import type { Ingrediens, Opskrift, Trin } from './typer';

// Tyve kendte drinks fra IBA's liste. Målene er kontrolleret mod iba-world.com den 26. december 2026.
// Facit står i tests/flere.test.ts.

const HONNING_NOTE = 'Honningsirup er lige dele honning og varmt vand, rørt sammen. IBA skriver ikke forholdet. Det er appens antagelse.';
const CHAMPAGNE_NOTE = 'IBA bruger champagne. En tør prosecco eller cava går fint.';
const ENEBAERTE_NOTE = 'Enebærte: Knus 1 tsk tørrede enebær, hæld 1 dl kogende vand over, og si den efter ti minutter. Lad den blive kold.';
const TE_NOTE = 'Bryg teen dobbelt så stærk, som du ville drikke den, og lad den blive kold.';
const maalOp = (brug: string[]): Trin => ({ tekst: 'Mål det hele op i shakeren.', brug });
const skumRyst = (brug: string[]): Trin => ({ tekst: 'Mål det hele op i shakeren uden is, og ryst. Så skummer æggehviden bedre.', brug, timer: { sek: 10, navn: 'Ryst uden is' } });
const siPaaIs: Trin = { tekst: 'Si drinken op i et lavt glas med frisk is.' };
const fyldIs: Trin = { tekst: 'Fyld glasset med is.' };
const skal = (frugt: string): Trin => ({ tekst: `Klem ${frugt}skallen over glasset, og læg den i.` });
const lidtHvide = (): Ingrediens => i('aeg', null, 'stk', { omtrent: 'et par dråber', valgfri: true, skoenMl: 1, allergener: ['selleri'] });
const krydderi = (): Ingrediens => i('tabasco', null, 'stænk', { omtrent: 'efter smag', navn: 'Tabasco, sellerisalt og peber', valgfri: true, skoenMl: 1 });

export const kendte: Opskrift[] = [
  /* ---------- Med vodka ---------- */
  {
    id: 'porn-star-martini', navn: 'Porn Star Martini', ogsaa: ['Pornstar Martini', 'Passion Fruit Martini', 'Passionsfrugt'], ekstra: true, familie: 'Martini', svaerhed: 2,
    smag: { sur: 3, soed: 4, bitter: 0, staerk: 3, frisk: 4 },
    kort: 'Passionsfrugt og vanilje med bobler ved siden af.',
    hvorfor: 'Passionsfrugten er syrlig nok til at erstatte citron. Vaniljen runder den af. Boblerne renser munden mellem slurkene.',
    smagEfter: 'Frugt først, vanilje til sidst. Er den for sød, så brug kun én barske vaniljesukker.',
    versioner: {
      iba: {
        ...iba('porn-star-martini'), metode: 'ryst', glas: 'coupe', garniture: 'En halv passionsfrugt med sukker',
        ingredienser: [ml('vaniljevodka', 50), ml('passionslikoer', 20), ml('passionsfrugt', 50), i('vaniljesukker', 2, 'barske'), ml('prosecco', 50, { navn: 'champagne', top: true })],
        noter: ['Boblerne drikkes ved siden af. De er regnet med i genstandene.', CHAMPAGNE_NOTE],
        trin: [
          koelGlas, maalOp(['vaniljevodka', 'passionslikoer', 'passionsfrugt', 'vaniljesukker']), ryst(),
          { tekst: 'Si drinken op gennem en finmasket sigte, så kernerne bliver tilbage.' },
          { tekst: 'Læg den halve passionsfrugt på toppen, og drys lidt sukker på.' },
          { tekst: 'Hæld de kolde bobler i et lille glas ved siden af.', brug: ['prosecco'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'coupe', garniture: 'En halv passionsfrugt',
        ingredienser: [ml('passionsfrugt', 50), ml('druesaft', 40), i('vaniljesukker', 3, 'barske'), ml('alkoholfri-bobler', 50, { top: true })],
        noter: [NUL_NOTE],
        trin: [
          maalOp(['passionsfrugt', 'druesaft', 'vaniljesukker']), ryst(),
          { tekst: 'Si drinken op gennem en finmasket sigte, og læg den halve passionsfrugt på toppen.' },
          { tekst: 'Hæld de kolde bobler i et lille glas ved siden af.', brug: ['alkoholfri-bobler'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'vaniljevodka', til: 'almindelig vodka', tekst: 'Samme mål. Vaniljesukkeret klarer resten.', skab: 'vodka' }],
    lektion: '2.1',
  },
  {
    id: 'sex-on-the-beach', navn: 'Sex on the Beach', ogsaa: ['Vodka og fersken'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 2, soed: 4, bitter: 1, staerk: 2, frisk: 3 },
    kort: 'Fersken, appelsin og tranebær. Navnet er det værste ved den.',
    hvorfor: 'Tranebæren er tør og holder den søde ferskenlikør i ørerne. Friskpresset appelsin gør en stor forskel her.',
    smagEfter: 'Frugtig og let. Er den for sød, så brug lidt mere tranebær.',
    versioner: {
      iba: {
        ...iba('sex-on-the-beach'), metode: 'byg', glas: 'hoejt', garniture: 'En halv appelsinskive',
        ingredienser: [ml('vodka', 40), ml('ferskenlikoer', 20), ml('appelsinjuice', 40), ml('tranebaerjuice', 40)],
        trin: [
          fyldIs,
          { tekst: 'Hæld det hele over, og løft én gang fra bunden.', brug: ['vodka', 'ferskenlikoer', 'appelsinjuice', 'tranebaerjuice'] },
          { tekst: 'Sæt appelsinskiven på kanten.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'En halv appelsinskive',
        ingredienser: [ml('fersken', 30), ml('appelsinjuice', 60), ml('tranebaerjuice', 60)],
        trin: [
          { tekst: 'Rør fersken og appelsin sammen i glasset.', brug: ['fersken', 'appelsinjuice'] },
          { tekst: 'Fyld glasset med is, og hæld tranebæren over.', brug: ['tranebaerjuice'] },
          { tekst: 'Sæt appelsinskiven på kanten.' },
        ],
      },
    },
    udskiftninger: [], lektion: '6.1',
  },
  {
    id: 'bloody-mary', navn: 'Bloody Mary', ogsaa: ['Vodka og tomat'], ekstra: true, familie: 'Highball', svaerhed: 2,
    smag: { sur: 2, soed: 1, bitter: 1, staerk: 2, frisk: 2 },
    kort: 'Tomat, vodka og krydderi. Nærmest en suppe med promille.',
    hvorfor: 'Tomaten er fyldig og salt. Citronen løfter den, og krydderiet giver den kant. Den røres, så den ikke bliver tynd og skummende.',
    smagEfter: 'Smag til som en sauce. Mangler den liv, så giv den citron, før du giver den mere Tabasco.',
    versioner: {
      iba: {
        ...iba('bloody-mary'), metode: 'roer', glas: 'lavt', garniture: 'Bladselleri og citronbåd',
        ingredienser: [ml('vodka', 45), ml('tomatjuice', 90), ml('citron', 15), i('worcestersauce', 2, 'stænk'), krydderi()],
        noter: ['Sellerisalt indeholder selleri, som er et allergen. Worcestersauce indeholder som regel fisk.', 'IBA hælder den op uden is. Vil du have is i, så brug et højt glas.'],
        trin: [
          { tekst: 'Mål det hele op i røreglasset, og krydr lidt ad gangen.', brug: ['vodka', 'tomatjuice', 'citron', 'worcestersauce', 'tabasco'] },
          roer(20),
          { tekst: 'Si drinken op i glasset, og sæt sellerien i.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Bladselleri og citronbåd',
        ingredienser: [ml('tomatjuice', 140), ml('citron', 15), i('worcestersauce', 3, 'stænk'), krydderi()],
        noter: ['Sellerisalt indeholder selleri, som er et allergen. Worcestersauce indeholder som regel fisk.'],
        trin: [
          fyldIs,
          { tekst: 'Hæld det hele over, og rør roligt. Smag til.', brug: ['tomatjuice', 'citron', 'worcestersauce', 'tabasco'] },
          { tekst: 'Sæt sellerien i.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'vodka', til: 'gin', tekst: 'Mere krydret. Samme mål.', skab: 'gin' }],
    lektion: '6.1',
  },
  {
    id: 'lemon-drop-martini', navn: 'Lemon Drop Martini', ogsaa: ['Lemon Drop', 'Vodka og citron'], ekstra: true, familie: 'Sour', svaerhed: 1,
    smag: { sur: 4, soed: 3, bitter: 0, staerk: 3, frisk: 4 },
    kort: 'Vodka, appelsinlikør og citron. Lille og skarp.',
    hvorfor: 'Den er bygget som en Margarita med vodka og citron. Vodkaen holder sig i baggrunden, så citronen får ordet.',
    smagEfter: 'Syrlig og ren. Trækker den munden sammen, så giv den 5 ml sirup.',
    versioner: {
      iba: {
        ...iba('lemon-drop-martini'), metode: 'ryst', glas: 'coupe', garniture: 'Ingen',
        ingredienser: [ml('vodka', 30), ml('triple-sec', 20), ml('citron', 15)],
        trin: [koelGlas, maalOp(['vodka', 'triple-sec', 'citron']), ryst(), siOp],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'coupe', garniture: 'Citronskal',
        ingredienser: [ml('citron', 25), ml('appelsinjuice', 35), ml('sirup', 20), ml('vand', 20)],
        trin: [koelGlas, maalOp(['citron', 'appelsinjuice', 'sirup', 'vand']), ryst(), siOp, skal('citron')],
      },
    },
    udskiftninger: [{ fra: 'vodka', til: 'gin', tekst: 'Så er du tæt på en White Lady.', skab: 'gin' }],
    lektion: '2.1',
  },
  {
    id: 'french-martini', navn: 'French Martini', ogsaa: ['Vodka, hindbær og ananas'], ekstra: true, familie: 'Martini', svaerhed: 1,
    smag: { sur: 1, soed: 4, bitter: 0, staerk: 3, frisk: 2 },
    kort: 'Hindbær og ananas i et martiniglas. Ikke en martini.',
    hvorfor: 'Ananas skummer, når du ryster hårdt. Det giver en blød top helt uden æg.',
    smagEfter: 'Blød og frugtig. Er den for sød, så skru 5 ml ned for likøren.',
    versioner: {
      iba: {
        ...iba('french-martini'), metode: 'ryst', glas: 'martini', garniture: 'Olien fra en citronskal',
        ingredienser: [ml('vodka', 45), ml('hindbaerlikoer', 15), ml('ananasjuice', 15)],
        trin: [koelGlas, maalOp(['vodka', 'hindbaerlikoer', 'ananasjuice']), ryst(15), siOp, { tekst: 'Klem en citronskal over glasset, og smid den ud.' }],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'martini', garniture: 'Citronskal',
        ingredienser: [ml('ananasjuice', 60), ml('hindbaersirup', 15), ml('vand', 20)],
        trin: [koelGlas, maalOp(['ananasjuice', 'hindbaersirup', 'vand']), ryst(15), siOp, skal('citron')],
      },
    },
    udskiftninger: [{ fra: 'hindbaerlikoer', til: 'solbærlikør', tekst: 'Mørkere frugt. Samme mål.', skab: 'solbaerlikoer' }],
    lektion: '2.1',
  },
  {
    id: 'long-island-iced-tea', navn: 'Long Island Iced Tea', ogsaa: ['Long Island', 'LIIT'], ekstra: true, familie: 'Highball', svaerhed: 2,
    smag: { sur: 3, soed: 3, bitter: 1, staerk: 4, frisk: 3 },
    kort: 'Fem slags spiritus og ingen te.',
    hvorfor: 'Fem små mål er stadig et stort mål. Citron, sirup og cola dækker over det, og det er både tricket og problemet.',
    smagEfter: 'Den skal smage af citron og cola. Du kan ikke smage, hvor stærk den er. Tag den stille og roligt.',
    versioner: {
      iba: {
        ...iba('long-island-iced-tea'), metode: 'byg', glas: 'hoejt', garniture: 'Citronskive',
        ingredienser: [ml('vodka', 15), ml('tequila', 15), ml('lys-rom', 15), ml('gin', 15), ml('triple-sec', 15), ml('citron', 25), ml('sirup', 30), i('cola', null, 'top op', { omtrent: 'fyld op med', top: true, skoenMl: 60 })],
        noter: ['Den svarer til cirka to genstande, selv om den ikke smager af det.', SIRUP_NOTE],
        trin: [
          fyldIs,
          { tekst: 'Hæld spiritus, citron og sirup over.', brug: ['vodka', 'tequila', 'lys-rom', 'gin', 'triple-sec', 'citron', 'sirup'] },
          { tekst: 'Fyld op med kold cola, og rør forsigtigt én gang.', brug: ['cola'] },
          { tekst: 'Sæt citronskiven på kanten.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Citronskive',
        ingredienser: [ml('sort-te', 80), ml('citron', 25), ml('sirup', 25), i('cola', null, 'top op', { omtrent: 'fyld op med', top: true, skoenMl: 60 })],
        noter: ['Her er der te i. Det er til gengæld det eneste.', TE_NOTE],
        trin: [
          fyldIs,
          { tekst: 'Hæld te, citron og sirup over.', brug: ['sort-te', 'citron', 'sirup'] },
          { tekst: 'Fyld op med kold cola, og rør forsigtigt én gang.', brug: ['cola'] },
        ],
      },
    },
    udskiftninger: [], lektion: '6.1',
  },
  /* ---------- Med gin ---------- */
  {
    id: 'gin-basil-smash', navn: 'Gin Basil Smash', ogsaa: ['Gin og basilikum'], ekstra: true, familie: 'Sour', svaerhed: 2,
    smag: { sur: 3, soed: 3, bitter: 0, staerk: 4, frisk: 5 },
    kort: 'En grøn ginsour med en hel håndfuld basilikum.',
    hvorfor: 'Isen slår basilikummen i stykker, mens du ryster. Derfor bliver drinken grøn og dufter, uden at du skal mose noget.',
    smagEfter: 'Grøn og krydret. Smager den af græs, har basilikummen ligget for længe. Drik den, mens den er frisk.',
    versioner: {
      iba: {
        ...iba('gin-basil-smash'), metode: 'ryst', glas: 'coupe', garniture: 'Ingen',
        ingredienser: [ml('gin', 60), ml('citron', 22.5), ml('sirup', 22.5), i('basilikum', 10, 'blade')],
        noter: [SIRUP_NOTE],
        trin: [koelGlas, maalOp(['gin', 'citron', 'sirup', 'basilikum']), ryst(15), { tekst: 'Si drinken op gennem en finmasket sigte, så bladresterne bliver tilbage.' }],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'coupe', garniture: 'Et basilikumblad',
        ingredienser: [ml('enebaer-te', 60), ml('citron', 22.5), ml('sirup', 22.5), i('basilikum', 10, 'blade')],
        noter: [ENEBAERTE_NOTE, ENEBAER_NOTE],
        trin: [koelGlas, maalOp(['enebaer-te', 'citron', 'sirup', 'basilikum']), ryst(15), { tekst: 'Si drinken op gennem en finmasket sigte, og læg bladet på toppen.' }],
      },
    },
    udskiftninger: [{ fra: 'gin', til: 'vodka', tekst: 'Mildere, så basilikummen står alene.', skab: 'vodka' }],
    lektion: '2.1',
  },
  {
    id: 'bramble', navn: 'Bramble', ogsaa: ['Gin og brombær'], ekstra: true, familie: 'Sour', svaerhed: 2,
    smag: { sur: 3, soed: 3, bitter: 0, staerk: 3, frisk: 4 },
    kort: 'En ginsour, hvor brombærlikøren løber ned gennem isen.',
    hvorfor: 'Likøren hældes i til sidst, så drinken ændrer sig undervejs. Den starter syrlig og slutter med bær.',
    smagEfter: 'Frisk i toppen, bær i bunden. Er den for sød til sidst, så rør én gang, før du drikker.',
    versioner: {
      iba: {
        ...iba('bramble'), metode: 'ryst', glas: 'lavt', garniture: 'Citronskive og brombær',
        ingredienser: [ml('gin', 50), ml('citron', 25), ml('sirup', 12.5), ml('brombaerlikoer', 15)],
        noter: ['Knust is: Læg isterninger i et rent viskestykke, og slå på dem med en kagerulle.', SIRUP_NOTE],
        trin: [
          { tekst: 'Mål gin, citron og sirup op i shakeren.', brug: ['gin', 'citron', 'sirup'] },
          ryst(),
          { tekst: 'Si drinken op i et glas med knust is.' },
          { tekst: 'Hæld likøren langsomt over i en cirkel, så den løber ned.', brug: ['brombaerlikoer'] },
          { tekst: 'Pynt med citronskive og brombær.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'lavt', garniture: 'Citronskive',
        ingredienser: [i('brombaer', 6, 'stk'), ml('enebaer-te', 50), ml('citron', 25), ml('sirup', 25)],
        noter: [ENEBAERTE_NOTE, ENEBAER_NOTE],
        trin: [
          { tekst: 'Mos brombærrene i shakeren.', brug: ['brombaer'] },
          { tekst: 'Hæld resten i.', brug: ['enebaer-te', 'citron', 'sirup'] },
          ryst(),
          { tekst: 'Si drinken op i et glas med knust is, og pynt med citronskiven.' },
        ],
      },
    },
    udskiftninger: [{ fra: 'brombaerlikoer', til: 'solbærlikør', tekst: 'Mørkere og lidt mere syrlig. Samme mål.', skab: 'solbaerlikoer' }],
    lektion: '2.1',
  },
  {
    id: 'aviation', navn: 'Aviation', ogsaa: ['Gin og violet'], ekstra: true, familie: 'Sour', svaerhed: 3,
    smag: { sur: 3, soed: 2, bitter: 1, staerk: 4, frisk: 4 },
    kort: 'Gin, kirsebær og lidt violet. Smager af blomster.',
    hvorfor: 'Maraschino er tør og nøddeagtig. Violetlikøren skal kun anes. Får den mere plads, smager drinken af sæbe.',
    smagEfter: 'Tør, med blomst til sidst. Er den for parfumeret, så brug kun en halv barske violet.',
    versioner: {
      iba: {
        ...iba('aviation'), metode: 'ryst', glas: 'coupe', garniture: 'Et cocktailkirsebær',
        ingredienser: [ml('gin', 45), ml('maraschino', 15), ml('citron', 15), i('violetlikoer', 1, 'barske', { skoenMl: 5 })],
        trin: [koelGlas, maalOp(['gin', 'maraschino', 'citron', 'violetlikoer']), ryst(), siOp, { tekst: 'Læg kirsebærret i, hvis du har et.' }],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'coupe', garniture: 'Citronskal',
        ingredienser: [ml('enebaer-te', 50), ml('citron', 20), ml('kirsebaersaft', 10), ml('sirup', 20)],
        noter: ['Violetten mangler her. Kirsebærsaften giver farve og lidt tørhed.', ENEBAERTE_NOTE, ENEBAER_NOTE],
        trin: [koelGlas, maalOp(['enebaer-te', 'citron', 'kirsebaersaft', 'sirup']), ryst(), siOp, skal('citron')],
      },
    },
    udskiftninger: [], pynt: ['kirsebaer'], lektion: '2.1',
  },
  {
    id: 'last-word', navn: 'Last Word', ogsaa: ['The Last Word', 'Gin og Chartreuse'], ekstra: true, familie: 'Sour', svaerhed: 2,
    smag: { sur: 3, soed: 3, bitter: 1, staerk: 4, frisk: 4 },
    kort: 'Fire ting, lige meget af hver.',
    hvorfor: 'Gin, urter, kirsebær og lime trækker i hver sin retning. Målene er ens, så den er nem at huske og svær at rette på.',
    smagEfter: 'Urter og lime, der bliver ved længe. Er den for sød, så er limen for mild. Giv den 5 ml mere.',
    versioner: {
      iba: {
        ...iba('last-word'), metode: 'ryst', glas: 'coupe', garniture: 'Ingen',
        ingredienser: [ml('gin', 22.5), ml('chartreuse', 22.5), ml('maraschino', 22.5), ml('lime', 22.5)],
        noter: ['Grøn Chartreuse er på cirka 55 %. Den er stærkere, end den smager.'],
        trin: [koelGlas, maalOp(['gin', 'chartreuse', 'maraschino', 'lime']), ryst(), siOp],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'coupe', garniture: 'Limeskal',
        ingredienser: [ml('enebaer-te', 45), i('mynte', 6, 'blade'), i('basilikum', 4, 'blade'), ml('lime', 20), ml('sirup', 25)],
        noter: ['Mynte og basilikum står for urterne. Den ligner i ånden, ikke i smagen.', ENEBAERTE_NOTE, ENEBAER_NOTE],
        trin: [koelGlas, maalOp(['enebaer-te', 'mynte', 'basilikum', 'lime', 'sirup']), ryst(), { tekst: 'Si drinken op gennem en finmasket sigte.' }, skal('lime')],
      },
    },
    udskiftninger: [], lektion: '2.1',
  },
  {
    id: 'vesper', navn: 'Vesper', ogsaa: ['Vesper Martini'], ekstra: true, familie: 'Martini', svaerhed: 2,
    smag: { sur: 0, soed: 1, bitter: 1, staerk: 5, frisk: 3 },
    kort: 'Gin og vodka i samme glas. Kold og meget tør.',
    hvorfor: 'Vodkaen gør ginen glattere. Lillet er en aromatiseret vin, som giver lidt frugt. IBA ryster den, så den bliver ekstra kold og lidt uklar.',
    smagEfter: 'Kold, tør og kort. Er den for skarp, så ryst lidt længere næste gang.',
    versioner: {
      iba: {
        ...iba('vesper'), metode: 'ryst', glas: 'martini', garniture: 'Citronskal',
        ingredienser: [ml('gin', 45), ml('vodka', 15), ml('lillet', 7.5)],
        trin: [koelGlas, maalOp(['gin', 'vodka', 'lillet']), ryst(), siOp, skal('citron')],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'martini', garniture: 'Citronskal',
        ingredienser: [ml('enebaer-te', 60), ml('druesaft', 15)],
        noter: ['Den er meget lettere end originalen. Uden spiritus er der ikke så meget at gemme sig bag.', ENEBAERTE_NOTE, ENEBAER_NOTE],
        trin: [koelGlas, maalOp(['enebaer-te', 'druesaft']), ryst(), siOp, skal('citron')],
      },
    },
    udskiftninger: [{ fra: 'lillet', til: 'tør vermouth', tekst: 'Mere urt og mindre frugt. Samme mål.', skab: 'toer-vermouth' }],
    lektion: '4.1',
  },
  {
    id: 'singapore-sling', navn: 'Singapore Sling', ogsaa: ['Gin, kirsebær og ananas'], ekstra: true, familie: 'Highball', svaerhed: 3,
    smag: { sur: 2, soed: 4, bitter: 1, staerk: 3, frisk: 4 },
    kort: 'Otte ting i ét glas. Lang, lyserød og frugtig.',
    hvorfor: 'Ananas fylder det meste og giver skum. Kirsebær, urter og bitters kommer i små mål, så ingen af dem tager over.',
    smagEfter: 'Ananas først, kirsebær bagefter. Er den for sød, så giv den 5 ml mere lime.',
    versioner: {
      iba: {
        ...iba('singapore-sling'), metode: 'ryst', glas: 'hoejt', garniture: 'Ananas og et cocktailkirsebær',
        ingredienser: [ml('gin', 30), ml('kirsebaerlikoer', 15), ml('triple-sec', 7.5), ml('benedictine', 7.5), ml('ananasjuice', 120), ml('lime', 15), ml('grenadine', 10), i('angostura', 1, 'stænk', { skoenMl: 1 })],
        noter: ['IBA bruger et stort, buet hurricaneglas. Et højt glas virker også.'],
        trin: [
          maalOp(['gin', 'kirsebaerlikoer', 'triple-sec', 'benedictine', 'ananasjuice', 'lime', 'grenadine', 'angostura']), ryst(),
          { tekst: 'Si drinken op i et højt glas med frisk is.' },
          { tekst: 'Pynt med ananas og kirsebær.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'hoejt', garniture: 'Ananas',
        ingredienser: [ml('ananasjuice', 100), ml('kirsebaersaft', 20), ml('lime', 15), ml('grenadine', 10), ml('danskvand', 40, { top: true })],
        trin: [
          maalOp(['ananasjuice', 'kirsebaersaft', 'lime', 'grenadine']), ryst(),
          { tekst: 'Si drinken op i et højt glas med frisk is.' },
          { tekst: 'Fyld op med danskvand, og pynt med ananas.', brug: ['danskvand'] },
        ],
      },
    },
    udskiftninger: [], pynt: ['kirsebaer'], lektion: '6.1',
  },
  /* ---------- Med rom ---------- */
  {
    id: 'cuba-libre', navn: 'Cuba Libre', ogsaa: ['Rom, cola og lime'], ekstra: true, familie: 'Highball', svaerhed: 1,
    smag: { sur: 2, soed: 4, bitter: 1, staerk: 2, frisk: 3 },
    kort: 'Rom og cola. Limen gør den til en drink.',
    hvorfor: 'Cola er meget sødt. Limesaften skærer igennem, så du kan smage rommen.',
    smagEfter: 'Smager den kun af cola, så giv den 5 ml mere lime.',
    versioner: {
      iba: {
        ...iba('cuba-libre'), metode: 'byg', glas: 'hoejt', garniture: 'Limebåd',
        ingredienser: [ml('lys-rom', 50), ml('cola', 120, { top: true }), ml('lime', 10)],
        trin: [
          fyldIs,
          { tekst: 'Hæld rom og lime over.', brug: ['lys-rom', 'lime'] },
          { tekst: 'Fyld op med kold cola, og løft én gang fra bunden.', brug: ['cola'] },
          { tekst: 'Sæt limebåden på kanten.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'hoejt', garniture: 'Limebåd',
        ingredienser: [ml('lime', 20), ml('cola', 150, { top: true })],
        noter: ['Det er cola med lime. Den ekstra lime gør den mere voksen.'],
        trin: [
          { tekst: 'Fyld glasset med is, og hæld limesaften over.', brug: ['lime'] },
          { tekst: 'Fyld op med kold cola, og sæt limebåden på kanten.', brug: ['cola'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'lys-rom', til: 'lagret rom', tekst: 'Mere vanilje og karamel. Samme mål.', skab: 'lagret-rom' }],
    lektion: '6.1',
  },
  {
    id: 'old-cuban', navn: 'Old Cuban', ogsaa: ['Rom, mynte og champagne'], ekstra: true, familie: 'Spritz', svaerhed: 2,
    smag: { sur: 3, soed: 3, bitter: 1, staerk: 3, frisk: 5 },
    kort: 'En Mojito, der har taget jakkesæt på.',
    hvorfor: 'Lagret rom og bitters giver dybde. Boblerne gør det, som danskvandet gør i en Mojito, men med mere smag.',
    smagEfter: 'Mynte i næsen, rom bagefter. Er den for sød, så skru 5 ml ned for siruppen.',
    versioner: {
      iba: {
        ...iba('old-cuban'), metode: 'ryst', glas: 'coupe', garniture: 'Myntekvist',
        ingredienser: [i('mynte', 8, 'blade'), ml('lagret-rom', 45), ml('lime', 22.5), ml('sirup', 30), i('angostura', 2, 'stænk', { skoenMl: 2 }), ml('prosecco', 60, { top: true })],
        noter: ['IBA skriver 6 til 8 mynteblade og champagne eller prosecco.', SIRUP_NOTE],
        trin: [
          koelGlas, maalOp(['mynte', 'lagret-rom', 'lime', 'sirup', 'angostura']), ryst(),
          { tekst: 'Si drinken op gennem en finmasket sigte.' },
          { tekst: 'Hæld de kolde bobler i, og sæt mynten på kanten.', brug: ['prosecco'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'coupe', garniture: 'Myntekvist',
        ingredienser: [i('mynte', 8, 'blade'), ml('sort-te', 40), ml('lime', 20), ml('sirup', 25), ml('alkoholfri-bobler', 60, { top: true })],
        noter: [TE_NOTE, NUL_NOTE],
        trin: [
          maalOp(['mynte', 'sort-te', 'lime', 'sirup']), ryst(),
          { tekst: 'Si drinken op gennem en finmasket sigte.' },
          { tekst: 'Hæld de kolde bobler i, og sæt mynten på kanten.', brug: ['alkoholfri-bobler'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'lagret-rom', til: 'mørk rom', tekst: 'Tungere og mere karamel. Samme mål.', skab: 'moerk-rom' }],
    lektion: '7.1',
  },
  {
    id: 'hemingway-special', navn: 'Hemingway Special', ogsaa: ['Hemingway Daiquiri', 'Rom og grape'], ekstra: true, familie: 'Sour', svaerhed: 2,
    smag: { sur: 4, soed: 1, bitter: 2, staerk: 3, frisk: 5 },
    kort: 'En tør Daiquiri med grape. Næsten intet sukker.',
    hvorfor: 'Der er ingen sirup i. Den eneste sødme kommer fra maraschino og grape, så den er tør og meget frisk.',
    smagEfter: 'Den skal være syrlig. Er den for skarp til dig, så giv den 5 ml sirup.',
    versioner: {
      iba: {
        ...iba('hemingway-special'), metode: 'ryst', glas: 'coupe', garniture: 'Ingen',
        ingredienser: [ml('lys-rom', 60), ml('grapejuice', 40), ml('maraschino', 15), ml('lime', 15)],
        noter: ['IBA skriver kun "rom". Den lyse er skolens valg.', 'Grape kan ændre virkningen af en del slags medicin. Tager du medicin, så spørg på apoteket først.'],
        trin: [koelGlas, maalOp(['lys-rom', 'grapejuice', 'maraschino', 'lime']), ryst(), siOp],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'coupe', garniture: 'Limeskal',
        ingredienser: [ml('grapejuice', 60), ml('lime', 15), ml('kirsebaersaft', 10), ml('sirup', 15)],
        noter: ['Grape kan påvirke virkningen af nogle slags medicin. Spørg på apoteket, hvis du er i tvivl.'],
        trin: [koelGlas, maalOp(['grapejuice', 'lime', 'kirsebaersaft', 'sirup']), ryst(), siOp, skal('lime')],
      },
    },
    udskiftninger: [], lektion: '2.1',
  },
  /* ---------- Med whiskey, cognac og pisco ---------- */
  {
    id: 'penicillin', navn: 'Penicillin', ogsaa: ['Whisky, ingefær og honning'], ekstra: true, familie: 'Sour', svaerhed: 3,
    smag: { sur: 3, soed: 3, bitter: 1, staerk: 4, frisk: 3 },
    kort: 'Whisky, ingefær og honning med røg på toppen.',
    hvorfor: 'Ingefær varmer, og honningen dæmper. Den røgede whisky ligger øverst, så du dufter røg, før du smager citron.',
    smagEfter: 'Røg i næsen, ingefær i halsen. Er der for meget bid, så brug én skive ingefær mindre. Navnet er ikke en anbefaling fra lægen.',
    versioner: {
      iba: {
        ...iba('penicillin'), metode: 'ryst', glas: 'lavt', garniture: 'Kandiseret ingefær',
        ingredienser: [ml('skotsk-whisky', 60), ml('roeget-whisky', 7.5), ml('citron', 22.5), ml('honningsirup', 22.5), i('ingefaer', 3, 'stk', { navn: 'skive frisk ingefær', navnFlertal: 'skiver frisk ingefær' })],
        noter: ['IBA skriver to til tre skiver ingefær og bruger Lagavulin 16 på toppen. En anden røget whisky virker også.', HONNING_NOTE],
        trin: [
          { tekst: 'Mos ingefæren i shakeren.', brug: ['ingefaer'] },
          { tekst: 'Hæld den blandede whisky, citron og honningsirup i.', brug: ['skotsk-whisky', 'citron', 'honningsirup'] },
          ryst(),
          { tekst: 'Si drinken op gennem en finmasket sigte i et glas med frisk is.' },
          { tekst: 'Hæld den røgede whisky over bagsiden af en ske, så den bliver på toppen.', brug: ['roeget-whisky'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'lavt', garniture: 'Kandiseret ingefær',
        ingredienser: [i('ingefaer', 3, 'stk', { navn: 'skive frisk ingefær', navnFlertal: 'skiver frisk ingefær' }), ml('sort-te', 60), ml('citron', 22.5), ml('honningsirup', 25)],
        noter: ['Brug en røget te som lapsang souchong, hvis du kan få den. Så er røgen med.', TE_NOTE, HONNING_NOTE],
        trin: [
          { tekst: 'Mos ingefæren i shakeren.', brug: ['ingefaer'] },
          { tekst: 'Hæld resten i.', brug: ['sort-te', 'citron', 'honningsirup'] },
          ryst(), siPaaIs,
        ],
      },
    },
    udskiftninger: [{ fra: 'roeget-whisky', til: 'mere af den blandede whisky', tekst: 'Så mister du røgen, men drinken holder.', skab: 'skotsk-whisky' }],
    lektion: '2.1',
  },
  {
    id: 'new-york-sour', navn: 'New York Sour', ogsaa: ['Whiskey Sour med rødvin'], ekstra: true, familie: 'Sour', svaerhed: 2,
    smag: { sur: 3, soed: 3, bitter: 1, staerk: 4, frisk: 2 },
    kort: 'En Whiskey Sour med rødvin på toppen.',
    hvorfor: 'Vinen er lettere end resten og bliver liggende, hvis du hælder langsomt. Den giver tørhed og frugt, som whiskeyen kan lide.',
    smagEfter: 'Tør vin først, sour bagefter. Er vinen for barsk, så vælg en frugtigere næste gang.',
    versioner: {
      iba: {
        ...iba('new-york-sour'), metode: 'ryst', glas: 'lavt', garniture: 'Citronskal og et cocktailkirsebær',
        ingredienser: [ml('bourbon', 60), ml('sirup', 22.5), ml('citron', 30), lidtHvide(), ml('roedvin', 15)],
        noter: ['IBA skriver rye eller bourbon, og Shiraz eller Malbec som vin.', AEG_NOTE, SIRUP_NOTE],
        trin: [
          skumRyst(['bourbon', 'sirup', 'citron', 'aeg']), ryst(), siPaaIs,
          { tekst: 'Hæld vinen langsomt over bagsiden af en ske, så den lægger sig øverst.', brug: ['roedvin'] },
          { tekst: 'Pynt med citronskal og kirsebær.' },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'lavt', garniture: 'Citronskal',
        ingredienser: [ml('sort-te', 60), ml('sirup', 25), ml('citron', 25), lidtHvide(), ml('kirsebaersaft', 15)],
        noter: [TE_NOTE, AEG_NOTE],
        trin: [
          skumRyst(['sort-te', 'sirup', 'citron', 'aeg']), ryst(), siPaaIs,
          { tekst: 'Hæld kirsebærsaften langsomt over bagsiden af en ske.', brug: ['kirsebaersaft'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'bourbon', til: 'rye', tekst: 'Tørrere og mere krydret. Samme mål.', skab: 'rye' }],
    pynt: ['kirsebaer'], lektion: '2.1',
  },
  {
    id: 'irish-coffee', navn: 'Irish Coffee', ogsaa: ['Kaffe og whiskey'], ekstra: true, familie: 'Highball', svaerhed: 2,
    smag: { sur: 0, soed: 3, bitter: 3, staerk: 2, frisk: 0 },
    kort: 'Varm kaffe, whiskey og kold fløde.',
    hvorfor: 'Sukkeret søder, og det gør det også lettere at få fløden til at flyde. Du drikker den varme kaffe gennem den kolde fløde. Det er hele pointen.',
    smagEfter: 'Kold, så varm, så whiskey. Synker fløden, var den ikke pisket nok.',
    versioner: {
      iba: {
        ...iba('irish-coffee'), metode: 'byg', glas: 'cobbler', garniture: 'Ingen',
        ingredienser: [ml('irsk-whiskey', 50), ml('kaffe', 120), ml('floede', 50, { navn: 'kold fløde' }), i('sukker', 1, 'tsk')],
        noter: ['Brug et glas med hank, der kan tåle varme. Et almindeligt vinglas kan revne.', 'IBA skriver mindst en teske sukker.'],
        trin: [
          { tekst: 'Pisk fløden let. Den skal være tyk, men stadig kunne hældes.' },
          { tekst: 'Varm glasset med varmt vand, og hæld vandet ud.' },
          { tekst: 'Hæld varm kaffe, whiskey og sukker i, og rør, til sukkeret er væk.', brug: ['kaffe', 'irsk-whiskey', 'sukker'] },
          { tekst: 'Hæld fløden langsomt over bagsiden af en ske, så den bliver på toppen. Rør ikke.', brug: ['floede'] },
        ],
      },
      alkoholfri: {
        ...skolen, metode: 'byg', glas: 'cobbler', garniture: 'Ingen',
        ingredienser: [ml('kaffe', 150), i('sukker', 2, 'tsk'), ml('floede', 50, { navn: 'kold fløde' })],
        noter: ['Brug et glas med hank, der kan tåle varme.'],
        trin: [
          { tekst: 'Pisk fløden let. Den skal være tyk, men stadig kunne hældes.' },
          { tekst: 'Hæld varm kaffe og sukker i glasset, og rør, til sukkeret er væk.', brug: ['kaffe', 'sukker'] },
          { tekst: 'Hæld fløden langsomt over bagsiden af en ske.', brug: ['floede'] },
        ],
      },
    },
    udskiftninger: [{ fra: 'irsk-whiskey', til: 'bourbon', tekst: 'Sødere og mere vanilje. Så er den ikke irsk længere.', skab: 'bourbon' }],
    lektion: '1.3',
  },
  {
    id: 'alexander', navn: 'Alexander', ogsaa: ['Brandy Alexander', 'Cognac, kakao og fløde'], ekstra: true, familie: 'Martini', svaerhed: 1,
    smag: { sur: 0, soed: 4, bitter: 1, staerk: 3, frisk: 0 },
    kort: 'Cognac, kakao og fløde. En dessert med stilk.',
    hvorfor: 'Lige meget af hver. Fløden gør den blød, kakaoen gør den sød, og cognacen holder den fra at blive kakaomælk.',
    smagEfter: 'Blød og cremet. Er den for sød, så giv den 10 ml mere cognac.',
    versioner: {
      iba: {
        ...iba('alexander'), metode: 'ryst', glas: 'coupe', garniture: 'Revet muskatnød',
        ingredienser: [ml('cognac', 30), ml('kakaolikoer', 30), ml('floede', 30)],
        noter: ['IBA bruger en brun kakaolikør. En klar smager næsten ens, men drinken bliver lysere.'],
        trin: [koelGlas, maalOp(['cognac', 'kakaolikoer', 'floede']), ryst(15), siOp, { tekst: 'Riv lidt muskatnød over.' }],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'coupe', garniture: 'Revet muskatnød',
        ingredienser: [i('kakao', 2, 'tsk'), ml('vand', 30, { navn: 'varmt vand' }), ml('sirup-2-1', 20), ml('floede', 40)],
        trin: [
          { tekst: 'Rør kakao, varmt vand og sirup sammen uden klumper, og lad det køle af.', brug: ['kakao', 'vand', 'sirup-2-1'] },
          { tekst: 'Hæld kakao og fløde i shakeren.', brug: ['floede'] },
          ryst(15), siOp, { tekst: 'Riv lidt muskatnød over.' },
        ],
      },
    },
    udskiftninger: [], lektion: '1.3',
  },
  {
    id: 'pisco-sour', navn: 'Pisco Sour', ogsaa: ['Pisco og citron'], ekstra: true, familie: 'Sour', svaerhed: 3,
    smag: { sur: 4, soed: 3, bitter: 1, staerk: 4, frisk: 4 },
    kort: 'Druebrændevin, citron og et tykt lag skum.',
    hvorfor: 'En hel æggehvide giver et højt, fast skum. De sidste stænk bitters er til næsen, ikke til tungen.',
    smagEfter: 'Syrlig under et blødt låg. Er den for skarp, så giv den 5 ml mere sirup.',
    versioner: {
      iba: {
        ...iba('pisco-sour'), metode: 'ryst', glas: 'coupe', garniture: 'Et par stænk bitters på skummet',
        ingredienser: [ml('pisco', 60), ml('citron', 30), ml('sirup', 20), i('aeg', 1, 'stk', { valgfri: true, skoenMl: 30 })],
        noter: ['IBA har æggehviden med. Du kan undvære den, men så får du ikke skummet.', 'IBA drypper Amargo bitters på toppen. Angostura kan bruges.', AEG_NOTE, SIRUP_NOTE],
        trin: [koelGlas, skumRyst(['pisco', 'citron', 'sirup', 'aeg']), ryst(), siOp, { tekst: 'Dryp et par stænk bitters på skummet.' }],
      },
      alkoholfri: {
        ...skolen, metode: 'ryst', glas: 'coupe', garniture: 'Citronskal',
        ingredienser: [ml('druesaft', 60), ml('citron', 30), ml('sirup', 10), i('aeg', 1, 'stk', { valgfri: true, skoenMl: 30 })],
        noter: [AEG_NOTE],
        trin: [koelGlas, skumRyst(['druesaft', 'citron', 'sirup', 'aeg']), ryst(), siOp, skal('citron')],
      },
    },
    udskiftninger: [{ fra: 'pisco', til: 'cognac', tekst: 'Også lavet på druer, men med smag af fad. Samme mål.', skab: 'cognac' }],
    pynt: ['angostura'], lektion: '2.1',
  },
];
