import type { Modul } from '../typer';

export const modul3: Modul = {
  nr: 3,
  titel: 'Rystet',
  kort: 'Kulde, vand og luft på samme tid. Larmen er gratis.',
  drinks: ['whiskey-sour', 'espresso-martini'],
  lektioner: [
    {
      id: '3.1',
      titel: 'Hvorfor vi ryster',
      minutter: 7,
      pointen: 'Du ryster for at køle, fortynde og lufte drinken på én gang.',
      hvorfor: [
        'Du ryster ikke for showets skyld. Du ryster, fordi citrus og sirup ikke blander sig pænt ved omrøring, og fordi drinken skal være kold, fortyndet og luftig på samme tid.',
        'Isen bliver slået rundt, så hele væsken rører ved den. Det køler hurtigt og giver mere [[smeltevand|smeltevand]] end at røre. Samtidig bliver der pisket små bobler ind. De gør drinken let i munden og lidt uklar.',
        'Reglen er enkel: Er der citrus, juice, æg, fløde eller kaffe i, så ryst. Er alt klart, så rør. Lange drinks med bobler er undtagelsen. Dem kan du bygge i glasset. Efter 10-15 sekunder med god is er drinken næsten så kold, som den bliver. Derefter får du lidt mere vand og næsten ingen ekstra kulde.',
      ],
      proev: {
        brug: 'Shaker eller syltetøjsglas, is, 60 ml klar æblejuice pr. omgang, 15 ml citron, si og to glas.',
        trin: [
          'Rør 60 ml æblejuice og 15 ml citron med is i 12 sekunder. Si op i glas 1.',
          'Ryst det samme med ny is i 12 sekunder. Si op i glas 2.',
          'Hold glassene op mod lyset, og sammenlign.',
          'Smag på begge, og mærk forskellen på tungen.',
        ],
        note: 'Ingen alkohol her. Det er teknikken, du øver.',
      },
      smag: ['Glas 2 er uklart og har små bobler på toppen. Det er luft, ikke snavs.', 'Det rystede føles lettere og koldere. Det rørte føles glattere.'],
      fejl: { fejl: 'Du vipper shakeren blidt, som om der sover nogen i den.', ret: 'Isen skal slå fra ende til ende. Hold med begge hænder, og ryst hårdt i 12 sekunder.' },
      quiz: [
        {
          tekst: 'Hvilken drink skal rystes?',
          svar: [
            { tekst: 'Manhattan', forklaring: 'Alt i den er klart. Den røres, så den bliver blank og glat.' },
            { tekst: 'Daiquiri', rigtigt: true, forklaring: 'Der er citrus i. Den skal være kold, luftig og blandet ordentligt.' },
            { tekst: 'Negroni', forklaring: 'Tre klare dele, der bygges i glasset. Luft ville kun gøre den uklar.' },
          ],
        },
        {
          tekst: 'Hvad får du ved at ryste, som du ikke får ved at røre?',
          svar: [
            { tekst: 'Kulde', forklaring: 'Begge dele køler. Rystning gør det bare hurtigere.' },
            { tekst: 'Smeltevand', forklaring: 'Det får du også, når du rører. Mængden er som regel mindre.' },
            { tekst: 'Luft', rigtigt: true, forklaring: 'De små bobler gør drinken let i munden og lidt uklar.' },
          ],
        },
        {
          tekst: 'Du ryster i 40 sekunder i stedet for 12. Hvad sker der mest?',
          svar: [
            { tekst: 'Drinken bliver tyndere', rigtigt: true, forklaring: 'Den er næsten så kold, som den bliver, efter 10-15 sekunder. Bagefter får du lidt mere vand og næsten ingen ekstra kulde.' },
            { tekst: 'Drinken bliver meget koldere', forklaring: 'Kun lidt. Det meste af kulden kommer i begyndelsen.' },
            { tekst: 'Drinken bliver stærkere', forklaring: 'Tværtimod. Mere vand gør den svagere.' },
          ],
        },
      ],
    },
    {
      id: '3.2',
      titel: 'Tør rystning og skum',
      minutter: 10,
      pointen: 'Æggehvide skummer bedst, når du ryster den først uden is.',
      hvorfor: [
        '[[Æggehvide|aeggehvide]] består mest af vand og protein. Når du ryster, folder proteinerne sig ud og holder på luften. Det er skummet. Det smager næsten ikke af noget, men det gør syren blødere.',
        'Kulde gør æggehviden stivere og sværere at piske. Derfor ryster du først [[uden is|toer-rystning]] i cirka 15 sekunder og derefter med is for at køle og fortynde.',
        'Uden is bliver shakeren ikke kold, og så suger låget sig ikke fast. Hold ekstra godt på det. Brug pasteuriseret æggehvide, så er risikoen for salmonella lille. Tåler gæsten ikke æg, kan lagen fra en dåse kikærter det samme. 20 ml er et godt sted at begynde.',
      ],
      proev: {
        brug: 'Citron, sirup, pasteuriseret æggehvide eller kikærtelage, stærk kold te eller bourbon, is og shaker.',
        trin: [
          'Mål 60 ml te eller bourbon, 25 ml citron, 20 ml sirup og 20 ml æggehvide op.',
          'Ryst uden is i 15 sekunder. Hold på låget.',
          'Åbn forsigtigt, fyld med is, og ryst igen i 12 sekunder.',
          'Si op, og lad den stå i ét minut, før du smager.',
        ],
        note: 'Med te er det en fuldgyldig drink uden alkohol. Husk at sige til gæster, at der er æg i.',
      },
      smag: ['Skummet skal være tæt og fint, ikke store sæbebobler.', 'Tag først en tår gennem skummet og så en uden. Syren virker blødere i den første.'],
      fejl: { fejl: 'Skummet falder sammen efter et øjeblik.', ret: 'Ryst længere uden is, og tjek, at shakeren er ren. Fedt og æggeblomme ødelægger skum.' },
      quiz: [
        {
          tekst: 'Hvorfor ryster du først uden is?',
          svar: [
            { tekst: 'Fordi varm æggehvide er lettere at piske', rigtigt: true, forklaring: 'Kulde gør den stivere. Få luften ind først, og køl bagefter.' },
            { tekst: 'Fordi is ødelægger smagen', forklaring: 'Isen er nødvendig. Den kommer bare i bagefter.' },
            { tekst: 'For at dræbe bakterier', forklaring: 'Rystning dræber ingenting. Det er derfor, vi bruger pasteuriseret æg.' },
          ],
        },
        {
          tekst: 'Hvad skal du passe særligt på, når du ryster uden is?',
          svar: [
            { tekst: 'At drinken bliver for tynd', forklaring: 'Uden is er der ikke noget, der smelter. Det sker først i anden omgang.' },
            { tekst: 'At glasset fryser til', forklaring: 'Uden is bliver det ikke koldt.' },
            { tekst: 'At låget ikke sidder fast af sig selv', rigtigt: true, forklaring: 'Det er kulden, der suger låget til. Uden den er det dine hænder, der holder.' },
          ],
        },
        {
          tekst: 'En gæst tåler ikke æg. Hvad gør du?',
          svar: [
            { tekst: 'Bruger lidt mindre æggehvide', forklaring: 'En allergi regner ikke i milliliter. Lidt er stadig for meget.' },
            { tekst: 'Bruger kikærtelage eller laver den uden skum', rigtigt: true, forklaring: 'Begge dele virker. Vask udstyret først, og spørg, om gæsten tåler kikærter.' },
            { tekst: 'Bruger pasteuriseret æg', forklaring: 'Pasteurisering hjælper mod bakterier, ikke mod allergi.' },
          ],
        },
      ],
    },
    {
      id: '3.3',
      titel: 'Sigtning',
      minutter: 6,
      pointen: 'Isen skal blive i shakeren, når den er færdig med at arbejde.',
      hvorfor: [
        'Når du hælder drinken op, skal den gamle is ikke med. Den er våd og slået i stykker og smelter hurtigt. Skal drinken serveres på is, så giv den ny is i glasset.',
        'En almindelig [[si|si]] holder terningerne tilbage. En finmasket sigte under den fanger isstumper, frugtkød og mynte. Det kaldes [[dobbeltsigtning|dobbeltsigtning]]. Du bruger det, når drinken serveres uden is og skal være glat fra første tår.',
        'Du behøver ikke gøre det hver gang. På is er et par stumper ligegyldige. Og har du lavet et flot skum, tager den fine sigte lidt af det igen. Så si kun én gang.',
      ],
      proev: {
        brug: 'Shaker, is, vand, lidt citronsaft med frugtkød, si, finmasket sigte og to glas.',
        trin: [
          'Ryst 100 ml vand og 25 ml citron hårdt med is i 12 sekunder.',
          'Hæld halvdelen op gennem den almindelige si.',
          'Hæld resten gennem si og finmasket sigte.',
          'Kig på overfladen i begge glas, og smag.',
        ],
      },
      smag: ['Det første glas har små isflager og måske frugtkød. Det andet er glat.', 'Vent to minutter, og smag igen. Isflagerne er blevet til vand.'],
      fejl: { fejl: 'Du hælder det hele i glasset, også den brugte is.', ret: 'Si altid, og brug frisk is, hvis drinken skal serveres på is. Den gamle har givet det, den kunne.' },
      quiz: [
        {
          tekst: 'Hvornår giver dobbeltsigtning mest mening?',
          svar: [
            { tekst: 'Til en Mojito', forklaring: 'Den bygges i glasset, og mynten skal blive der.' },
            { tekst: 'Til en Daiquiri uden is i glasset', rigtigt: true, forklaring: 'Her mærker du hver isflage. Glat er bedre.' },
            { tekst: 'Til en Whiskey Sour med flot skum', forklaring: 'Den fine sigte tager noget af skummet. Si kun én gang.' },
          ],
        },
        {
          tekst: 'Hvorfor bruger du ny is i glasset?',
          svar: [
            { tekst: 'Den gamle er våd og smelter hurtigt', rigtigt: true, forklaring: 'Den har allerede givet sin kulde. Nu giver den mest vand.' },
            { tekst: 'Den gamle er giftig', forklaring: 'Den er helt i orden. Den er bare brugt.' },
            { tekst: 'Ny is ser pænere ud', forklaring: 'Det gør den også, men det er ikke grunden.' },
          ],
        },
        {
          tekst: 'Du har ingen barsi. Hvad er den bedste løsning?',
          svar: [
            { tekst: 'Fiske isen op med fingrene', forklaring: 'Det tager for lang tid, og isen smelter imens. Gæsterne kigger også.' },
            { tekst: 'Lade isen komme med', forklaring: 'Så bliver drinken ved med at blive tyndere.' },
            { tekst: 'Bruge en køkkensigte', rigtigt: true, forklaring: 'Den fanger både terninger og stumper. Hæld bare lidt langsommere.' },
          ],
        },
      ],
    },
  ],
  proeve: {
    opgave: 'Lav én Whiskey Sour med skum, der holder. Den alkoholfri udgave med te tæller lige så meget.',
    opskrift: 'whiskey-sour',
    tjek: [
      'Jeg rystede først uden is og derefter med.',
      'Shakeren var så kold udenpå, at den var ubehagelig at holde.',
      'Skummet var tæt og holdt i mindst to minutter.',
      'Jeg siede drinken over frisk is.',
      'Jeg spurgte til allergi, eller jeg lavede den kun til mig selv.',
    ],
  },
};
