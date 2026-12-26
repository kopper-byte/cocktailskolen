import type { Modul } from '../typer';

export const modul4: Modul = {
  nr: 4,
  titel: 'Rørt',
  kort: 'Koldt, blankt og stille. Her kan du ikke gemme dig bag citron.',
  drinks: ['manhattan', 'dry-martini'],
  lektioner: [
    {
      id: '4.1',
      titel: 'Hvorfor vi rører',
      minutter: 7,
      pointen: 'Du rører, når drinken skal være kold og glat, men ikke luftig.',
      hvorfor: [
        'En drink af lutter klare dele har ikke brug for luft. Den skal ligge tungt og glat på tungen. Ryster du den, bliver den uklar, og boblerne gør den tynd i munden. Den er ikke ødelagt, men den er en anden drink.',
        'Når du [[rører|omroering]], glider isen rundt i væsken uden at gå i stykker. Det køler langsommere end at ryste, så du skal bruge mere tid: cirka 30 sekunder i stedet for 12.',
        'Hold skeen langs kanten, og lad isen følge med rundt som én samlet klump. Larmer det, går det for hurtigt. Et [[røreglas|roereglas]] er rart, men et stort syltetøjsglas ved ikke, at det ikke er et.',
      ],
      proev: {
        brug: 'Et stort glas, en lang ske, is og 90 ml kold te uden mælk.',
        trin: [
          'Fyld glasset to tredjedele med is, og hæld teen over.',
          'Sæt skeen ned langs kanten, til den rører bunden.',
          'Skub isen rundt i 30 sekunder. Skeens bagside skal følge glasset.',
          'Si op, og hold glasset op mod lyset.',
        ],
        note: 'Er det svært, så øv uden is først. Bevægelsen kommer fra fingrene, ikke fra armen.',
      },
      smag: ['Væsken skal være helt klar uden bobler på toppen.', 'Hør efter. En god omrøring er næsten lydløs.'],
      fejl: { fejl: 'Du pisker rundt, som om det var kagedej.', ret: 'Sæt farten ned, til isen glider uden at klirre. Giv det tid i stedet for kræfter.' },
      quiz: [
        {
          tekst: 'Hvorfor røres en Manhattan?',
          svar: [
            { tekst: 'Fordi whiskey ikke tåler at blive rystet', forklaring: 'Whiskeyen har det fint. Det er fornemmelsen i munden, det handler om.' },
            { tekst: 'Fordi den skal være klar og glat', rigtigt: true, forklaring: 'Der er intet citrus, der kræver rystning, og luft gør den tynd i munden.' },
            { tekst: 'Fordi det går hurtigere', forklaring: 'Det går langsommere. Du skal bruge cirka 30 sekunder.' },
          ],
        },
        {
          tekst: 'Hvordan lyder en god omrøring?',
          svar: [
            { tekst: 'Næsten lydløs', rigtigt: true, forklaring: 'Så glider isen rundt samlet. Klirrer den, går den i stykker og smelter for hurtigt.' },
            { tekst: 'Som en opvaskemaskine', forklaring: 'Så går det for stærkt, og isen bliver slået i stykker.' },
            { tekst: 'Det er ligegyldigt', forklaring: 'Lyden fortæller dig, om isen glider eller bliver knust.' },
          ],
        },
        {
          tekst: 'Du ryster en Dry Martini. Hvad sker der?',
          svar: [
            { tekst: 'Ingenting', forklaring: 'Du kan både se og mærke forskellen.' },
            { tekst: 'Den kan ikke drikkes', forklaring: 'Det kan den sagtens. Nogle foretrækker den sådan.' },
            { tekst: 'Den bliver uklar og lettere i munden', rigtigt: true, forklaring: 'Det er luft og små isflager. Smag og behag, men nu ved du, hvad du vælger.' },
          ],
        },
      ],
    },
    {
      id: '4.2',
      titel: 'Fortynding',
      minutter: 10,
      pointen: 'Vandet fra isen er en ingrediens, og du bestemmer mængden med uret.',
      hvorfor: [
        'Spiritus direkte fra flasken er skarp. Lidt [[vand|fortynding]] dæmper alkoholen, og så kan du smage det, der gemte sig bag den. For meget vand, og du kan ikke smage noget.',
        'Som tommelfingerregel regner appen med, at omrøring giver cirka 20-25 % ekstra vand, og rystning cirka 25-30 %. Det er skøn. Våd is og små terninger giver mere.',
        'De første sekunder sker der mest, for da er forskellen på is og drink størst. Så går det langsommere. Et sted mellem 20 og 40 sekunder ligger det punkt, hvor du synes, den er bedst. Det skal du finde selv, og det gør du nu.',
      ],
      proev: {
        brug: 'Et stort glas, is, ur, målebæger, fem teskeer og enten én af skolens Manhattan eller 90 ml stærk te med 5 ml sirup.',
        trin: [
          'Mål væsken op, og smag en teske, før der kommer is i.',
          'Kom is i, og rør i 10 sekunder. Smag en teske.',
          'Rør videre, til der er gået 20 sekunder i alt. Smag igen.',
          'Smag igen efter 30 og efter 45 sekunder i alt.',
          'Si resten op, og mål den. Læg de fem teskeer til, cirka 25 ml. Det, der er over din startmængde, er vand.',
          'Skriv ned, hvornår den var bedst.',
        ],
        note: 'Det er én drink fordelt på mange smagsprøver. Der er ingen grund til at lave to.',
      },
      smag: ['10 sekunder: Den brænder stadig og er lunken i midten.', '20-30 sekunder: Den bliver blødere, og der kommer nye smage frem.', '45 sekunder: Den er meget kold. Er den også blevet tynd, har du fundet din grænse.'],
      fejl: { fejl: 'Du stopper, så snart glasset er koldt udenpå, og drinken er stadig skarp.', ret: 'Smag i stedet for at gætte. Er den skarp, så rør 10 sekunder mere.' },
      quiz: [
        {
          tekst: 'Hvad gør lidt vand ved en stærk drink?',
          svar: [
            { tekst: 'Åbner smagen og dæmper alkoholen', rigtigt: true, forklaring: 'Når den ikke brænder, kan du smage det andet.' },
            { tekst: 'Ødelægger den', forklaring: 'Kun hvis der er for meget. Uden vand er den skarp.' },
            { tekst: 'Gør den sødere', forklaring: 'Der kommer ikke mere sukker i. Men du lægger mere mærke til det sukker, der er.' },
          ],
        },
        {
          tekst: 'Hvornår smelter der mest is?',
          svar: [
            { tekst: 'Lige hurtigt hele vejen', forklaring: 'Nej, det aftager. Jo koldere drinken er, jo langsommere smelter isen.' },
            { tekst: 'Til sidst', forklaring: 'Da er drinken kold, og isen har næsten ikke mere at køle.' },
            { tekst: 'I de første sekunder', rigtigt: true, forklaring: 'Da er drinken varmest, og isen arbejder hårdest.' },
          ],
        },
        {
          tekst: 'Din is ligger i en skål og er blevet våd. Hvad gør du?',
          svar: [
            { tekst: 'Rører lidt kortere og smager undervejs', rigtigt: true, forklaring: 'Der er allerede vand på isen. Bedst er det at hælde vandet fra først.' },
            { tekst: 'Rører længere', forklaring: 'Så får du både vandet på isen og en masse mere.' },
            { tekst: 'Bruger mindre is', forklaring: 'Så bliver drinken ikke kold nok. Mængden af is er ikke problemet.' },
          ],
        },
      ],
    },
    {
      id: '4.3',
      titel: 'Vermouth, og hvorfor den skal på køl',
      minutter: 8,
      pointen: 'Vermouth er vin, så behandl den som vin.',
      hvorfor: [
        '[[Vermouth|vermouth]] er vin med urter og lidt ekstra spiritus. Alkoholen hjælper på holdbarheden, men den er stadig langt svagere end gin eller whiskey. Når flasken er åben, får luften fat, og smagen bliver flad og trist.',
        'Kulde bremser det. På køl og med proppen i holder den sig god i nogle uger. Smag på den efter en måned. På en hylde i stuen går det hurtigere, og det er dér, de fleste flasker står.',
        'I skolens Manhattan er en tredjedel af drinken vermouth. Er den træt, er drinken træt. Køb hellere små flasker, og skriv datoen på, når du åbner. En gammel vermouth kan stadig bruges i en sovs.',
      ],
      proev: {
        brug: 'En åben vermouth, to små glas, film og et køleskab.',
        trin: [
          'Hæld 15 ml vermouth i hvert glas.',
          'Dæk det ene til, og stil det på køl. Lad det andet stå åbent på køkkenbordet.',
          'Vent til i morgen. Lad det kolde glas få samme temperatur som det andet.',
          'Duft til begge, og smag en lille tår af hver.',
          'Skriv dato på flasken, og stil den på køl.',
        ],
        note: 'Uden alkohol kan du gøre det samme med hvid druesaft. Forskellen er mindre, men den er der.',
      },
      smag: ['Den friske dufter af urter, frugt og krydderi.', 'Den, der stod fremme, er fladere og kan minde om sherry eller æbleskrog.'],
      fejl: { fejl: 'Flasken har stået på hylden siden sidste jul.', ret: 'Smag på den alene. Smager den fladt eller af eddike, så køb en ny, og stil den på køl.' },
      quiz: [
        {
          tekst: 'Hvorfor skal vermouth på køl, når gin ikke skal?',
          svar: [
            { tekst: 'Fordi den skal være kold i drinken', forklaring: 'Det hjælper lidt, men isen klarer kulden. Det handler om holdbarhed.' },
            { tekst: 'Fordi den er vin og tager skade af luft', rigtigt: true, forklaring: 'Gin er stærk nok til at klare sig. Vermouth er ikke.' },
            { tekst: 'Fordi den ellers eksploderer', forklaring: 'Der er ingen bobler i. Den bliver bare trist.' },
          ],
        },
        {
          tekst: 'Din Manhattan smager fladt. Hvad undersøger du først?',
          svar: [
            { tekst: 'Vermouthen', rigtigt: true, forklaring: 'Den er cirka en tredjedel af drinken og den eneste del, der bliver dårlig.' },
            { tekst: 'Whiskeyen', forklaring: 'En åben whiskey holder sig længe. Den er sjældent synderen.' },
            { tekst: 'Kirsebærret', forklaring: 'Det fylder for lidt til at gøre hele drinken flad.' },
          ],
        },
        {
          tekst: 'Du bruger kun vermouth et par gange om måneden. Hvad er klogest?',
          svar: [
            { tekst: 'Købe den største flaske', forklaring: 'Den er billigst pr. ml, men halvdelen når at blive træt.' },
            { tekst: 'Hælde den på en karaffel', forklaring: 'Pænt, men mere luft. Det går hurtigere den forkerte vej.' },
            { tekst: 'Købe små flasker og skrive dato på', rigtigt: true, forklaring: 'Så er den frisk oftere, og du ved, hvor gammel den er.' },
          ],
        },
      ],
    },
  ],
  proeve: {
    opgave: 'Lav én Manhattan eller Dry Martini, og smag undervejs, så du selv bestemmer, hvornår den er færdig. Den alkoholfri udgave er lige så god en prøve.',
    opskrift: 'manhattan',
    tjek: [
      'Glasset var koldt, før drinken blev hældt op.',
      'Jeg rørte roligt, og isen klirrede næsten ikke.',
      'Jeg smagte mindst én gang undervejs.',
      'Drinken var klar og uden bobler.',
      'Min vermouth står på køl med dato på.',
    ],
  },
};
