import type { Modul } from '../typer';

export const modul2: Modul = {
  nr: 2,
  titel: 'Balance',
  kort: 'Stærk, sur og sød. Find ud af, hvem der taler for højt.',
  drinks: ['daiquiri'],
  lektioner: [
    {
      id: '2.1',
      titel: 'Stærk, sur, sød',
      minutter: 10,
      pointen: 'En sour er tre kræfter, der holder hinanden i skak.',
      hvorfor: [
        'Spiritus giver krop og varme. [[Syre|syre]] gør drinken frisk. Sukker gør den rund. Hver for sig er de ikke særlig rare. Sammen dækker de over hinandens dårlige sider.',
        'Sukker fjerner ikke syren. Det gør den bare sværere at få øje på. Derfor kan en drink med meget lime godt smage [[afbalanceret|balance]], så længe sødmen følger med. Hæver du den ene, må du hæve den anden.',
        'Skolens [[daiquiri|daiquiri]] er 60 ml rom, 25 ml lime og 20 ml sirup. Husk formen, ikke tallene: meget stærkt, noget surt og lidt mindre sødt. Du møder den igen i næsten alle [[sours|sour]].',
      ],
      proev: {
        brug: 'Lys rom, lime, sirup 1:1, is, tre små glas og en shaker eller et syltetøjsglas.',
        trin: [
          'For sur: Ryst 20 ml rom, 10 ml lime og 3 ml sirup med is i 10 sekunder. Si op i glas 1.',
          'For sød: Ryst 20 ml rom, 5 ml lime og 10 ml sirup. Si op i glas 2.',
          'Balanceret: Ryst 20 ml rom, 8 ml lime og 7 ml sirup. Si op i glas 3.',
          'Smag en lille tår af hver i rækkefølgen 1, 2, 3. Tag en slurk vand imellem.',
          'Gå tilbage til glas 1. Læg mærke til, at den virker endnu mere sur nu.',
        ],
        note: 'De tre glas er tilsammen cirka 1,6 genstande. Del dem, eller smag og hæld resten ud. Øvelsen virker også med ananasjuice i stedet for rom.',
      },
      smag: [
        'For sur: Det trækker i kæberne og siderne af tungen.',
        'For sød: Den er tung, og den bliver hængende på læberne.',
        'Balanceret: Du får lyst til en tår til, og du kan stadig smage rommen.',
      ],
      fejl: {
        fejl: 'Du retter en sur drink ved at hælde mere rom i.',
        ret: 'Så får du en sur og stærk drink. Giv den sirup, 5 ml ad gangen, og smag imellem.',
      },
      quiz: [
        {
          tekst: 'Hvad gør sukkeret ved syren?',
          svar: [
            { tekst: 'Fjerner den', forklaring: 'Syren er der stadig. Dine tænder kan bekræfte det.' },
            { tekst: 'Dækker over den', rigtigt: true, forklaring: 'Mængden af syre er den samme, men du oplever den mildere.' },
            { tekst: 'Gør den stærkere', forklaring: 'Omvendt. Uden sødme står syren alene og virker hårdere.' },
          ],
        },
        {
          tekst: 'Du skruer op for limen, fordi du vil have mere friskhed. Hvad skal som regel med op?',
          svar: [
            { tekst: 'Sirupen', rigtigt: true, forklaring: 'De to følges ad. Så bliver drinken mere intens uden at vælte.' },
            { tekst: 'Isen', forklaring: 'Mere is køler godt, men det retter ikke en skæv balance.' },
            { tekst: 'Ingenting', forklaring: 'Så vipper drinken over i det sure. Det var glas 1.' },
          ],
        },
        {
          tekst: 'En drink klistrer på læberne og føles tung. Hvad er der galt?',
          svar: [
            { tekst: 'Den er for stærk', forklaring: 'For stærk brænder og varmer. Den klistrer ikke.' },
            { tekst: 'Den er for sur', forklaring: 'For sur trækker i kæberne og virker skarp og tynd.' },
            { tekst: 'Den er for sød', rigtigt: true, forklaring: 'Sukker giver tyngde og hænger ved. Prøv 5 ml mere lime.' },
          ],
        },
      ],
    },
    {
      id: '2.2',
      titel: 'Sirup 1:1 og 2:1',
      minutter: 9,
      pointen: 'Sirup er sukker, du kan måle, og 2:1 er cirka halvanden gang så sød som 1:1.',
      hvorfor: [
        'Sukker opløses dårligt i kold væske. Resten lægger sig på bunden, og så er første tår sur og den sidste slik. I [[sirup|sirup]] er arbejdet gjort på forhånd.',
        'I 1:1 er der lige meget sukker og vand efter vægt. Den er tynd, let at blande og let at justere. I [[2:1|sirup-2-1]] er der dobbelt så meget sukker som vand. Den er tykkere og søder mere pr. ml.',
        'Brug 1:1 til drinks med citrus. Brug 2:1, når du ikke vil have mere vand i, fx i en Old Fashioned. Skal du bytte, svarer 20 ml 1:1 til cirka 14 ml 2:1. Smag til, for ingen måler sukker på milligram.',
      ],
      proev: {
        brug: '200 g sukker, 150 g vand, vægt, gryde og to rene flasker eller glas med låg.',
        trin: [
          '1:1: Varm 100 g vand, og rør 100 g sukker i, til det er klart. Det behøver ikke koge.',
          '2:1: Gør det samme med 50 g vand og 100 g sukker. Det tager lidt længere.',
          'Lad begge blive kolde. Skriv styrke og dato på.',
          'Rør 5 ml af hver i sit eget glas med 100 ml koldt vand, og smag.',
        ],
        note: 'Opbevar på køl. 1:1 holder cirka to til fire uger, og 2:1 holder længere. Er den uklar, eller er der mug, så smid den ud.',
      },
      smag: [
        'Hold dem op mod lyset, og vip glasset. 2:1 løber langsommere ned ad siden.',
        'I vandet skal 2:1 være tydeligt sødere, men ikke dobbelt så sød.',
      ],
      fejl: {
        fejl: 'Du bruger 2:1 i en opskrift, der regner med 1:1, og alt bliver for sødt.',
        ret: 'Brug cirka 14 ml i stedet for 20. Skriv styrken på flasken, så du ikke skal gætte næste gang.',
      },
      quiz: [
        {
          tekst: 'Hvorfor er sirup lettere end sukker i en kold drink?',
          svar: [
            { tekst: 'Sirup er sundere', forklaring: 'Det er det samme sukker. Det har bare fået vand.' },
            { tekst: 'Sukkeret er allerede opløst', rigtigt: true, forklaring: 'Koldt sukker opløses langsomt og ender på bunden.' },
            { tekst: 'Sirup smager af mere', forklaring: 'Almindelig hvid sirup smager bare sødt. Fordelen er, at den kan måles og blandes.' },
          ],
        },
        {
          tekst: 'Opskriften siger 20 ml 1:1, men du har kun 2:1. Hvor meget begynder du med?',
          svar: [
            { tekst: 'Cirka 14 ml', rigtigt: true, forklaring: '2:1 søder cirka halvanden gang så meget pr. ml. Smag, og juster.' },
            { tekst: '20 ml', forklaring: 'Så bliver den for sød. Du får cirka halvanden gang så meget sukker i.' },
            { tekst: '40 ml', forklaring: 'Den forkerte vej. Den stærke sirup skal der mindre af, ikke mere.' },
          ],
        },
        {
          tekst: 'Hvornår giver 2:1 mest mening?',
          svar: [
            { tekst: 'I en daiquiri, du vil justere i små trin', forklaring: 'Her er 1:1 lettere at styre, fordi hver ml flytter mindre.' },
            { tekst: 'I alle drinks, for den er bedst', forklaring: 'Den er ikke bedre, kun stærkere. Vælg efter drinken.' },
            { tekst: 'I en Old Fashioned', rigtigt: true, forklaring: 'Du får sødmen med mindre vand, og isen giver vand nok.' },
          ],
        },
      ],
    },
    {
      id: '2.3',
      titel: 'Smag og ret',
      minutter: 9,
      pointen: 'Smag, sæt navn på problemet, ret én ting, og smag igen.',
      hvorfor: [
        'De fleste drinks bliver ikke ødelagt af en fejl, men af tre rettelser på én gang. Ændrer du lime, sirup og rom samtidig, ved du ikke, hvad der hjalp.',
        'Sæt først navn på problemet. For sur? 5 ml sirup. For sød? 5 ml citrus. For stærk? Lidt mere [[fortynding|fortynding]]. Smager den fladt, mangler den som regel syre, nogle gange et lille nip salt.',
        'Fem ml er et godt skridt: stort nok til at mærke, lille nok til at fortryde. Smag altid drinken kold. Kulde dæmper sødme, så en lunken blanding virker sødere, end den gør i glasset.',
      ],
      proev: {
        brug: 'Citron, sirup 1:1, koldt vand, is, et glas og en ske. Ingen alkohol.',
        trin: [
          'Bland 25 ml citron, 5 ml sirup og 100 ml vand med is. Den er for sur med vilje.',
          'Smag. Sig problemet højt. Det føles fjollet, og det virker.',
          'Giv den 5 ml sirup, rør, og smag. Bliv ved, til den er god. Tæl skridtene.',
          'Giv den så 10 ml sirup for meget, og red den med citron, 5 ml ad gangen.',
          'Skriv dit bedste forhold ned.',
        ],
      },
      smag: [
        'Der er et sted, hvor det sure holder op med at trække. Det er dér, balancen begynder.',
        'Ét skridt senere bliver den kedelig. Læg mærke til, hvor lille afstanden er.',
      ],
      fejl: {
        fejl: 'Du smager ti gange i træk og kan til sidst ikke smage noget.',
        ret: 'Tag en slurk vand, og vent et halvt minut. Er du i tvivl, så er den nok god.',
      },
      handling: { tekst: 'Åbn Ret min drink', link: '#/vaerktoej/ret' },
      quiz: [
        {
          tekst: 'Din daiquiri er for sur. Hvad gør du først?',
          svar: [
            { tekst: 'Laver en ny', forklaring: 'Den kan reddes. Hæld kun ud, når du har prøvet at rette.' },
            { tekst: 'Giver den sirup, rom og mere is', forklaring: 'Tre ændringer på én gang. Så ved du ikke, hvad der virkede.' },
            { tekst: 'Giver den 5 ml sirup og smager', rigtigt: true, forklaring: 'Én ting, ét lille skridt, og så en ny smagsprøve.' },
          ],
        },
        {
          tekst: 'Hvorfor skal du smage drinken kold, før du retter den?',
          svar: [
            { tekst: 'Fordi kulde dæmper sødmen', rigtigt: true, forklaring: 'Retter du en lunken blanding, bliver den ofte for sur, når den er kølet ned.' },
            { tekst: 'Fordi varm rom er farlig', forklaring: 'Den er bare ikke særlig rar. Det handler om, hvordan du smager.' },
            { tekst: 'Fordi isen giver smag', forklaring: 'God is smager af ingenting. Det er temperaturen, der ændrer det, du smager.' },
          ],
        },
        {
          tekst: 'En sour smager fladt og kedeligt, men ikke for sødt. Hvad er det bedste første gæt?',
          svar: [
            { tekst: 'Mere sirup', forklaring: 'Så bliver den tungere, og det kedelige bliver bare sødt.' },
            { tekst: 'Lidt mere citrus', rigtigt: true, forklaring: 'Syre vækker en flad drink. Hjælper det ikke, så prøv et lille nip salt.' },
            { tekst: 'Mere vand', forklaring: 'Vand hjælper en drink, der er for stærk. Her gør det den endnu mere bleg.' },
          ],
        },
      ],
    },
  ],
  proeve: {
    opgave: 'Lav én daiquiri efter skolens version, og ret den, til du selv ville bestille den igen. Den alkoholfri udgave tæller lige så meget.',
    opskrift: 'daiquiri',
    tjek: [
      'Jeg målte alle tre dele op.',
      'Jeg smagte, mens drinken var kold.',
      'Jeg kunne sætte ét ord på, hvad der manglede, eller sige, at intet manglede.',
      'Jeg rettede kun én ting ad gangen, højst 5 ml.',
      'Jeg kan skrive min egen udgave ned med tal.',
    ],
  },
};
