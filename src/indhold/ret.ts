export type Problem = 'sur' | 'soed' | 'staerk' | 'tynd' | 'bitter' | 'flad';
export type Slags = 'sour' | 'roert' | 'lang';

export const problemer: [Problem, string][] = [
  ['sur', 'For sur'],
  ['soed', 'For sød'],
  ['staerk', 'For stærk'],
  ['tynd', 'For tynd'],
  ['bitter', 'For bitter'],
  ['flad', 'Flad'],
];
export const slags: [Slags, string][] = [
  ['sour', 'Med citrus'],
  ['roert', 'Rørt'],
  ['lang', 'Lang'],
];

/** Rettelserne gælder én drink. `goer` er det, man gør nu. `naeste` er det, man ændrer næste gang. */
export const rettelser: Record<Problem, Record<Slags, { goer: string; hvorfor: string; naeste: string }>> = {
  sur: {
    sour: { goer: 'Tilsæt 5 ml sirup 1:1. Rør, og smag.', hvorfor: 'Sødmen fjerner ikke syren, men den dækker over den. Mere spiritus hjælper ikke. Så er den bare sur og stærk.', naeste: 'Brug 5 ml mindre citrus, eller tag 5 ml mere sirup fra start.' },
    roert: { goer: 'Tilsæt 3 ml sirup. Rør, og smag.', hvorfor: 'En rørt drink har sjældent citrus i. Er den sur, er det ofte vermouthen, der er blevet for gammel.', naeste: 'Smag på vermouthen alene. Smager den af eddike, så køb en ny, og stil den på køl.' },
    lang: { goer: 'Tilsæt 5 ml sirup. Løft forsigtigt med barskeen, så boblerne overlever.', hvorfor: 'Bobler får syre til at virke skarpere, så en lang drink skal have lidt mere sødme, end du tror.', naeste: 'Skru 5 ml ned for citrussen.' },
  },
  soed: {
    sour: { goer: 'Tilsæt 5 ml citrus. Rør, og smag.', hvorfor: 'Syre skærer igennem sukker. Det er hurtigere end at prøve at tynde sødmen ud.', naeste: 'Brug 5 ml mindre sirup. Tjek også, at sirupen er 1:1 og ikke 2:1.' },
    roert: { goer: 'Tilsæt 5 ml af basisspiritussen og ét stænk bitters. Rør, og smag.', hvorfor: 'Uden citrus er det spiritus og bitterhed, der skal holde sødmen nede.', naeste: 'Brug 5 ml mindre sød vermouth eller halvt så meget sirup.' },
    lang: { goer: 'Tilsæt 5 ml citrus og 20 ml kold danskvand.', hvorfor: 'Syren retter balancen, og danskvandet letter den.', naeste: 'Brug mindre sirup, eller vælg en tørrere tonic eller mousserende vin.' },
  },
  staerk: {
    sour: { goer: 'Læg en isterning i, og rør i 10 sekunder. Er den stadig skarp, så giv den 5 ml citrus og 5 ml sirup.', hvorfor: 'Den mangler ofte vand. Hjælper det ikke, skal surt og sødt op sammen, så balancen bliver.', naeste: 'Ryst lidt længere, eller brug 10 ml mindre spiritus.' },
    roert: { goer: 'Rør 10-15 sekunder mere med is, og smag.', hvorfor: 'En rørt drink er stærk med vilje. Men den skal være kold og blød, og det kræver smeltevand.', naeste: 'Rør længere fra begyndelsen. Smag undervejs i stedet for at tælle.' },
    lang: { goer: 'Top op med 30 ml kold danskvand eller tonic.', hvorfor: 'Længden er hele idéen. Bobler tynder ud uden at gøre den kedelig.', naeste: 'Brug 40 ml spiritus i stedet for 50.' },
  },
  tynd: {
    sour: { goer: 'Tilsæt 10 ml spiritus, 5 ml citrus og 5 ml sirup.', hvorfor: 'Der er for meget vand i. Løft alle tre dele, ellers vælter balancen.', naeste: 'Brug friske, tørre isterninger, og si med det samme. Våd is giver vand fra første sekund.' },
    roert: { goer: 'Tilsæt 10 ml spiritus. Rør to-tre omgange, og si straks.', hvorfor: 'Den har stået for længe med isen. Vand kan ikke tages ud igen, så smagen må op.', naeste: 'Rør kortere, og brug større terninger.' },
    lang: { goer: 'Tilsæt 10 ml spiritus. Er der citrus i drinken, så giv den også 5 ml citrus og 5 ml sirup.', hvorfor: 'Bobler og smeltevand trækker i samme retning.', naeste: 'Fyld glasset helt op med is, og brug kold danskvand eller tonic. Så smelter der mindre.' },
  },
  bitter: {
    sour: { goer: 'Tilsæt 5 ml sirup og et lille nip salt. Rør, og smag.', hvorfor: 'Sødme runder bitterhed af, og salt dæmper den. Bitterheden kommer ofte fra citrus, der er presset for hårdt.', naeste: 'Pres citrussen blidere, og undgå det hvide på skallen.' },
    roert: { goer: 'Tilsæt 5 ml sød vermouth eller 3 ml sirup. Rør, og smag.', hvorfor: 'Sødmen giver bitterheden noget at læne sig op ad. Lidt mere smeltevand hjælper også.', naeste: 'Brug 5 ml mindre af den bitre likør, eller brug ét stænk bitters mindre.' },
    lang: { goer: 'Tilsæt 5 ml sirup og 5 ml citrus. Løft forsigtigt.', hvorfor: 'Tonic er bitter i forvejen, og mynte bliver bitter, hvis den er mast.', naeste: 'Tryk mynten let, eller prøv en mildere tonic.' },
  },
  flad: {
    sour: { goer: 'Tilsæt 5 ml citrus. Hjælper det ikke, så prøv et lille nip salt.', hvorfor: 'En kedelig drink mangler næsten altid syre. Salt giver ikke smag af salt, hvis nippet er lille nok.', naeste: 'Brug friskpresset saft, og ryst hårdere, så der kommer luft i.' },
    roert: { goer: 'Klem en citrusskal over glasset, og giv den ét stænk bitters.', hvorfor: 'Den mangler duft. Olien fra skallen rammer næsen, før drinken rammer tungen.', naeste: 'Brug en frisk vermouth, og hav altid en skal klar.' },
    lang: { goer: 'Top op med 30 ml frisk, kold danskvand, og klem lidt citrus i.', hvorfor: 'Boblerne er væk. De kan ikke røres frem igen, kun erstattes.', naeste: 'Hæld boblerne i til sidst, brug dem iskolde, og rør kun én gang.' },
  },
};
