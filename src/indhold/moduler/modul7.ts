import type { Modul } from '../typer';

export const modul7: Modul = {
  nr: 7,
  titel: 'Drink-familierne',
  kort: 'Lær fem skeletter i stedet for hundrede opskrifter.',
  drinks: ['margarita', 'sidecar', 'aperol-spritz'],
  lektioner: [
    {
      id: '7.1',
      titel: 'Sour, Old Fashioned, Martini, Highball, Spritz',
      minutter: 10,
      pointen: 'De fleste drinks er en af fem familier med nyt tøj på.',
      hvorfor: [
        '[[Sour|sour]]: stærkt, surt og sødt. Old Fashioned: stærkt med lidt sødt og bittert. [[Martini|martini]]: stærkt og vermouth. [[Highball|highball]]: stærkt og meget med bobler. [[Spritz|spritz]]: vin, oftest med bobler, noget sødt eller bittert og danskvand.',
        'Kender du [[familien|familie]], ved du, hvordan drinken skal laves, og hvad du skal gøre, når den er skæv. En Margarita og en Sidecar er begge sours, hvor likøren står for sødmen. Kan du rette den ene, kan du rette den anden.',
        'Inddelingen er et værktøj, ikke en naturlov. Negroni ligger under Old Fashioned her i appen, men den kan også placeres andre steder. Brug det, der hjælper dig med at huske.',
      ],
      proev: {
        brug: 'Papir og blyant. Til smagsdelen: tequila, cognac, triple sec, lime, citron, is og shaker.',
        trin: [
          'Skriv de fem familier op. Placér Daiquiri, Manhattan, Mojito, Negroni og Whiskey Sour uden at kigge.',
          'Slå drinkene op under Opskrifter, og sammenlign.',
          'Lav en halv Margarita: 25 ml tequila, 12 ml triple sec og 12 ml lime.',
          'Lav en halv Sidecar: 25 ml cognac, 12 ml triple sec og 10 ml citron.',
          'Smag dem ved siden af hinanden. Find skelettet under tøjet.',
        ],
        note: 'De to halve er tilsammen cirka 1,9 genstande, så del dem. Første del kan laves helt uden glas.',
      },
      smag: ['Begge begynder surt og slutter med appelsin.', 'Tequilaen er grøn og peberagtig. Cognacen er rund og frugtagtig. Resten er næsten ens.'],
      fejl: { fejl: 'Du lærer hver opskrift udenad for sig.', ret: 'Spørg først: Hvilken familie? Lær forholdet én gang, og husk kun det, der er anderledes.' },
      quiz: [
        {
          tekst: 'Hvilken familie hører en Margarita til?',
          svar: [
            { tekst: 'Martini', forklaring: 'En klassisk Martini har vermouth og ingen citrus. Glasset snyder.' },
            { tekst: 'Sour', rigtigt: true, forklaring: 'Tequila er det stærke, lime det sure og triple sec det søde.' },
            { tekst: 'Highball', forklaring: 'Der er ingen bobler i, og den er ikke lang.' },
          ],
        },
        {
          tekst: 'Hvad kendetegner en highball?',
          svar: [
            { tekst: 'Et par stænk bitters', forklaring: 'Det er mere Old Fashioned-familien.' },
            { tekst: 'Æggehvide', forklaring: 'Det hører til i nogle sours.' },
            { tekst: 'Lidt spiritus og meget med bobler', rigtigt: true, forklaring: 'Gin & Tonic er den enkleste. John Collins er en med citron.' },
          ],
        },
        {
          tekst: 'Hvad får du ud af at kende familien?',
          svar: [
            { tekst: 'Du ved, hvordan den laves og rettes', rigtigt: true, forklaring: 'En sour rystes og rettes med surt og sødt. Det gælder også den, du aldrig har hørt om.' },
            { tekst: 'Du kan springe målebægeret over', forklaring: 'Pænt forsøg. Forholdet hjælper kun, hvis du måler det.' },
            { tekst: 'Du kan vinde en diskussion', forklaring: 'Næppe. Folk er uenige om inddelingen, og det er helt i orden.' },
          ],
        },
      ],
    },
    {
      id: '7.2',
      titel: 'Byt én ting ad gangen',
      minutter: 9,
      pointen: 'Skift én del, behold resten, og du får en ny drink, du kan forstå.',
      hvorfor: [
        'Når skelettet er i balance, kan du bytte dele af samme slags: spiritus for spiritus, syre for syre og sødt for sødt. Byt rom til gin i en Daiquiri, og du har en gin sour. Den virker, fordi forholdet er det samme.',
        'Byt kun én ting ad gangen. Ellers ved du ikke, hvad der gjorde forskellen. Det er samme regel som i [[smag og ret|balance]].',
        'Dele af samme slags er ikke altid lige stærke. Triple sec søder mindre pr. ml end sirup og har alkohol med. Citron og lime er omtrent lige sure, men smager forskelligt. Begynd derfor med samme mængde, smag, og ret 5 ml ad gangen.',
      ],
      proev: {
        brug: 'Lys rom, gin, lime, sirup, is, shaker og to små glas.',
        trin: [
          'Ryst en halv Daiquiri: 30 ml rom, 12 ml lime og 10 ml sirup.',
          'Ryst det samme, men med 30 ml gin i stedet for rom.',
          'Smag dem ved siden af hinanden.',
          'Afgør, om gin-udgaven skal have mere eller mindre sødt. Ret den med 2-3 ml.',
        ],
        note: 'De to halve er tilsammen cirka 1,6 genstande. Uden alkohol: Lav citronvand med citron i det ene glas og lime i det andet.',
      },
      smag: ['Syre og sødme er ens, men ginen får limen til at virke mere grøn og skarp.', 'Rommen er rundere og kan føles sødere, selv om sirupen er den samme.'],
      fejl: { fejl: 'Du bytter spiritus, syre og sødt på én gang, og det smager mærkeligt.', ret: 'Gå tilbage til den, der virkede. Byt én ting, og skriv resultatet i logbogen.' },
      handling: { tekst: 'Prøv en ombytning i Balanceberegneren', link: '#/vaerktoej/beregner?o=daiquiri&v=skole' },
      quiz: [
        {
          tekst: 'Hvad er det sikreste bytte i en Whiskey Sour?',
          svar: [
            { tekst: 'Bourbon til rye', rigtigt: true, forklaring: 'Samme slags og næsten samme styrke. Kun karakteren ændrer sig.' },
            { tekst: 'Citron til sirup', forklaring: 'Så er der ingen syre. Det er ikke et bytte, men et hul i skelettet.' },
            { tekst: 'Bourbon til danskvand', forklaring: 'Det kan blive en fin citronvand, men skelettet er et andet.' },
          ],
        },
        {
          tekst: 'Du bytter sirup til triple sec i samme mængde. Hvad skal du regne med?',
          svar: [
            { tekst: 'Det samme resultat', forklaring: 'De er begge søde, men ikke lige søde.' },
            { tekst: 'En sødere og svagere drink', forklaring: 'Omvendt. Triple sec har alkohol og søder mindre pr. ml.' },
            { tekst: 'En mindre sød og stærkere drink', rigtigt: true, forklaring: 'Du får mindre sukker og mere alkohol. Smag, og ret.' },
          ],
        },
        {
          tekst: 'Hvorfor kun én ting ad gangen?',
          svar: [
            { tekst: 'Det er en tradition', forklaring: 'Det er ikke tradition, men sund fornuft.' },
            { tekst: 'Så ved du, hvad der gjorde forskellen', rigtigt: true, forklaring: 'Ellers har du bare en ny drink og ingen ny viden.' },
            { tekst: 'Det er billigere', forklaring: 'Måske. Men pointen er, at du lærer noget.' },
          ],
        },
      ],
    },
    {
      id: '7.3',
      titel: 'Split base',
      minutter: 9,
      pointen: 'Del basen mellem to slags spiritus, men behold den samlede mængde.',
      hvorfor: [
        'En [[split base|split-base]] er en drink, hvor to flasker deles om det stærke. Den ene giver fylde, den anden karakter. Bourbon er rund, og rye er krydret. Halvt af hver kan give noget, ingen af dem kan alene.',
        'Reglen er, at summen er den samme. Skal der 60 ml i, så er det 30 og 30, ikke 60 og 30. Ellers har du ikke lavet en split base, men en for stærk drink.',
        'Halvt og halvt er et godt sted at begynde. Er den ene meget kraftig, som en røget mezcal, så prøv en fjerdedel af den. Og vælg to, der har noget til fælles. To stemmer kan synge sammen. Fem er et kor uden dirigent.',
      ],
      proev: {
        brug: 'Bourbon, rye, lagret rom eller cognac, sirup 2:1, bitters, is og tre små glas.',
        trin: [
          'Glas 1: 20 ml bourbon. Glas 2: 20 ml af den anden. Glas 3: 10 ml af hver.',
          'Giv hvert glas et par dråber sirup og en dråbe bitters.',
          'Læg én isterning i hvert, og rør i 15 sekunder.',
          'Smag 1, 2 og 3. Hvad tog den tredje med fra hver?',
        ],
        note: 'De tre er tilsammen cirka 1,6 genstande. Del dem. Uden alkohol virker det med to slags stærk, kold te.',
      },
      smag: ['Glas 3 er sjældent midt imellem. Ofte er det den ene, der åbner, og den anden, der lukker.', 'Kan du kun smage den ene, så er den for kraftig. Prøv tre til én.'],
      fejl: { fejl: 'Du lægger en ekstra spiritus oveni i stedet for at dele.', ret: 'Regn sammen, før du hælder. Summen skal være den samme som i opskriften.' },
      quiz: [
        {
          tekst: 'En opskrift har 60 ml bourbon. Hvad er en rigtig split base?',
          svar: [
            { tekst: '60 ml bourbon og 30 ml rye', forklaring: 'Det er 90 ml. Så er der halvanden gang så meget spiritus i.' },
            { tekst: '30 ml bourbon og 30 ml vermouth', forklaring: 'Vermouth er ikke en basisspiritus. Så har du lavet en anden slags drink.' },
            { tekst: '30 ml bourbon og 30 ml rye', rigtigt: true, forklaring: 'Summen er stadig 60 ml. Kun karakteren er delt.' },
          ],
        },
        {
          tekst: 'Du vil blande en kraftig, røget mezcal ind i en Margarita. Hvor begynder du?',
          svar: [
            { tekst: 'Med cirka en fjerdedel', rigtigt: true, forklaring: 'Røg fylder meget. Du kan altid give mere i næste forsøg.' },
            { tekst: 'Med halvdelen', forklaring: 'Det kan gå, men røgen kan let tage hele rummet.' },
            { tekst: 'Med det hele', forklaring: 'Så er det ikke en split base, men et bytte.' },
          ],
        },
        {
          tekst: 'Hvad er en god grund til at dele basen?',
          svar: [
            { tekst: 'At få drinken stærkere', forklaring: 'Mængden er den samme, så styrken er det også.' },
            { tekst: 'At få både fylde og karakter', rigtigt: true, forklaring: 'De to flasker dækker hver sit område.' },
            { tekst: 'At tømme gamle flasker', forklaring: 'Praktisk, men det er ikke en smagsbegrundelse.' },
          ],
        },
      ],
    },
  ],
  proeve: {
    opgave: 'Lav én Margarita eller Sidecar, og byt så én del til din egen udgave. Skriv den ned, så du kan gentage den. Den alkoholfri udgave kan også varieres.',
    opskrift: 'margarita',
    tjek: [
      'Jeg kunne sige, hvilken familie drinken hører til.',
      'Jeg byttede kun én ting.',
      'Den samlede mængde spiritus var den samme som før.',
      'Jeg smagte og rettede højst 5 ml ad gangen.',
      'Min udgave er gemt i appen eller i logbogen.',
    ],
  },
};
