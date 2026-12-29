export type SkabGruppe = 'flaske' | 'frisk' | 'basis' | 'pynt' | 'udstyr' | 'glas';

export interface Skabsvare {
  id: string;
  navn: string;
  gruppe: SkabGruppe;
  /** 6: flasker, der kun bruges i en enkelt eller to drinks. */
  trin?: 1 | 2 | 3 | 4 | 5 | 6;
  brug: string;
  erstat: string;
  opbevar: string;
}


const STUE = 'Tæt lukket, stående og væk fra sollys. Skal ikke på køl.';
const KOEL_VERMOUTH = 'På køl, når den er åbnet. Det er vin, og vin bliver træt. Smag på den efter en måned.';
const t = (id: string, navn: string, gruppe: SkabGruppe, brug: string, erstat: string, opbevar: string, trin?: Skabsvare['trin']): Skabsvare => ({ id, navn, gruppe, brug, erstat, opbevar, trin });

/** Det anbefalede barskab i rækkefølge. Hvilke drinks en vare indgår i, regnes ud fra opskrifterne. */
export const skab: Skabsvare[] = [
  t('lys-rom', 'Lys rom', 'flaske', 'Til sours og lange drinks med lime.', 'Lagret rom kan bruges, men giver mere vanilje og sødme.', STUE, 1),
  t('bourbon', 'Bourbon', 'flaske', 'Vanilje og eg. Kan både rystes og røres.', 'Rye, som er tørrere og mere krydret.', STUE, 1),
  t('gin', 'Gin', 'flaske', 'Enebær og urter. En London dry er det sikre valg.', 'Vodka kan bruges, men så forsvinder krydderiet.', STUE, 1),
  t('angostura', 'Angostura bitters', 'flaske', 'Krydderi i stænk. En flaske rækker længe.', 'En anden aromatisk bitters.', 'Ved stuetemperatur. Den holder længe.', 1),
  t('soed-vermouth', 'Sød vermouth', 'flaske', 'Sødme og urter i rørte drinks.', 'Der er ikke nogen god erstatning.', KOEL_VERMOUTH, 2),
  t('toer-vermouth', 'Tør vermouth', 'flaske', 'Gør en martini til andet end kold gin.', 'Tør sherry kan bruges. Den er mere nøddeagtig.', KOEL_VERMOUTH, 2),
  t('campari', 'Campari', 'flaske', 'Bitter og sød på samme tid.', 'Aperol er mildere og sødere.', STUE, 2),
  t('tequila', 'Tequila blanco', 'flaske', 'Køb en med 100 % agave på etiketten.', 'Mezcal, hvis du kan lide røg.', STUE, 3),
  t('triple-sec', 'Triple sec', 'flaske', 'Appelsinlikør. Står for sødmen i flere sours.', 'En anden appelsinlikør. Smag på sødmen først.', STUE, 3),
  t('cognac', 'Cognac', 'flaske', 'Frugt og fad. Du behøver ikke den dyre.', 'En anden druebrandy.', STUE, 3),
  t('vodka', 'Vodka', 'flaske', 'Styrke uden ret meget smag.', 'Lys rom, hvis drinken gerne må få lidt sødme.', STUE, 4),
  t('kaffelikoer', 'Kaffelikør', 'flaske', 'Sødme og kaffe i én flaske.', 'Mere espresso og sirup. Så får du mindre dybde.', STUE, 4),
  t('aperol', 'Aperol', 'flaske', 'Bitter appelsin i den blide ende.', 'Campari. Brug mindre af den.', STUE, 4),
  t('prosecco', 'Prosecco', 'flaske', 'Vælg en tør. Resten af drinken har sødme nok.', 'En anden tør mousserende vin.', 'På køl. Brug den samme dag eller dagen efter, også med prop i.', 4),
  t('rye', 'Rye whiskey', 'flaske', 'Tør og krydret. Giver Manhattan i original udgave.', 'Bourbon. Den er rundere og sødere.', STUE, 5),
  t('moerk-rom', 'Mørk rom', 'flaske', 'Karamel og krydderi. Til Dark ’n’ Stormy og Mai Tai.', 'Lagret rom. Den er lettere.', STUE, 5),
  t('lagret-rom', 'Lagret rom', 'flaske', 'Mellem lys og mørk. Giver dybde i en Mai Tai.', 'Mørk rom.', STUE, 5),
  t('absint', 'Absint', 'flaske', 'Til at skylle glasset i en Sazerac. Køb den mindste flaske.', 'Pastis. Den er sødere.', STUE, 5),
  t('peychaud', 'Peychaud’s bitters', 'flaske', 'Anis og kirsebær i stænk.', 'Angostura. Brug lidt mindre.', 'Ved stuetemperatur. Den holder længe.', 5),
  t('benedictine', 'Bénédictine', 'flaske', 'Sød urtelikør. Bruges i små mål.', 'Der er ikke nogen god erstatning.', STUE, 5),
  t('limoncello', 'Limoncello', 'flaske', 'Sød citronlikør lavet på skal. Til spritz.', 'Der er ikke nogen god erstatning.', 'I fryseren eller på køl, så er den klar til brug.', 5),
  t('hvidvin', 'Tør hvidvin', 'flaske', 'Til hvidvinsspritz. Vælg en, du også gerne drikker ren.', 'Tør rosé.', 'På køl med prop i. Bedst inden for et par dage.', 5),
  t('cachaca', 'Cachaça', 'flaske', 'Brasiliansk spiritus af sukkerrør. Til Caipirinha.', 'Lys rom. Så hedder drinken noget andet, men den virker.', STUE, 5),
  t('solbaerlikoer', 'Solbærlikør', 'flaske', 'Kaldes også crème de cassis. Til Kir.', 'Hindbærsirup. Brug lidt mindre.', 'På køl, når den er åbnet. Så holder frugten længst.', 5),
  t('vaniljevodka', 'Vaniljevodka', 'flaske', 'Til Porn Star Martini.', 'Almindelig vodka og lidt vaniljesukker.', STUE, 6),
  t('passionslikoer', 'Passionsfrugtlikør', 'flaske', 'Til Porn Star Martini.', 'Der er ikke nogen god erstatning.', STUE, 6),
  t('ferskenlikoer', 'Ferskenlikør', 'flaske', 'Kaldes også peach schnapps. Til Sex on the Beach.', 'Ferskenpuré. Så bliver drinken lettere.', STUE, 6),
  t('maraschino', 'Maraschino', 'flaske', 'Tør kirsebærlikør. Ikke det samme som lagen fra kirsebærglasset.', 'Der er ikke nogen god erstatning.', STUE, 6),
  t('violetlikoer', 'Violetlikør', 'flaske', 'Kaldes også crème de violette. Til Aviation, i dråber.', 'Der er ikke nogen god erstatning.', STUE, 6),
  t('chartreuse', 'Grøn Chartreuse', 'flaske', 'Kraftig urtelikør. Til Last Word.', 'Der er ikke nogen god erstatning.', STUE, 6),
  t('lillet', 'Lillet Blanc', 'flaske', 'Aromatiseret hvidvin. Til Vesper.', 'Tør vermouth.', 'På køl, når den er åbnet. Det er vin.', 6),
  t('kakaolikoer', 'Kakaolikør', 'flaske', 'Kaldes også crème de cacao. Til Alexander.', 'Der er ikke nogen god erstatning.', STUE, 6),
  t('brombaerlikoer', 'Brombærlikør', 'flaske', 'Kaldes også crème de mûre. Til Bramble.', 'Solbærlikør.', STUE, 6),
  t('hindbaerlikoer', 'Hindbærlikør', 'flaske', 'Til French Martini.', 'Solbærlikør.', STUE, 6),
  t('kirsebaerlikoer', 'Kirsebærlikør', 'flaske', 'Mørk og sød. Til Singapore Sling.', 'Der er ikke nogen god erstatning.', STUE, 6),
  t('irsk-whiskey', 'Irsk whiskey', 'flaske', 'Mild og rund. Til Irish Coffee.', 'Bourbon. Den er sødere.', STUE, 6),
  t('skotsk-whisky', 'Skotsk whisky (blandet)', 'flaske', 'Til Penicillin. Du behøver ikke den dyre.', 'Der er ikke nogen god erstatning.', STUE, 6),
  t('roeget-whisky', 'Røget whisky', 'flaske', 'En single malt fra Islay. En teskefuld på toppen er nok.', 'Mere af den blandede. Så mister du røgen.', STUE, 6),
  t('pisco', 'Pisco', 'flaske', 'Druebrændevin fra Peru eller Chile. Til Pisco Sour.', 'Cognac. Den smager af fad.', STUE, 6),
  t('roedvin', 'Rødvin', 'flaske', 'En frugtig. Til New York Sour.', 'Der er ikke nogen god erstatning.', 'Med prop i, på køl. Drik resten inden for et par dage.', 6),
  t('irsk-floedelikoer', 'Irsk flødelikør', 'flaske', 'Baileys og lignende. Til B-52 og Baby Guinness.', 'Der er ikke nogen god erstatning.', 'Følg etiketten, når den er åbnet. Der er fløde i.', 6),
  t('jaegermeister', 'Jägermeister', 'flaske', 'Tysk urtelikør. Til Jägerbomb, eller iskold for sig selv.', 'Der er ikke nogen god erstatning.', 'I fryseren.', 6),
  t('blaa-curacao', 'Blå curaçao', 'flaske', 'Appelsinlikør med blå farve. Til Isbjørn.', 'Triple sec. Så er drinken bare ikke blå.', STUE, 6),
  t('karamelvodka', 'Karamelvodka', 'flaske', 'Fx Cuba Caramel. Til Champagnebrus, Laber Larve og Cuba Dumle. Tåler du ikke mælk, så læs etiketten.', 'Vaniljevodka.', STUE, 6),
  t('pisang-ambon', 'Pisang Ambon', 'flaske', 'Grøn bananlikør. Til Kung Fu.', 'En anden bananlikør.', STUE, 6),
  t('pernod', 'Pernod', 'flaske', 'Fransk anisspiritus. Til Kongen af Danmark.', 'En anden pastis, fx Ricard.', STUE, 6),
  t('sambuca', 'Sambuca', 'flaske', 'Sød anislikør. Til Slippery Nipple og Flatliner.', 'Der er ikke nogen god erstatning.', STUE, 6),
  t('galliano', 'Galliano Vanilla', 'flaske', 'Gul vaniljelikør. Til Hot Shot.', 'Der er ikke nogen god erstatning.', STUE, 6),

  t('lime', 'Lime', 'frisk', 'Presses, lige før du skal bruge den.', 'Citron, men drinken skifter karakter. Saft på flaske er ikke det samme.', 'Hele på køl. Presset saft smager bedst samme dag.'),
  t('citron', 'Citron', 'frisk', 'Saft til syre, skal til duft.', 'Lime, men drinken skifter karakter.', 'Hele på køl. Vask den, hvis du skal bruge skallen.'),
  t('appelsin', 'Appelsin', 'frisk', 'Skal til duft og saft til Mimosa og Garibaldi.', 'Citronskal i drinks med whiskey.', 'På køl. Vask den, hvis du skal bruge skallen.'),
  t('mynte', 'Mynte', 'frisk', 'Trykkes let, aldrig til mos.', 'Der er ikke nogen god erstatning. Basilikum giver en anden, men fin drink.', 'I et glas vand på køl eller som en potte i vinduet.'),
  t('aeg', 'Æg (valgfrit)', 'frisk', 'Hviden giver skum. Vælg pasteuriseret.', 'Lage fra kikærter.', 'På køl. Følg datoen på pakken.'),
  t('fersken', 'Fersken', 'frisk', 'Blendes og sies til puré.', 'Fersken på dåse uden lagen, eller færdig puré.', 'Modne på køl. Puré holder sig bedst samme dag.'),
  t('agurk', 'Agurk', 'frisk', 'Skiver til lange, milde drinks.', 'Der er ikke nogen god erstatning.', 'På køl.'),
  t('floede', 'Piskefløde', 'frisk', 'Til White Russian, Alexander og Irish Coffee.', 'Sødmælk. Så bliver drinken tyndere.', 'På køl. Følg datoen på pakken.'),
  t('basilikum', 'Basilikum', 'frisk', 'Til Gin Basil Smash. Skal være helt frisk.', 'Mynte giver en anden, men god drink.', 'I et glas vand på bordet. Den kan ikke lide køleskabet.'),
  t('passionsfrugt', 'Passionsfrugt', 'frisk', 'Skrab kødet ud, og si kernerne fra.', 'Færdig, usødet puré.', 'Ved stuetemperatur, til skallen er rynket. Så på køl.'),
  t('ingefaer', 'Frisk ingefær', 'frisk', 'Skæres i skiver og moses. Til Penicillin.', 'Der er ikke nogen god erstatning.', 'På køl eller i fryseren.'),
  t('aeble', 'Æble', 'frisk', 'I tern til rød sangria. Vælg et syrligt.', 'En pære.', 'På køl.'),
  t('espresso', 'Espresso eller stærk kaffe', 'frisk', 'Skal være frisk, ellers skummer den dårligt.', 'Meget stærk stempelkaffe.', 'Bryg den, når du skal bruge den.'),

  t('sukker', 'Sukker', 'basis', 'Til sirup. Har du sukker og vand, har du sirup.', 'Rørsukker går fint. Det giver mere smag og farve.', 'Tørt. Færdig sirup skal på køl.'),
  t('danskvand', 'Danskvand', 'basis', 'Giver længde og bobler.', 'Et andet mousserende vand uden smag.', 'På køl, også før du åbner den.'),
  t('tonic', 'Tonic', 'basis', 'Køb små flasker. En halv gammel tonic er flad.', 'Der er ikke nogen god erstatning.', 'På køl, også før du åbner den.'),
  t('hyldeblomst', 'Hyldeblomstsaft', 'basis', 'Koncentreret saft. Giver sødme og duft i en Hugo Spritz.', 'Hyldeblomstlikør. Så bliver drinken stærkere.', 'På køl, når den er åbnet. Følg datoen på flasken.'),
  t('ingefaeroel', 'Ginger beer', 'basis', 'Stærk ingefærsodavand.', 'Ginger ale. Den er mildere og sødere.', 'På køl, også før du åbner den.'),
  t('grapesodavand', 'Grapesodavand', 'basis', 'Til Paloma. Vælg en med rød grape.', 'Grapejuice og danskvand, halvt af hver, og lidt sirup.', 'På køl, også før du åbner den.'),
  t('tranebaerjuice', 'Tranebærjuice', 'basis', 'Farve og lidt tørhed. Se på etiketten, hvor sød den er.', 'Der er ikke nogen god erstatning.', 'På køl, når den er åbnet.'),
  t('ananasjuice', 'Ananasjuice', 'basis', 'Sødme og blid syre.', 'Frisk ananas, blendet og siet.', 'På køl, når den er åbnet.'),
  t('kokoscreme', 'Kokoscreme (sødet)', 'basis', 'Til Piña Colada. Ikke det samme som kokosmælk.', 'Kokosmælk og sirup. Den bliver tyndere.', 'På køl i en lukket bøtte, når dåsen er åbnet.'),
  t('mandelsirup', 'Mandelsirup', 'basis', 'Kaldes også orgeat. Til Mai Tai.', 'Der er ikke nogen god erstatning.', 'På køl, når den er åbnet. Ryst den før brug.'),
  t('grenadine', 'Grenadine', 'basis', 'Rød sirup med granatæble. Synker til bunds.', 'Hindbærsirup.', 'På køl, når den er åbnet.'),
  t('hindbaersirup', 'Hindbærsirup', 'basis', 'Sødme og frugt i samme flaske.', 'Kog hindbær med lige dele sukker og vand, og si det.', 'På køl, når den er åbnet.'),
  t('honning', 'Honning', 'basis', 'Røres ud med lige så meget varmt vand, så den kan blandes.', 'Sirup. Så mister du smagen af blomster.', 'Ved stuetemperatur. Færdig honningsirup skal på køl.'),
  t('agavesirup', 'Agavesirup', 'basis', 'Til Tommy’s Margarita. Sødere end sukkersirup.', 'Honningsirup.', 'Ved stuetemperatur, tæt lukket.'),
  t('grapejuice', 'Grapejuice', 'basis', 'Tør og let bitter. Til Sea Breeze og Hemingway Special.', 'En presset grapefrugt.', 'På køl, når den er åbnet.'),
  t('cola', 'Cola', 'basis', 'Til Cuba Libre og Long Island Iced Tea.', 'Der er ikke nogen god erstatning.', 'På køl, og åbn den først, når du skal bruge den.'),
  t('tomatjuice', 'Tomatjuice', 'basis', 'Til Bloody Mary. Vælg en tyk.', 'Der er ikke nogen god erstatning.', 'På køl, når den er åbnet.'),
  t('worcestersauce', 'Worcestersauce', 'basis', 'Salt og syrlig. Indeholder som regel fisk.', 'Lidt sojasauce. Så er der soja og som regel hvede i.', 'I skabet. Den holder længe.'),
  t('tabasco', 'Tabasco', 'basis', 'Styrke i dråber til Bloody Mary og Flatliner.', 'En anden stærk sauce.', 'I skabet.'),
  t('vaniljesukker', 'Vaniljesukker', 'basis', 'Til Porn Star Martini.', 'Sukker og korn fra en vaniljestang.', 'Tørt og tæt lukket.'),
  t('ferskenjuice', 'Ferskenjuice', 'basis', 'Eller fersken-nektar. Til hvid sangria.', 'Ferskenpuré, tyndet med vand.', 'På køl, når den er åbnet.'),
  t('citronsodavand', 'Citronsodavand', 'basis', 'Sprite, 7 Up og lignende. Til Astronaut og Green Tea Shot.', 'Danskvand og lidt sirup.', 'På køl, og åbn den først, når du skal bruge den.'),
  t('mangosirup', 'Mangosirup', 'basis', 'Til Mild Gin Hass.', 'Mangojuice og lidt sukker.', 'På køl, når den er åbnet.'),
  t('abrikossirup', 'Abrikossirup', 'basis', 'Til Laber Larve.', 'Abrikosmarmelade, rørt ud i lidt varmt vand.', 'På køl, når den er åbnet.'),
  t('appelsinsodavand', 'Appelsinsodavand', 'basis', 'Til Mild Filur.', 'Appelsinsaft og danskvand. Så er den mere syrlig.', 'På køl, og åbn den først, når du skal bruge den.'),
  t('kakaomaelk', 'Kakaomælk', 'basis', 'Fx Cocio. Til Lumumba og Cuba Dumle.', 'Mælk rørt op med kakao og sukker.', 'På køl.'),
  t('roed-sodavand', 'Rød sodavand', 'basis', 'Hindbærsodavand. Til Kongen af Danmark, Brandbil og andre røde drinks.', 'Hindbærsirup og danskvand.', 'På køl, og åbn den først, når du skal bruge den.'),
  t('ribsbrus', 'Ribssodavand', 'basis', 'Til Wild Wild West. Fx Vildbrus Ribs.', 'Ribssaft og danskvand.', 'På køl.'),
  t('havtornbrus', 'Havtornsodavand', 'basis', 'Til Havtorn. Fx Vildbrus Havtorn.', 'Havtornsaft og danskvand.', 'På køl.'),
  t('jordbaeris', 'Jordbæris', 'basis', 'En frugtis til Wild Wild West.', 'En kugle jordbærsorbet eller frosne jordbær.', 'I fryseren.'),
  t('havtornis', 'Havtornis', 'basis', 'En frugtis til Havtorn.', 'En kugle havtornsorbet.', 'I fryseren.'),
  t('energidrik', 'Energidrik', 'basis', 'Til Jägerbomb.', 'Der er ikke nogen god erstatning.', 'På køl.'),
  t('agurkelage', 'Agurkelage', 'basis', 'Lagen fra et glas syltede agurker. Til Pickleback.', 'Lage fra oliven.', 'På køl i glasset.'),
  t('sort-te', 'Sort te', 'basis', 'Giver bid i de alkoholfri udgaver.', 'Rooibos. Den er rundere og uden koffein.', 'Tørt og lukket.'),
  t('groen-te', 'Grøn te', 'basis', 'Til den alkoholfri Green Tea Shot.', 'Hvid te.', 'Tørt og lukket.'),
  t('enebaer', 'Tørrede enebær', 'basis', 'Koges til te i de alkoholfri udgaver af gindrinks.', 'Der er ikke nogen god erstatning.', 'Tørt og lukket.'),
  t('kirsebaersaft', 'Kirsebærsaft', 'basis', 'Usødet. Til de alkoholfri udgaver af de røde drinks.', 'Tranebærjuice. Den er mere syrlig.', 'På køl, når den er åbnet.'),
  t('druesaft', 'Hvid druesaft', 'basis', 'Til alkoholfri udgaver med hvid vermouth.', 'Æblejuice.', 'På køl, når den er åbnet.'),
  t('alkoholfri-bitter', 'Alkoholfri bitter', 'basis', 'Til alkoholfri Negroni og lignende.', 'Der er ikke nogen god erstatning.', 'På køl, når den er åbnet.'),
  t('alkoholfri-bobler', 'Alkoholfri bobler', 'basis', 'Til de alkoholfri spritzer.', 'Danskvand. Så er den mindre sød.', 'På køl, også før du åbner den.'),
  t('stjerneanis', 'Stjerneanis', 'basis', 'Lakridssmag uden alkohol.', 'Fennikelfrø.', 'Tørt og lukket.'),
  t('kakao', 'Kakaopulver', 'basis', 'Usødet. Til den alkoholfri Alexander.', 'Mørk chokolade, smeltet.', 'Tørt og lukket.'),
  t('brombaer', 'Brombær', 'frisk', 'Til den alkoholfri Bramble.', 'Hindbær.', 'På køl. Frosne kan også bruges.'),
  t('salt', 'Salt', 'basis', 'Til saltkant, og et nip kan vække en flad drink.', 'Flagesalt, men det sidder dårligere på kanten.', 'Tørt.'),
  t('is', 'Isterninger', 'basis', 'Til alle drinks. Lav flere, end du tror.', 'Der er ikke nogen erstatning. Uden is er der ingen drink.', 'I en lukket pose i fryseren, så den ikke smager af naboen.'),

  t('kirsebaer', 'Cocktailkirsebær', 'pynt', 'Til whiskeydrinks.', 'Appelsinskal, eller ingenting.', 'På køl, når glasset er åbnet.'),
  t('hindbaer', 'Hindbær', 'pynt', 'Til Clover Club og Hindbær Spritz.', 'Ingenting.', 'På køl eller i fryseren.'),
  t('oliven', 'Grønne oliven', 'pynt', 'Til Dry Martini.', 'Citronskal.', 'På køl i lagen.'),
  t('toerret-appelsin', 'Tørrede appelsinskiver', 'pynt', 'Til Havtorn.', 'En frisk appelsinskive.', 'Tørt og tæt lukket.'),
  t('toerret-havtorn', 'Tørret havtorn', 'pynt', 'Til Havtorn.', 'Ingenting.', 'Tørt og tæt lukket.'),
  t('kaffeboenner', 'Kaffebønner', 'pynt', 'Tre på skummet i en Espresso Martini.', 'Ingenting. Den smager ens.', 'Tørt og lukket.'),

  t('shaker', 'Shaker', 'udstyr', 'Til drinks med citrus, æg eller kaffe.', 'Et syltetøjsglas med tætsluttende låg.', 'Skilt ad, så den tørrer.'),
  t('maalebaeger', 'Målebæger', 'udstyr', 'Det første, du bør købe.', 'En køkkenvægt kan bruges til saft og sirup.', 'Tæt på flaskerne, så du får det brugt.'),
  t('barske', 'Barske', 'udstyr', 'Til at røre roligt langs kanten.', 'En lang teske.', 'I skuffen.'),
  t('si', 'Si', 'udstyr', 'Holder isen tilbage.', 'En sigte eller et låg på klem.', 'I skuffen.'),
  t('sigte', 'Finmasket sigte', 'udstyr', 'Fanger små isstumper og mynte.', 'Undvær den. Drinken får bare lidt is på toppen.', 'I skuffen.'),
  t('citruspresser', 'Citruspresser', 'udstyr', 'Mere saft og mindre bøvl.', 'En gaffel og lidt vilje.', 'Skyl den med det samme.'),
  t('skraeller', 'Skræller', 'udstyr', 'Til citrusskal uden for meget af det hvide.', 'En skarp kniv og ro på.', 'I skuffen.'),
  t('muddler', 'Muddler', 'udstyr', 'Til at trykke mynte og sukker.', 'Bagenden af en træske.', 'I skuffen.'),

  t('glas-lavt', 'Lavt glas', 'glas', 'Til drinks på is.', 'Et almindeligt vandglas.', 'I skabet. Køl det, før du bruger det.'),
  t('glas-hoejt', 'Højt glas', 'glas', 'Til lange drinks med bobler.', 'Et stort vandglas.', 'I skabet.'),
  t('glas-coupe', 'Coupe', 'glas', 'Til drinks uden is.', 'Et lille vinglas.', 'I fryseren et kvarter, før du skal bruge det.'),
  t('glas-shot', 'Shotglas', 'glas', 'Til shots. De fleste rummer 3 til 5 cl.', 'Et lille snapseglas.', 'I fryseren.'),
  t('kande', 'Kande', 'glas', 'Til at blande til flere. Den skal kunne rumme halvanden til to liter.', 'En stor skål og en øse.', 'I skabet.'),
  t('glas-vin', 'Vinglas', 'glas', 'Til spritz.', 'Et stort vandglas.', 'I skabet.'),
];

export const findSkabsvare = (id: string) => skab.find((v) => v.id === id);

/** Opskrifternes varer oversat til det, man har i skabet. null: skal aldrig købes. */
const oversaet: Record<string, string | null> = { sirup: 'sukker', 'sirup-2-1': 'sukker', honningsirup: 'honning', kaffe: 'espresso', appelsinjuice: 'appelsin', vand: null, 'enebaer-te': 'enebaer' };
export const tilSkab = (vare: string): string | null => (Object.hasOwn(oversaet, vare) ? oversaet[vare]! : vare);
